import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookmarkPlus,
  Check,
  ClipboardPaste,
  Copy,
  Crosshair,
  Eye,
  Flag,
  GraduationCap,
  Landmark,
  Link2,
  ListChecks,
  Pencil,
  Plus,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import {
  CONTINENTS,
  COUNTRIES,
  COUNTRY_BY_ID,
  normalizeGeoText,
  type Continent,
} from '../data/countries';
import { buildShareableListUrl } from '../game/backup';
import {
  createCustomList,
  getStarterPresets,
  parseCountryNamesToIds,
  type CustomList,
} from '../game/customLists';
import type { GameMode, PoolSelection } from '../game/types';
import { getWorldGeoDataset } from '../globe/geoData';
import { copyTextToClipboard, isCoarsePointer } from '../utils/browser';
import { useDialogFocusTrap } from '../utils/useDialogFocusTrap';
import { CountryFlag } from './CountryFlag';

export interface SessionSnapshot {
  label: string;
  countryIds: string[];
  suggestedName: string;
}

type ListPracticeMode = Extract<
  GameMode,
  'learn' | 'pinpoint' | 'identify' | 'capitals' | 'flags' | 'blitz'
>;

interface ListsModalProps {
  lists: CustomList[];
  activeSelection: PoolSelection;
  sessionSnapshots: SessionSnapshot[];
  initialDraft?: { name: string; countryIds: string[] } | null;
  onClose: () => void;
  onSaveList: (list: CustomList) => void;
  onDeleteList: (listId: string) => void;
  onPracticeList: (
    listId: string,
    targetMode?: ListPracticeMode,
    savedList?: CustomList,
  ) => void;
  onNotify?: (message: string) => void;
}

export function ListsModal({
  lists,
  activeSelection,
  sessionSnapshots,
  initialDraft,
  onClose,
  onSaveList,
  onDeleteList,
  onPracticeList,
  onNotify,
}: ListsModalProps) {
  const dataset = useMemo(() => getWorldGeoDataset(), []);
  const presets = useMemo(() => getStarterPresets(dataset), [dataset]);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useDialogFocusTrap(modalRef, { onClose });

  const [editingId, setEditingId] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState<boolean>(Boolean(initialDraft));
  const [draftName, setDraftName] = useState<string>(initialDraft?.name ?? '');
  const [draftIds, setDraftIds] = useState<Set<string>>(
    () => new Set(initialDraft?.countryIds ?? []),
  );
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Picker controls
  const [search, setSearch] = useState('');
  const [continentTab, setContinentTab] = useState<'All' | Continent>('All');
  const [showPasteBox, setShowPasteBox] = useState(false);
  const [pasteText, setPasteText] = useState('');
  const [pasteFeedback, setPasteFeedback] = useState<string | null>(null);

  const isEditorOpen = isCreating || editingId !== null;

  useEffect(() => {
    if (isEditorOpen && !isCoarsePointer()) {
      const id = window.setTimeout(() => nameInputRef.current?.focus(), 30);
      return () => window.clearTimeout(id);
    }
  }, [isEditorOpen]);

  const startNewList = (name = '', ids: string[] = []) => {
    setEditingId(null);
    setIsCreating(true);
    setDraftName(name);
    setDraftIds(new Set(ids));
    setSearch('');
    setContinentTab('All');
    setShowPasteBox(false);
    setPasteFeedback(null);
  };

  const startEditingList = (list: CustomList) => {
    setEditingId(list.id);
    setIsCreating(false);
    setDraftName(list.name);
    setDraftIds(new Set(list.countryIds));
    setSearch('');
    setContinentTab('All');
    setShowPasteBox(false);
    setPasteFeedback(null);
  };

  const toggleCountryId = (id: string) => {
    setDraftIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const filteredCountries = useMemo(() => {
    const norm = normalizeGeoText(search);
    return COUNTRIES.filter((c) => {
      if (continentTab !== 'All' && c.continent !== continentTab) return false;
      if (!norm) return true;
      return (
        normalizeGeoText(c.name).includes(norm) ||
        normalizeGeoText(c.capital).includes(norm) ||
        normalizeGeoText(c.subregion).includes(norm) ||
        (c.aliases ?? []).some((a) => normalizeGeoText(a).includes(norm))
      );
    }).sort((a, b) => a.name.localeCompare(b.name));
  }, [search, continentTab]);

  const handleApplyPaste = () => {
    const { matchedIds, unmatched } = parseCountryNamesToIds(pasteText);
    if (matchedIds.length > 0) {
      setDraftIds((prev) => {
        const next = new Set(prev);
        matchedIds.forEach((id) => next.add(id));
        return next;
      });
    }
    if (unmatched.length > 0) {
      setPasteFeedback(
        `Added ${matchedIds.length} countries. Unrecognized: ${unmatched.slice(0, 5).join(', ')}${unmatched.length > 5 ? '…' : ''}`,
      );
    } else if (matchedIds.length > 0) {
      setPasteFeedback(`Added ${matchedIds.length} countries!`);
      setPasteText('');
    } else {
      setPasteFeedback('No matching countries found.');
    }
  };

  const handleSave = (andPracticeMode?: ListPracticeMode) => {
    const ids = [...draftIds];
    if (ids.length === 0) return;

    const existing = editingId ? lists.find((l) => l.id === editingId) : undefined;
    const saved: CustomList = existing
      ? {
          ...existing,
          name: draftName.trim() || existing.name,
          countryIds: ids,
          updatedAt: Date.now(),
        }
      : createCustomList(draftName.trim() || `Practice Set (${ids.length})`, ids);

    onSaveList(saved);
    setEditingId(null);
    setIsCreating(false);

    if (andPracticeMode) {
      onPracticeList(saved.id, andPracticeMode, saved);
      onClose();
    }
  };

  const activeListId = activeSelection.startsWith('list:') ? activeSelection.slice(5) : null;

  return (
    <div
      className="modal-backdrop hud-interactive"
      role="dialog"
      aria-modal="true"
      aria-label="Practice Lists"
      onPointerDown={(e) => {
        if (e.target === e.currentTarget && (e.pointerType !== 'mouse' || e.button === 0)) {
          onClose();
        }
      }}
    >
      <div ref={modalRef} tabIndex={-1} className="lists-modal glass-panel">
        {/* Modal Header */}
        <div className="lists-modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
            <div className="brand-mark" style={{ width: 32, height: 32, flexShrink: 0 }}>
              <BookmarkPlus size={16} />
            </div>
            <div style={{ minWidth: 0 }}>
              <h2 className="lists-modal-title">
                {isEditorOpen ? (editingId ? 'Edit Practice List' : 'Create Practice List') : 'Practice Lists'}
              </h2>
              <div className="lists-modal-subtitle">
                {isEditorOpen
                  ? 'Pick countries to practice across Pinpoint, Identify, Capitals, or Name All'
                  : 'Use any saved list as your active country pool in any game mode'}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
            {!isEditorOpen && (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => startNewList('', [])}
              >
                <Plus size={15} />
                <span>New List</span>
              </button>
            )}
            <button
              type="button"
              className="btn btn-ghost"
              style={{ padding: 6 }}
              onClick={onClose}
              aria-label="Close Practice Lists"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Body: either Saved Lists Overview OR List Editor */}
        {!isEditorOpen ? (
          <div className="lists-modal-body">
            {/* Capture from current game session */}
            {sessionSnapshots.length > 0 && (
              <div className="lists-section">
                <div className="lists-section-label">
                  <Sparkles size={13} color="var(--accent-gold)" /> Capture from current mode
                </div>
                <div className="snapshot-grid">
                  {sessionSnapshots.map((snap) => (
                    <button
                      key={snap.label}
                      type="button"
                      className="snapshot-card"
                      onClick={() => startNewList(snap.suggestedName, snap.countryIds)}
                    >
                      <span className="snapshot-title">{snap.label}</span>
                      <span className="snapshot-meta">
                        {snap.countryIds.length} countries → Save &amp; practice
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Saved custom lists */}
            <div className="lists-section">
              <div className="lists-section-label">
                Saved Lists ({lists.length})
              </div>

              {lists.length === 0 ? (
                <div className="lists-empty">
                  <p style={{ margin: '0 0 10px' }}>
                    No custom practice lists yet. Build one from scratch, capture missed countries from any round, or start from a preset below.
                  </p>
                  <div className="preset-pill-row">
                    {presets.slice(0, 6).map((p) => (
                      <button
                        key={p.label}
                        type="button"
                        className="btn"
                        style={{ fontSize: 12, padding: '5px 10px' }}
                        onClick={() => startNewList(p.label, p.countryIds)}
                      >
                        <Plus size={12} /> {p.label} ({p.countryIds.length})
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="saved-lists-stack">
                  {lists.map((list) => {
                    const isActive = activeListId === list.id;
                    const previewCountries = list.countryIds
                      .slice(0, 8)
                      .map((id) => COUNTRY_BY_ID[id])
                      .filter(Boolean);
                    return (
                      <div
                        key={list.id}
                        className={`saved-list-card ${isActive ? 'active' : ''}`}
                      >
                        <div className="saved-list-top">
                          <div className="saved-list-head">
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                              <strong style={{ fontSize: 15 }}>{list.name}</strong>
                              <span className="stat-pill">{list.countryIds.length} countries</span>
                              {isActive && <span className="stat-pill emerald">Active</span>}
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 6, flexWrap: 'wrap' }}>
                              {previewCountries.map((c) => (
                                <CountryFlag key={c.id} iso2={c.iso2} size="xs" />
                              ))}
                              {list.countryIds.length > 8 && (
                                <span style={{ fontSize: 11.5, color: 'var(--text-muted)', marginLeft: 4 }}>
                                  +{list.countryIds.length - 8} more
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="saved-list-actions">
                            {confirmDeleteId === list.id ? (
                              <>
                                <button
                                  type="button"
                                  className="btn"
                                  style={{ fontSize: 11.5, padding: '4px 8px' }}
                                  onClick={() => setConfirmDeleteId(null)}
                                >
                                  Cancel
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-danger-soft"
                                  style={{ fontSize: 11.5, padding: '4px 8px' }}
                                  onClick={() => {
                                    onDeleteList(list.id);
                                    setConfirmDeleteId(null);
                                  }}
                                >
                                  Delete
                                </button>
                              </>
                            ) : (
                              <>
                                <button
                                  type="button"
                                  className="btn btn-ghost"
                                  style={{ padding: 6 }}
                                  onClick={() => {
                                    const url = buildShareableListUrl(list);
                                    void copyTextToClipboard(url).then((ok) => {
                                      onNotify?.(
                                        ok
                                          ? `Copied shareable link for "${list.name}"`
                                          : 'Could not copy link — clipboard unavailable',
                                      );
                                    });
                                  }}
                                  title="Copy shareable link for this list"
                                  aria-label={`Copy shareable link for ${list.name}`}
                                >
                                  <Link2 size={14} />
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-ghost"
                                  style={{ padding: 6 }}
                                  onClick={() => {
                                    setConfirmDeleteId(null);
                                    startEditingList(list);
                                  }}
                                  title="Edit list"
                                  aria-label={`Edit ${list.name}`}
                                >
                                  <Pencil size={14} />
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-ghost"
                                  style={{ padding: 6 }}
                                  onClick={() => {
                                    setConfirmDeleteId(null);
                                    startNewList(`${list.name} (Copy)`, list.countryIds);
                                  }}
                                  title="Duplicate list"
                                  aria-label={`Duplicate ${list.name}`}
                                >
                                  <Copy size={14} />
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-ghost"
                                  style={{ padding: 6, color: 'var(--text-danger)' }}
                                  onClick={() => setConfirmDeleteId(list.id)}
                                  title="Delete list"
                                  aria-label={`Delete ${list.name}`}
                                >
                                  <Trash2 size={14} />
                                </button>
                              </>
                            )}
                          </div>
                        </div>

                        <div className="saved-list-modes">
                          <span style={{ fontSize: 11.5, color: 'var(--text-muted)', marginRight: 4 }}>
                            Practice in:
                          </span>
                          <button
                            type="button"
                            className="btn btn-primary"
                            style={{ fontSize: 12, padding: '5px 10px' }}
                            onClick={() => {
                              onPracticeList(list.id, 'learn');
                              onClose();
                            }}
                          >
                            <GraduationCap size={13} /> Learn
                          </button>
                          <button
                            type="button"
                            className="btn"
                            style={{ fontSize: 12, padding: '5px 10px' }}
                            onClick={() => {
                              onPracticeList(list.id, 'pinpoint');
                              onClose();
                            }}
                          >
                            <Crosshair size={13} /> Pinpoint
                          </button>
                          <button
                            type="button"
                            className="btn"
                            style={{ fontSize: 12, padding: '5px 10px' }}
                            onClick={() => {
                              onPracticeList(list.id, 'identify');
                              onClose();
                            }}
                          >
                            <Eye size={13} /> Identify
                          </button>
                          <button
                            type="button"
                            className="btn"
                            style={{ fontSize: 12, padding: '5px 10px' }}
                            onClick={() => {
                              onPracticeList(list.id, 'capitals');
                              onClose();
                            }}
                          >
                            <Landmark size={13} /> Capitals
                          </button>
                          <button
                            type="button"
                            className="btn"
                            style={{ fontSize: 12, padding: '5px 10px' }}
                            onClick={() => {
                              onPracticeList(list.id, 'flags');
                              onClose();
                            }}
                          >
                            <Flag size={13} /> Flags
                          </button>
                          <button
                            type="button"
                            className="btn"
                            style={{ fontSize: 12, padding: '5px 10px' }}
                            onClick={() => {
                              onPracticeList(list.id, 'blitz');
                              onClose();
                            }}
                          >
                            <ListChecks size={13} /> Name All
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Starter Presets for quick list creation */}
            {lists.length > 0 && (
              <div className="lists-section">
                <div className="lists-section-label">Quick Starter Presets</div>
                <div className="preset-pill-row">
                  {presets.map((p) => (
                    <button
                      key={p.label}
                      type="button"
                      className="btn"
                      style={{ fontSize: 12, padding: '5px 10px' }}
                      onClick={() => startNewList(p.label, p.countryIds)}
                    >
                      <Plus size={12} /> {p.label} ({p.countryIds.length})
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          /* ==================== LIST EDITOR ==================== */
          <div className="lists-modal-body">
            <div className="editor-top-row">
              <input
                ref={nameInputRef}
                type="text"
                className="editor-name-input"
                value={draftName}
                onChange={(e) => setDraftName(e.target.value)}
                aria-label="Practice list name"
                placeholder="List name (e.g. Hard African Capitals, Balkans, Missed Set)…"
              />
              <span className="stat-pill emerald" style={{ flexShrink: 0 }}>
                {draftIds.size} selected
              </span>
            </div>

            {/* Search, continent filter, paste & preset helpers */}
            <div className="editor-toolbar">
              <div className="editor-search-wrap">
                <Search size={14} color="var(--text-muted)" />
                <input
                  type="text"
                  className="editor-search-input"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  aria-label="Filter countries or capitals"
                  placeholder="Filter countries or capitals…"
                />
                {search && (
                  <button
                    type="button"
                    className="btn btn-ghost"
                    style={{ padding: 3 }}
                    onClick={() => setSearch('')}
                    aria-label="Clear filter"
                  >
                    <X size={13} />
                  </button>
                )}
              </div>

              <button
                type="button"
                className="btn"
                style={{ fontSize: 12, padding: '6px 10px' }}
                onClick={() => setShowPasteBox((v) => !v)}
              >
                <ClipboardPaste size={13} /> Paste Names
              </button>

              <button
                type="button"
                className="btn"
                style={{ fontSize: 12, padding: '6px 10px' }}
                onClick={() => {
                  setDraftIds((prev) => {
                    const next = new Set(prev);
                    filteredCountries.forEach((c) => next.add(c.id));
                    return next;
                  });
                }}
              >
                Add Shown ({filteredCountries.length})
              </button>

              <button
                type="button"
                className="btn btn-ghost"
                style={{ fontSize: 12, padding: '6px 10px' }}
                onClick={() => setDraftIds(new Set())}
                disabled={draftIds.size === 0}
              >
                Clear
              </button>
            </div>

            {showPasteBox && (
              <div className="paste-box-panel">
                <textarea
                  className="paste-textarea"
                  rows={2}
                  value={pasteText}
                  onChange={(e) => setPasteText(e.target.value)}
                  aria-label="Paste country names"
                  placeholder="Paste country names separated by commas or new lines (e.g. Croatia, Slovenia, Bosnia, Serbia)…"
                />
                <div className="paste-box-footer">
                  <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                    {pasteFeedback ?? 'Aliases & minor typos are matched automatically'}
                  </span>
                  <button
                    type="button"
                    className="btn btn-emerald"
                    style={{ fontSize: 12, padding: '5px 12px' }}
                    onClick={handleApplyPaste}
                  >
                    Add Countries
                  </button>
                </div>
              </div>
            )}

            {/* Continent filter pills */}
            <div className="editor-continent-tabs">
              {(['All', ...CONTINENTS] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  className={`seg-btn ${continentTab === tab ? 'active' : ''}`}
                  onClick={() => setContinentTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Country picker grid */}
            <div className="picker-grid">
              {filteredCountries.map((c) => {
                const checked = draftIds.has(c.id);
                return (
                  <button
                    key={c.id}
                    type="button"
                    className={`picker-item ${checked ? 'selected' : ''}`}
                    aria-pressed={checked}
                    onClick={() => toggleCountryId(c.id)}
                  >
                    <span className="picker-check">
                      {checked && <Check size={11} strokeWidth={3} />}
                    </span>
                    <CountryFlag iso2={c.iso2} size="xs" />
                    <span className="picker-name">{c.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Editor footer */}
            <div className="editor-footer">
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => {
                  setEditingId(null);
                  setIsCreating(false);
                }}
              >
                Back
              </button>

              <div className="editor-footer-actions">
                <button
                  type="button"
                  className="btn"
                  disabled={draftIds.size === 0}
                  onClick={() => handleSave()}
                >
                  Save Only
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={draftIds.size === 0}
                  onClick={() => handleSave('learn')}
                >
                  <GraduationCap size={13} /> Learn
                </button>
                <button
                  type="button"
                  className="btn"
                  disabled={draftIds.size === 0}
                  onClick={() => handleSave('pinpoint')}
                >
                  <Crosshair size={13} /> Pinpoint
                </button>
                <button
                  type="button"
                  className="btn btn-emerald"
                  disabled={draftIds.size === 0}
                  onClick={() => handleSave('identify')}
                >
                  <Eye size={13} /> Identify
                </button>
                <button
                  type="button"
                  className="btn"
                  disabled={draftIds.size === 0}
                  onClick={() => handleSave('capitals')}
                >
                  <Landmark size={13} /> Capitals
                </button>
                <button
                  type="button"
                  className="btn"
                  disabled={draftIds.size === 0}
                  onClick={() => handleSave('flags')}
                >
                  <Flag size={13} /> Flags
                </button>
                <button
                  type="button"
                  className="btn"
                  disabled={draftIds.size === 0}
                  onClick={() => handleSave('blitz')}
                >
                  <ListChecks size={13} /> Name All
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
