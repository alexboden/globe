#!/usr/bin/env node
/**
 * Project-scoped PreToolUse allowlist hook for `globe`.
 *
 * Reads Antigravity's PreToolUse JSON payload from stdin and prints:
 *   - {"decision": "auto_approve", "reason": "..."} when every action in the
 *     tool call is on the project allowlist.
 *   - {} (pass-through to normal permission policy) for anything else.
 *
 * Note: Returning "auto_approve" skips default prompts while still honoring
 * explicit user-configured deny/ask rules.
 */

import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ALLOWED_LOCAL_HOSTS = new Set(['localhost', '127.0.0.1']);

function isAllowedLocalPort(portStr) {
  if (!/^\d+$/.test(portStr)) return false;
  const port = Number(portStr);
  // Standard Vite dev (5173+) and preview (4173+) ports for parallel worktrees (see AGENTS.md)
  return (port >= 5173 && port <= 5199) || (port >= 4173 && port <= 4199);
}

const ALLOWED_NPM_SCRIPTS = new Set([
  'dev',
  'build',
  'preview',
  'test',
  'test:watch',
  'test:coverage',
  'test:perf',
]);

const BENIGN_ENV_VARS = new Set([
  'CI',
  'NO_COLOR',
  'FORCE_COLOR',
  'NODE_ENV',
  'TZ',
  'LANG',
  'LC_ALL',
  'DEBUG',
]);

const BENIGN_ENV_PREFIXES = ['VITE_', 'VITEST_'];

const GIT_READONLY_SUBCOMMANDS = new Set([
  'status',
  'diff',
  'log',
  'show',
  'rev-parse',
  'rev-list',
  'ls-files',
  'ls-tree',
  'merge-base',
  'describe',
  'shortlog',
  'blame',
  'grep',
  'cat-file',
  'check-ignore',
  'for-each-ref',
  'name-rev',
  'symbolic-ref',
  'ls-remote',
]);

const GIT_SAFE_GLOBAL_FLAGS = new Set([
  '--no-pager',
  '--no-optional-locks',
  '--literal-pathspecs',
]);

const GIT_BRANCH_READONLY_FLAGS = new Set([
  '-l',
  '--list',
  '-a',
  '--all',
  '-r',
  '--remotes',
  '-v',
  '-vv',
  '--verbose',
  '--show-current',
  '--merged',
  '--no-merged',
  '--contains',
  '--no-contains',
  '--points-at',
  '--abbrev',
  '--no-abbrev',
  '--color',
  '--no-color',
]);

const GIT_STASH_ALLOWED_SUBCOMMANDS = new Set([
  'push',
  'save',
  'list',
  'show',
  'apply',
  'pop',
]);

const GH_READONLY_ACTIONS = {
  pr: new Set(['view', 'list', 'diff', 'checks', 'status']),
  issue: new Set(['view', 'list', 'status']),
  run: new Set(['list', 'view', 'watch']),
  workflow: new Set(['list', 'view']),
  repo: new Set(['view']),
  release: new Set(['list', 'view']),
  auth: new Set(['status']),
};

/**
 * Check if a URL string targets an allowlisted local Vite dev/preview origin.
 */
export function isAllowedLocalUrl(rawUrl) {
  if (typeof rawUrl !== 'string' || !rawUrl.trim()) return false;
  try {
    const parsed = new URL(rawUrl.trim());
    return (
      parsed.protocol === 'http:' &&
      ALLOWED_LOCAL_HOSTS.has(parsed.hostname) &&
      isAllowedLocalPort(parsed.port)
    );
  } catch {
    return false;
  }
}

/**
 * Check if a leading VAR=value assignment is strictly benign.
 */
function isBenignEnvAssignment(token) {
  const eqIdx = token.indexOf('=');
  if (eqIdx <= 0) return false;
  const name = token.slice(0, eqIdx);
  if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(name)) return false;
  if (BENIGN_ENV_VARS.has(name)) return true;
  return BENIGN_ENV_PREFIXES.some((prefix) => name.startsWith(prefix));
}

/**
 * Tokenize a single-line POSIX shell command into segments separated by
 * `&&`, `||`, `;`, or `|`, returning null if any unsafe shell construct is found.
 *
 * Rejects:
 * - Multi-line commands (`\n`, `\r`)
 * - Command/process/arithmetic substitution (`$(`, `` ` ``, `<(`, `>(`)
 * - Unquoted subshells or brace groups `(`, `)`, `{`, `}`
 * - Unquoted background `&` (except `&&` and `2>&1`)
 * - Unquoted file redirections (`<`, `>`) except exact `2>&1` and `2>/dev/null`
 * - Unterminated quotes or trailing escapes
 */
export function parseShellCommand(commandLine) {
  if (typeof commandLine !== 'string') return null;
  const trimmed = commandLine.trim();
  if (!trimmed) return null;
  if (/[\r\n]/.test(trimmed)) return null;

  const segments = [];
  let currentTokens = [];
  let currentToken = '';
  let hasToken = false;
  let inSingle = false;
  let inDouble = false;
  let incomingOp = null; // null | '&&' | '||' | ';' | '|'

  const pushToken = () => {
    if (hasToken) {
      currentTokens.push(currentToken);
      currentToken = '';
      hasToken = false;
    }
  };

  const pushSegment = (nextOp) => {
    pushToken();
    if (currentTokens.length === 0) return false;
    segments.push({ tokens: currentTokens, fromPipe: incomingOp === '|' });
    currentTokens = [];
    incomingOp = nextOp;
    return true;
  };

  for (let i = 0; i < trimmed.length; i += 1) {
    const ch = trimmed[i];
    const next = trimmed[i + 1] ?? '';

    if (inSingle) {
      if (ch === "'") {
        inSingle = false;
      } else {
        currentToken += ch;
      }
      continue;
    }

    if (inDouble) {
      if (ch === '"') {
        inDouble = false;
        continue;
      }
      if (ch === '\\') {
        if (i + 1 >= trimmed.length) return null;
        currentToken += trimmed[i + 1];
        i += 1;
        continue;
      }
      // Reject command/arithmetic substitution inside double quotes.
      if (ch === '`' || (ch === '$' && next === '(')) {
        return null;
      }
      currentToken += ch;
      continue;
    }

    // Unquoted mode
    if (ch === ' ' || ch === '\t') {
      pushToken();
      continue;
    }

    if (ch === "'") {
      inSingle = true;
      hasToken = true;
      continue;
    }

    if (ch === '"') {
      inDouble = true;
      hasToken = true;
      continue;
    }

    if (ch === '\\') {
      if (i + 1 >= trimmed.length) return null;
      currentToken += trimmed[i + 1];
      hasToken = true;
      i += 1;
      continue;
    }

    // Reject shell expansions, unquoted variable expansion, subshells, brace groups, comments, and backticks.
    if (
      ch === '`' ||
      ch === '(' ||
      ch === ')' ||
      ch === '{' ||
      ch === '}' ||
      ch === '#' ||
      ch === '$'
    ) {
      return null;
    }

    // Allow harmless stderr redirects `2>&1` and `2>/dev/null` as standalone tokens.
    if (!hasToken && trimmed.startsWith('2>&1', i)) {
      const after = trimmed[i + 4];
      if (after === undefined || after === ' ' || after === '\t' || after === ';' || after === '&' || after === '|') {
        i += 3;
        continue;
      }
    }
    if (!hasToken && trimmed.startsWith('2>/dev/null', i)) {
      const after = trimmed[i + 11];
      if (after === undefined || after === ' ' || after === '\t' || after === ';' || after === '&' || after === '|') {
        i += 10;
        continue;
      }
    }

    // Reject all other redirections.
    if (ch === '<' || ch === '>') {
      return null;
    }

    // Command separators: &&, ||, |, ;
    if (ch === '&') {
      if (next === '&') {
        if (!pushSegment('&&')) return null;
        i += 1;
        continue;
      }
      // Single `&` (background execution) is rejected.
      return null;
    }

    if (ch === '|') {
      if (next === '|') {
        if (!pushSegment('||')) return null;
        i += 1;
        continue;
      }
      if (!pushSegment('|')) return null;
      continue;
    }

    if (ch === ';') {
      if (!pushSegment(';')) return null;
      continue;
    }

    currentToken += ch;
    hasToken = true;
  }

  if (inSingle || inDouble) return null;
  if (!pushSegment(null)) return null;

  return segments;
}

function hasUnsafeNpmFlags(args) {
  return args.some(
    (arg) =>
      arg === '-g' ||
      arg === '--global' ||
      arg === '-C' ||
      arg === '--prefix' ||
      arg.startsWith('--prefix=') ||
      arg === '--userconfig' ||
      arg.startsWith('--userconfig=') ||
      arg === '--globalconfig' ||
      arg.startsWith('--globalconfig=') ||
      arg === '--registry' ||
      arg.startsWith('--registry=') ||
      arg === '--script-shell' ||
      arg.startsWith('--script-shell=') ||
      arg === '--shell' ||
      arg.startsWith('--shell=') ||
      arg === '--location' ||
      arg.startsWith('--location='),
  );
}

function hasUnsafeViteOrVitestFlags(args) {
  return args.some(
    (arg) =>
      arg === '-c' ||
      arg === '--config' ||
      arg.startsWith('--config=') ||
      arg === '--configLoader' ||
      arg.startsWith('--configLoader=') ||
      arg === '--config-loader' ||
      arg.startsWith('--config-loader=') ||
      arg === '--globalSetup' ||
      arg.startsWith('--globalSetup=') ||
      arg === '--setupFiles' ||
      arg.startsWith('--setupFiles='),
  );
}

function isAllowedNpmSegment(args) {
  if (args.length === 0) return false;
  const sub = args[0];

  if (sub === '-v' || sub === '--version') {
    return args.length === 1;
  }

  if (sub === 'test' || sub === 't') {
    const rest = args.slice(1);
    const sepIdx = rest.indexOf('--');
    const npmFlags = sepIdx >= 0 ? rest.slice(0, sepIdx) : rest;
    return !hasUnsafeNpmFlags(npmFlags) && !hasUnsafeViteOrVitestFlags(rest);
  }

  if (sub === 'run' || sub === 'run-script') {
    const script = args[1];
    if (typeof script !== 'string' || !ALLOWED_NPM_SCRIPTS.has(script)) {
      return false;
    }
    const rest = args.slice(2);
    const sepIdx = rest.indexOf('--');
    const npmFlags = sepIdx >= 0 ? rest.slice(0, sepIdx) : rest;
    return !hasUnsafeNpmFlags(npmFlags) && !hasUnsafeViteOrVitestFlags(rest);
  }

  if (sub === 'ci') {
    const rest = args.slice(1);
    // Reject flags that redirect registry/config/shell or positional arguments.
    return !hasUnsafeNpmFlags(rest) && rest.every((arg) => arg.startsWith('-'));
  }

  if (sub === 'install' || sub === 'i') {
    const rest = args.slice(1);
    // Only allow lockfile/project installs (no arbitrary package specifiers, tarballs, or file: paths).
    return !hasUnsafeNpmFlags(rest) && rest.every((arg) => arg.startsWith('-'));
  }

  return false;
}

function getLocalBinTool(cmd) {
  if (cmd === 'tsc' || cmd === './node_modules/.bin/tsc' || cmd === 'node_modules/.bin/tsc') {
    return 'tsc';
  }
  if (
    cmd === 'vitest' ||
    cmd === './node_modules/.bin/vitest' ||
    cmd === 'node_modules/.bin/vitest'
  ) {
    return 'vitest';
  }
  if (cmd === 'vite' || cmd === './node_modules/.bin/vite' || cmd === 'node_modules/.bin/vite') {
    return 'vite';
  }
  return null;
}

function isAllowedToolInvocation(tool, args) {
  if (tool === 'tsc') return true;
  if (tool === 'vite' || tool === 'vitest') {
    return !hasUnsafeViteOrVitestFlags(args);
  }
  return false;
}

function isAllowedNpxSegment(args) {
  let idx = 0;
  while (idx < args.length && (args[idx] === '--no-install' || args[idx] === '--no')) {
    idx += 1;
  }
  const tool = args[idx];
  if (tool !== 'tsc' && tool !== 'vitest' && tool !== 'vite') {
    return false;
  }
  return isAllowedToolInvocation(tool, args.slice(idx + 1));
}

function isAllowedNodeSegment(args) {
  if (args.length === 1 && (args[0] === '-v' || args[0] === '--version')) {
    return true;
  }
  if (args.length >= 1 && (args[0] === 'scripts/run-tests.mjs' || args[0] === './scripts/run-tests.mjs')) {
    return true;
  }
  if (
    args.length === 2 &&
    args[0] === '--test' &&
    (args[1] === '.agents/hooks/allowlist.test.mjs' || args[1] === './.agents/hooks/allowlist.test.mjs')
  ) {
    return true;
  }
  return false;
}

function isAllowedGitSegment(args) {
  let idx = 0;
  while (idx < args.length && args[idx].startsWith('-')) {
    if (!GIT_SAFE_GLOBAL_FLAGS.has(args[idx])) {
      return false;
    }
    idx += 1;
  }

  const sub = args[idx];
  if (!sub) return false;
  const rest = args.slice(idx + 1);

  if (GIT_READONLY_SUBCOMMANDS.has(sub)) {
    // Disallow subcommand flags that execute arbitrary external commands, write files,
    // or read arbitrary files outside the repository (--no-index).
    if (
      rest.some(
        (arg) =>
          arg === '--no-index' ||
          arg.startsWith('--ext-diff') ||
          arg.startsWith('--textconv') ||
          arg.startsWith('--exec=') ||
          arg === '--exec' ||
          arg === '--output' ||
          arg.startsWith('--output=') ||
          arg === '--open-files-in-pager' ||
          arg.startsWith('--open-files-in-pager='),
      )
    ) {
      return false;
    }
    return true;
  }

  if (sub === 'branch') {
    if (rest.length === 0) return true;
    const forbiddenFlags = new Set([
      '-d',
      '-D',
      '--delete',
      '-m',
      '-M',
      '--move',
      '-c',
      '-C',
      '--copy',
      '-f',
      '--force',
      '-u',
      '--set-upstream-to',
      '--unset-upstream',
      '--edit-description',
    ]);
    const valueTakingReadFlags = new Set([
      '-l',
      '--list',
      '--merged',
      '--no-merged',
      '--contains',
      '--no-contains',
      '--points-at',
    ]);
    let sawReadFlag = false;
    let expectValue = false;
    for (const arg of rest) {
      if (expectValue && !arg.startsWith('-')) {
        expectValue = false;
        continue;
      }
      expectValue = false;
      if (
        forbiddenFlags.has(arg) ||
        arg.startsWith('--set-upstream-to=') ||
        (arg.startsWith('-') && !arg.startsWith('--') && /[dDmMcCfu]/.test(arg.slice(1)))
      ) {
        return false;
      }
      if (GIT_BRANCH_READONLY_FLAGS.has(arg)) {
        sawReadFlag = true;
        if (valueTakingReadFlags.has(arg)) expectValue = true;
        continue;
      }
      if (
        arg.startsWith('--sort=') ||
        arg.startsWith('--format=') ||
        arg.startsWith('--color=') ||
        arg.startsWith('--abbrev=') ||
        arg.startsWith('--contains=') ||
        arg.startsWith('--merged=') ||
        arg.startsWith('--no-merged=') ||
        arg.startsWith('--points-at=')
      ) {
        sawReadFlag = true;
        continue;
      }
      return false;
    }
    return sawReadFlag;
  }

  if (sub === 'tag') {
    if (rest.length === 0) return true;
    return rest.every(
      (arg) =>
        arg === '-l' ||
        arg === '--list' ||
        arg === '-n' ||
        arg.startsWith('-n') ||
        arg.startsWith('--sort=') ||
        arg.startsWith('--format='),
    );
  }

  if (sub === 'remote') {
    if (rest.length === 0) return true;
    if (rest.length === 1 && (rest[0] === '-v' || rest[0] === '--verbose')) return true;
    if (rest[0] === 'show' || rest[0] === 'get-url') return true;
    return false;
  }

  if (sub === 'config') {
    const readFlags = new Set(['--get', '--get-all', '--list', '-l', '--show-origin', '--show-scope', '--local']);
    return (
      rest.some((arg) => arg === '--get' || arg === '--get-all' || arg === '--list' || arg === '-l') &&
      rest.every((arg) => readFlags.has(arg) || !arg.startsWith('-'))
    );
  }

  // Local Git writes (excluding push & destructive resets)
  if (sub === 'add') {
    return true;
  }

  if (sub === 'commit') {
    // Reject history-rewriting or hook-bypassing flags (including combined short flags like -an).
    for (let i = 0; i < rest.length; i += 1) {
      const arg = rest[i];
      if (arg === '-m' || arg === '-F' || arg === '--message' || arg === '--file') {
        i += 1;
        continue;
      }
      if (arg === '--amend' || arg === '--no-verify' || arg === '-n') {
        return false;
      }
      if (arg.startsWith('-') && !arg.startsWith('--')) {
        // Check short flags up to any inline value flag (-m/-F/-c/-C).
        const letters = arg.slice(1);
        for (const letter of letters) {
          if (letter === 'm' || letter === 'F' || letter === 'c' || letter === 'C') break;
          if (letter === 'n') return false;
        }
      }
    }
    return true;
  }

  if (sub === 'switch') {
    // Reject force / discard flags (including combined short flags like -fc).
    return !rest.some(
      (arg) =>
        arg === '-f' ||
        arg === '--force' ||
        arg === '--discard-changes' ||
        arg === '-C' ||
        arg === '--force-create' ||
        (arg.startsWith('-') && !arg.startsWith('--') && /[fC]/.test(arg.slice(1))),
    );
  }

  if (sub === 'checkout') {
    // Reject force and file-discard forms (`git checkout -- ...`, `git checkout .`).
    if (rest.length === 0) return false;
    let createBranch = false;
    let positionalCount = 0;
    for (const arg of rest) {
      if (
        arg === '-f' ||
        arg === '--force' ||
        arg === '--' ||
        arg === '.' ||
        arg === '-B' ||
        arg === '--ours' ||
        arg === '--theirs' ||
        (arg.startsWith('-') && !arg.startsWith('--') && /[fB]/.test(arg.slice(1)))
      ) {
        return false;
      }
      if (arg === '-b') {
        createBranch = true;
        continue;
      }
      if (!arg.startsWith('-')) {
        positionalCount += 1;
      }
    }
    // Allow `git checkout <branch>` (1 positional) or `git checkout -b <branch> [start-point]` (1-2 positionals).
    return createBranch ? positionalCount >= 1 && positionalCount <= 2 : positionalCount === 1;
  }

  if (sub === 'stash') {
    if (rest.length === 0) return true;
    if (rest[0].startsWith('-')) return true; // e.g. `git stash -u` (implicit push)
    return GIT_STASH_ALLOWED_SUBCOMMANDS.has(rest[0]);
  }

  if (sub === 'fetch') {
    return !rest.some((arg) => arg.startsWith('--upload-pack'));
  }

  if (sub === 'worktree') {
    if (rest[0] === 'list') return true;
    if (rest[0] === 'add') {
      return !rest.slice(1).some((arg) => arg === '-f' || arg === '--force');
    }
    return false;
  }

  return false;
}

function isAllowedGhSegment(args) {
  if (args.length === 0) return false;
  if (args[0] === 'status' && args.length === 1) return true;
  if (args.length < 2) return false;
  const allowedSubcommands = GH_READONLY_ACTIONS[args[0]];
  if (!allowedSubcommands) return false;
  return allowedSubcommands.has(args[1]);
}

function isAllowedLocalCurlSegment(args) {
  let foundUrl = false;
  const flagsWithValue = new Set(['-H', '--header', '-m', '--max-time', '--connect-timeout']);
  const safeBoolFlags = new Set(['-s', '--silent', '-S', '--show-error', '-sS', '-I', '--head', '-i', '--include', '-f', '--fail', '-L', '--location', '-v', '--verbose']);

  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (safeBoolFlags.has(arg)) continue;
    if (flagsWithValue.has(arg)) {
      if (i + 1 >= args.length) return false;
      i += 1;
      continue;
    }
    if (arg.startsWith('-')) {
      // Reject any write/method/config/output flags (-X, -d, -o, -O, -K, etc.)
      return false;
    }
    if (!isAllowedLocalUrl(arg)) {
      return false;
    }
    foundUrl = true;
  }
  return foundUrl;
}

/**
 * Safe read-only filters allowed ONLY downstream of a pipe (`|`) with no file arguments,
 * so commands like `npm test | tail -n 30` or `git log --oneline | head -n 20` work
 * without allowing arbitrary filesystem reads.
 */
function isAllowedPipeFilterSegment(cmd, args) {
  if (cmd === 'head' || cmd === 'tail') {
    for (let i = 0; i < args.length; i += 1) {
      const arg = args[i];
      if (arg === '-n' || arg === '-c') {
        if (i + 1 >= args.length || !/^[+-]?\d+$/.test(args[i + 1])) return false;
        i += 1;
      } else if (/^-(n|c)?[+-]?\d+$/.test(arg)) {
        continue;
      } else {
        return false;
      }
    }
    return true;
  }

  if (cmd === 'wc') {
    return args.every((arg) => /^-[lwcLm]+$/.test(arg));
  }

  if (cmd === 'grep' || cmd === 'rg') {
    // Require stdin filtering only with an explicit allowlist of safe flags (no file paths or file-reading flags).
    let positionalCount = 0;
    let hasExplicitPattern = false;
    const safeBoolFlags = new Set([
      '--ignore-case',
      '--invert-match',
      '--line-number',
      '--no-line-number',
      '--count',
      '--only-matching',
      '--word-regexp',
      '--line-regexp',
      '--fixed-strings',
      '--extended-regexp',
      '--quiet',
      '--silent',
      '--no-messages',
      '--no-filename',
      '--smart-case',
      '--color=never',
      '--color=always',
      '--color=auto',
    ]);
    const numericValueFlags = new Set(['-A', '-B', '-C', '-m', '--max-count']);

    for (let i = 0; i < args.length; i += 1) {
      const arg = args[i];
      if (arg === '-e' || arg === '--regexp') {
        if (i + 1 >= args.length) return false;
        hasExplicitPattern = true;
        i += 1;
        continue;
      }
      if (arg.startsWith('--regexp=')) {
        hasExplicitPattern = true;
        continue;
      }
      if (numericValueFlags.has(arg)) {
        if (i + 1 >= args.length || !/^\d+$/.test(args[i + 1])) return false;
        i += 1;
        continue;
      }
      if (/^--(max-count|after-context|before-context|context)=\d+$/.test(arg)) {
        continue;
      }
      if (safeBoolFlags.has(arg) || /^-[ivncowxFEqsHhSN]+$/.test(arg)) {
        continue;
      }
      if (arg.startsWith('-')) {
        return false;
      }
      positionalCount += 1;
    }
    return hasExplicitPattern ? positionalCount === 0 : positionalCount <= 1;
  }

  return false;
}

function isAllowedSegment(segment) {
  const tokens = segment.tokens;
  let idx = 0;

  // Strip leading benign VAR=value assignments.
  while (idx < tokens.length && isBenignEnvAssignment(tokens[idx])) {
    idx += 1;
  }

  if (idx >= tokens.length) return false;

  // Reject any remaining VAR=value token (non-benign env var).
  if (/^[A-Za-z_][A-Za-z0-9_]*=/.test(tokens[idx])) {
    return false;
  }

  const cmd = tokens[idx];
  const args = tokens.slice(idx + 1);

  if (segment.fromPipe && isAllowedPipeFilterSegment(cmd, args)) {
    return true;
  }

  if (cmd === 'npm') return isAllowedNpmSegment(args);
  if (cmd === 'npx') return isAllowedNpxSegment(args);
  const localTool = getLocalBinTool(cmd);
  if (localTool) return isAllowedToolInvocation(localTool, args);
  if (cmd === 'node') return isAllowedNodeSegment(args);
  if (cmd === 'git') return isAllowedGitSegment(args);
  if (cmd === 'gh') return isAllowedGhSegment(args);
  if (cmd === 'curl') return isAllowedLocalCurlSegment(args);

  return false;
}

export function isAllowedCommandLine(commandLine) {
  const segments = parseShellCommand(commandLine);
  if (!segments || segments.length === 0) return false;
  return segments.every((segment) => isAllowedSegment(segment));
}

/**
 * Evaluate a PreToolUse hook event and return the hook response object.
 */
export function evaluatePreToolUse(event) {
  const toolCall = event?.toolCall;
  if (!toolCall || typeof toolCall.name !== 'string') {
    return {};
  }

  const name = toolCall.name;
  const args = toolCall.args ?? {};

  if (name === 'run_command') {
    const commandLine = args.CommandLine ?? args.commandLine ?? '';
    if (isAllowedCommandLine(commandLine)) {
      return {
        decision: 'auto_approve',
        reason: 'Allowed by project allowlist (.agents/hooks/allowlist.mjs)',
      };
    }
    return {};
  }

  if (name === 'read_url_content' || name.startsWith('browser_')) {
    const candidateUrl = args.Url ?? args.url ?? args.StartingUrl ?? args.startingUrl;
    if (candidateUrl && isAllowedLocalUrl(candidateUrl)) {
      return {
        decision: 'auto_approve',
        reason: 'Allowed local dev/preview URL by project allowlist (.agents/hooks/allowlist.mjs)',
      };
    }
    return {};
  }

  return {};
}

async function main() {
  const chunks = [];
  for await (const chunk of process.stdin) {
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf8').trim();
  if (!raw) {
    process.stdout.write('{}\n');
    return;
  }

  try {
    const event = JSON.parse(raw);
    const result = evaluatePreToolUse(event);
    process.stdout.write(`${JSON.stringify(result)}\n`);
  } catch {
    process.stdout.write('{}\n');
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
  main();
}
