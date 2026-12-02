import { ArrowUpRight, BookOpen, Download, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { InkedWall } from './components/InkedWall';
import {
  ARCHIVE_ENTRIES,
  BOOKS,
  INK_HOTSPOTS,
  TOTAL_BOOK_PAGES,
  type ArchiveEntry,
} from './data/sketchNotes';

type SourceFilter = 'all' | 'ux' | 'book' | 'notes';

export default function App() {
  const [activeId, setActiveId] = useState<string>(INK_HOTSPOTS[0].id);
  const [clearSignal, setClearSignal] = useState(0);
  const [hasUserInk, setHasUserInk] = useState(false);
  const [indexOpen, setIndexOpen] = useState(false);
  const [booksOpen, setBooksOpen] = useState(false);
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [previewEntry, setPreviewEntry] = useState<ArchiveEntry | null>(null);

  const activeSpot = useMemo(
    () => INK_HOTSPOTS.find((spot) => spot.id === activeId) ?? INK_HOTSPOTS[0],
    [activeId]
  );

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ARCHIVE_ENTRIES.filter((entry) => {
      if (sourceFilter !== 'all' && entry.source !== sourceFilter) return false;
      if (!q) return true;
      return (
        entry.title.toLowerCase().includes(q) ||
        entry.theme.toLowerCase().includes(q) ||
        entry.ref.toLowerCase().includes(q) ||
        entry.summary.toLowerCase().includes(q) ||
        (entry.quote && entry.quote.toLowerCase().includes(q))
      );
    });
  }, [sourceFilter, searchQuery]);

  const handleUserDrawChange = useCallback((next: boolean) => {
    setHasUserInk(next);
  }, []);

  const toggleBooks = useCallback(() => {
    setBooksOpen((prev) => {
      const next = !prev;
      if (next) setIndexOpen(false);
      return next;
    });
  }, []);

  const openBooksFromWall = useCallback(() => {
    setIndexOpen(false);
    setBooksOpen(true);
  }, []);

  const toggleIndex = useCallback(() => {
    setIndexOpen((prev) => {
      const next = !prev;
      if (next) setBooksOpen(false);
      return next;
    });
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (previewEntry) {
        setPreviewEntry(null);
      } else if (booksOpen) {
        setBooksOpen(false);
      } else if (indexOpen) {
        setIndexOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewEntry, booksOpen, indexOpen]);

  return (
    <div className="min-h-[100dvh] w-full flex flex-col justify-between bg-[#FFFFFF] text-[#090A08]">
      {/* FULL-BLEED RESPONSIVE NEO-EXPRESSIONIST INK WALL (PAPPATER© INKED INSIDE) */}
      <main className="flex-1 w-full">
        <InkedWall
          activeHotspotId={activeSpot.id}
          onSelectHotspot={setActiveId}
          clearSignal={clearSignal}
          onUserDrawChange={handleUserDrawChange}
          onOpenBooks={openBooksFromWall}
        />
      </main>

      {/* CLEAN LIGHTBOX FOR INSPECTING UX POSTERS */}
      {previewEntry && previewEntry.imageUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={previewEntry.title}
          onClick={() => setPreviewEntry(null)}
          className="fixed inset-0 z-50 bg-[#090A08]/85 flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90dvh] bg-[#FFFFFF] border-2 border-[#090A08] flex flex-col overflow-hidden"
          >
            <div className="px-4 py-3 border-b-2 border-[#090A08] flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="font-mono-code text-[10px] font-bold uppercase text-[#090A08]/65 tabular-nums">
                  {previewEntry.ref} · {previewEntry.theme}
                </div>
                <div className="font-sans-ui text-sm sm:text-base font-bold text-[#090A08] truncate">
                  {previewEntry.title}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPreviewEntry(null)}
                aria-label="Close plate preview"
                className="inline-flex items-center justify-center px-2.5 py-2 min-h-[38px] border-[1.5px] border-[#090A08] text-[#090A08] hover:bg-[#090A08] hover:text-[#FFFFFF] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4 stroke-[2.4]" aria-hidden="true" />
              </button>
            </div>
            <div className="p-4 bg-[#FFFFFF] flex-1 overflow-auto flex items-center justify-center">
              <img
                src={previewEntry.imageUrl}
                alt={previewEntry.title}
                className="max-w-full max-h-[68dvh] object-contain border border-[#090A08]/20"
              />
            </div>
            <div className="px-4 py-2.5 border-t border-[#090A08]/20 font-sans-ui text-xs text-[#090A08]/85">
              {previewEntry.summary}
            </div>
          </div>
        </div>
      )}

      {/* PINNED ARCHIVAL MARGIN STRIP + ATTACHED DRAWERS */}
      <footer className="sticky bottom-0 z-30 w-full bg-[#FFFFFF] border-t-2 border-[#090A08]">
        {/* UNIFIED BOOKS LIST WITH DOWNLOAD OPTIONS */}
        {booksOpen && (
          <section
            id="books-download-panel"
            aria-label="Books list and PDF downloads"
            className="absolute bottom-full inset-x-0 z-30 max-h-[68dvh] overflow-y-auto bg-[#FFFFFF] border-t-2 border-[#090A08]"
          >
            <div className="max-w-4xl mx-auto px-4 sm:px-8 py-5 space-y-4">
              <div className="flex items-center justify-between gap-4 pb-3 border-b-2 border-[#090A08]">
                <div>
                  <div className="font-mono-code text-[11px] font-bold uppercase text-[#090A08]/65 tabular-nums">
                    {BOOKS.length} VOLUMES · {TOTAL_BOOK_PAGES} PAGES TOTAL
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#090A08]">
                    Books by pappater
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setBooksOpen(false)}
                  aria-label="Close books list"
                  className="inline-flex items-center justify-center px-3 py-2 min-h-[40px] border-[1.5px] border-[#090A08] font-mono-code text-xs font-bold uppercase hover:bg-[#090A08] hover:text-[#FFFFFF] transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4 stroke-[2.4]" aria-hidden="true" />
                </button>
              </div>

              <ul className="divide-y-[1.5px] divide-[#090A08] border-[1.5px] border-[#090A08]">
                {BOOKS.map((book) => (
                  <li
                    key={book.id}
                    className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#FFFFFF]"
                  >
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 font-mono-code text-[11px] font-bold uppercase text-[#090A08]/70 tabular-nums">
                        <span className="text-[#090A08]">{book.part}</span>
                        <span aria-hidden="true">·</span>
                        <span>{book.pages} PAGES</span>
                        <span aria-hidden="true">·</span>
                        <span>{book.sizeLabel}</span>
                      </div>
                      <h3 className="font-display text-xl font-bold text-[#090A08] leading-snug">
                        {book.title}
                      </h3>
                      <p className="font-sans-ui text-xs sm:text-sm text-[#090A08]/85 max-w-2xl">
                        {book.subtitle}
                      </p>
                      <p className="font-display italic text-xs text-[#090A08]/75">
                        {book.epigraph}{' '}
                        <span className="not-italic font-mono-code text-[10px] uppercase">
                          — {book.epigraphSource}
                        </span>
                      </p>
                    </div>

                    <a
                      href={book.pdfUrl}
                      download={book.filename}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] bg-[#090A08] text-[#FFFFFF] font-mono-code text-xs font-bold uppercase tracking-wider hover:bg-[#222222] transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-[#090A08] focus-visible:outline-offset-2"
                    >
                      <Download className="w-3.5 h-3.5 stroke-[2.4]" aria-hidden="true" />
                      <span>Download PDF ({book.pages}p)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* EXPANDABLE ARCHIVE READER DRAWER */}
        {indexOpen && (
          <section
            id="archive-index-drawer"
            aria-label="Archive of a clueless man Parts 1 and 2, UX plates, and notes index"
            className="absolute bottom-full inset-x-0 z-30 max-h-[68dvh] overflow-y-auto bg-[#FFFFFF] border-t-2 border-[#090A08]"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-8 py-5 space-y-5">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b-2 border-[#090A08]">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 font-mono-code text-[11px] font-bold uppercase text-[#090A08]/70 tabular-nums">
                    <span>
                      {TOTAL_BOOK_PAGES} PAGES ({BOOKS.length} BOOKS)
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>75% BOOKS / 25% NOTES &amp; UX</span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#090A08]">
                    Archive of a clueless man — Pt. 1 &amp; Pt. 2
                  </h2>
                  <p className="font-sans-ui text-xs sm:text-sm text-[#090A08]/85 max-w-2xl">
                    <span className="italic">{BOOKS[0].epigraph}</span> /{' '}
                    <span className="italic">{BOOKS[1].epigraph}</span>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {BOOKS.map((book) => (
                    <a
                      key={book.id}
                      href={book.pdfUrl}
                      download={book.filename}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[42px] bg-[#090A08] text-[#FFFFFF] font-mono-code text-xs font-bold uppercase tracking-wider hover:bg-[#222222] transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-[#090A08] focus-visible:outline-offset-2"
                    >
                      <Download className="w-3.5 h-3.5 stroke-[2.4]" aria-hidden="true" />
                      <span>
                        {book.part} ({book.pages}p)
                      </span>
                    </a>
                  ))}
                  <button
                    type="button"
                    onClick={() => setIndexOpen(false)}
                    aria-label="Close book and archive index"
                    className="inline-flex items-center justify-center px-3 py-2.5 min-h-[42px] border-[1.5px] border-[#090A08] font-mono-code text-xs font-bold uppercase hover:bg-[#090A08] hover:text-[#FFFFFF] transition-colors cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4 stroke-[2.4]" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {(['all', 'book', 'notes', 'ux'] as const).map((tab) => {
                    const selected = sourceFilter === tab;
                    const label =
                      tab === 'all'
                        ? `All (${ARCHIVE_ENTRIES.length})`
                        : tab === 'book'
                          ? `Books · ${TOTAL_BOOK_PAGES}p (${ARCHIVE_ENTRIES.filter((e) => e.source === 'book').length})`
                          : tab === 'notes'
                            ? `Notes (${ARCHIVE_ENTRIES.filter((e) => e.source === 'notes').length})`
                            : `UX Plates (${ARCHIVE_ENTRIES.filter((e) => e.source === 'ux').length})`;
                    return (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setSourceFilter(tab)}
                        aria-pressed={selected}
                        className={`px-3 py-1.5 min-h-[36px] border-[1.5px] border-[#090A08] font-mono-code text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                          selected
                            ? 'bg-[#090A08] text-[#FFFFFF]'
                            : 'bg-[#FFFFFF] text-[#090A08] hover:bg-[#090A08] hover:text-[#FFFFFF]'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>

                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Clay, Jasmine, Netravathi, Koi, Irbit..."
                  aria-label="Search UX plates, book chapters, and notes"
                  className="w-full sm:w-80 px-3 py-1.5 min-h-[36px] border-[1.5px] border-[#090A08] bg-[#FFFFFF] text-[#090A08] placeholder:text-[#090A08]/45 font-mono-code text-xs focus-visible:outline-2 focus-visible:outline-[#090A08] focus-visible:outline-offset-2"
                />
              </div>

              {filteredEntries.length === 0 ? (
                <p className="py-6 font-mono-code text-xs uppercase text-[#090A08]/70">
                  No matching plates, pages, or notes for “{searchQuery}”.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pb-2">
                  {filteredEntries.map((entry) => (
                    <article
                      key={entry.id}
                      className="p-3.5 border-[1.5px] border-[#090A08] bg-[#FFFFFF] flex flex-col justify-between gap-2.5"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2 font-mono-code text-[10px] font-bold uppercase text-[#090A08]/65 tabular-nums">
                          <span>
                            {entry.source === 'ux'
                              ? 'UX PLATE'
                              : entry.source === 'book'
                                ? 'BOOK'
                                : 'NOTES'}{' '}
                            · {entry.ref}
                          </span>
                          <span>{entry.theme}</span>
                        </div>
                        {entry.imageUrl && (
                          <button
                            type="button"
                            onClick={() => setPreviewEntry(entry)}
                            className="block w-full border border-[#090A08] bg-[#F6F6F4] overflow-hidden cursor-zoom-in group focus-visible:outline-2 focus-visible:outline-[#090A08] focus-visible:outline-offset-2"
                            aria-label={`Inspect ${entry.title}`}
                          >
                            <img
                              src={entry.imageUrl}
                              alt={entry.title}
                              loading="lazy"
                              className="w-full h-44 object-contain bg-[#FFFFFF] transition-transform duration-300 group-hover:scale-[1.02]"
                            />
                          </button>
                        )}
                        <h3 className="font-sans-ui text-sm font-bold leading-snug text-[#090A08]">
                          {entry.title}
                        </h3>
                        <p className="font-sans-ui text-xs leading-relaxed text-[#090A08]/85">
                          {entry.summary}
                        </p>
                      </div>
                      {entry.quote && (
                        <blockquote className="pt-1.5 border-t border-[#090A08]/20 font-display italic text-xs text-[#090A08]">
                          {entry.quote}
                        </blockquote>
                      )}
                    </article>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        <div className="w-full px-4 sm:px-6 py-2.5 flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
          <div className="min-w-0 flex-1 space-y-0.5">
            <div className="flex flex-wrap items-center gap-2 font-mono-code text-[11px] font-bold text-[#090A08]/65 uppercase tabular-nums">
              <span className="text-[#090A08]">{activeSpot.tag}</span>
              <span aria-hidden="true">·</span>
              <span>{activeSpot.meta}</span>
            </div>
            <p className="font-sans-ui text-xs sm:text-sm font-medium text-[#090A08] line-clamp-2 lg:truncate">
              <span className="font-bold">{activeSpot.title}:</span> {activeSpot.excerpt}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {hasUserInk && (
              <button
                type="button"
                onClick={() => setClearSignal((s) => s + 1)}
                className="px-3 py-2 min-h-[40px] border-[1.5px] border-[#090A08] font-mono-code text-xs font-bold uppercase hover:bg-[#090A08] hover:text-[#FFFFFF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Clear Ink
              </button>
            )}

            <button
              type="button"
              onClick={toggleIndex}
              aria-expanded={indexOpen}
              aria-controls="archive-index-drawer"
              className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-[40px] border-[1.5px] border-[#090A08] font-mono-code text-xs font-bold uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-[#090A08] focus-visible:outline-offset-2 ${
                indexOpen
                  ? 'bg-[#090A08] text-[#FFFFFF]'
                  : 'bg-[#FFFFFF] text-[#090A08] hover:bg-[#090A08] hover:text-[#FFFFFF]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 stroke-[2.2]" aria-hidden="true" />
              <span>{indexOpen ? 'Close Index' : `Book & UX (${ARCHIVE_ENTRIES.length})`}</span>
            </button>

            <button
              type="button"
              onClick={toggleBooks}
              aria-expanded={booksOpen}
              aria-controls="books-download-panel"
              className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-[40px] border-[1.5px] border-[#090A08] font-mono-code text-xs font-bold uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-[#090A08] focus-visible:outline-offset-2 ${
                booksOpen
                  ? 'bg-[#090A08] text-[#FFFFFF]'
                  : 'bg-[#FFFFFF] text-[#090A08] hover:bg-[#090A08] hover:text-[#FFFFFF]'
              }`}
            >
              <Download className="w-3.5 h-3.5 stroke-[2.2]" aria-hidden="true" />
              <span>{booksOpen ? 'Close Books' : `Books (${BOOKS.length})`}</span>
            </button>

            <a
              href="https://pappater.github.io/notes"
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[40px] bg-[#090A08] text-[#FFFFFF] font-mono-code text-xs font-bold uppercase tracking-wider hover:bg-[#222222] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#090A08] focus-visible:outline-offset-2"
            >
              <span>pappater.github.io/notes</span>
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.4]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
