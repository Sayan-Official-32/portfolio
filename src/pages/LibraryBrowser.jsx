import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../utils/supabase';

// ── Recursive folder tree node ──────────────────────────────────────────────
function FolderNode({ folder, allFolders, selectedId, onSelect, depth = 0 }) {
  const children = allFolders.filter(f => f.parent_folder_id === folder.id);
  const isSelected = selectedId === folder.id;
  const hasChildren = children.length > 0;
  const [open, setOpen] = useState(depth < 1); // auto-expand first level

  const booksInFolder = 0; // count handled in parent for perf

  return (
    <div>
      <button
        onClick={() => {
          onSelect(folder.id);
          if (hasChildren) setOpen(o => !o);
        }}
        className={`w-full flex items-center gap-2 py-2 rounded-lg text-sm font-medium transition-all text-left group ${
          isSelected
            ? 'bg-white text-black'
            : 'text-white/60 hover:text-white hover:bg-white/[0.06]'
        }`}
        style={{ paddingLeft: `${12 + depth * 14}px`, paddingRight: '12px' }}
      >
        {/* Chevron */}
        <span className={`shrink-0 transition-transform duration-200 ${open && hasChildren ? 'rotate-90' : ''}`}>
          {hasChildren ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          ) : <span className="w-3 inline-block" />}
        </span>

        {/* Folder icon */}
        <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill={isSelected ? 'black' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
          <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
        </svg>

        <span className="truncate flex-1">{folder.name}</span>
      </button>

      <AnimatePresence initial={false}>
        {open && hasChildren && (
          <motion.div
            key="children"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="overflow-hidden"
          >
            {children.map(child => (
              <FolderNode
                key={child.id}
                folder={child}
                allFolders={allFolders}
                selectedId={selectedId}
                onSelect={onSelect}
                depth={depth + 1}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Book Card ────────────────────────────────────────────────────────────────
function BookCard({ book, folderName, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.045, duration: 0.3 }}
      className="bg-[#141414] border border-white/[0.08] rounded-xl overflow-hidden hover:border-white/20 transition-all duration-200 flex flex-col group"
    >
      {/* Cover / thumbnail */}
      <div className="h-44 bg-[#1c1c1c] relative overflow-hidden shrink-0">
        {book.cover_url ? (
          <img
            src={book.cover_url}
            alt={book.title}
            className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 select-none">
            <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="opacity-15">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
            </svg>
            <span className="text-white/20 text-[11px] font-bold tracking-widest uppercase">PDF</span>
          </div>
        )}
        {/* Folder badge */}
        {folderName && (
          <div className="absolute top-2 left-2 bg-black/65 backdrop-blur-sm text-white/70 text-[10px] px-2 py-0.5 rounded-full font-medium">
            {folderName}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1 gap-1.5">
        <h3 className="text-white font-bold text-sm leading-tight line-clamp-2">{book.title}</h3>
        {book.author && <p className="text-white/40 text-xs">{book.author}</p>}
        {book.description && (
          <p className="text-white/30 text-xs line-clamp-2 leading-relaxed mt-0.5">{book.description}</p>
        )}
        {book.tags && book.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-1">
            {book.tags.slice(0, 3).map((tag, i) => (
              <span key={i} className="text-white/40 bg-white/[0.05] text-[10px] px-2 py-0.5 rounded-full border border-white/[0.07]">
                {tag}
              </span>
            ))}
          </div>
        )}
        <div className="mt-auto pt-3">
          {book.pdf_url ? (
            <a
              href={book.pdf_url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-1.5 bg-white text-black text-xs font-bold py-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
              </svg>
              Open PDF
            </a>
          ) : (
            <div className="w-full flex items-center justify-center text-white/20 text-xs font-bold py-2 rounded-lg bg-white/[0.03] border border-white/[0.06]">
              No PDF attached
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// ── Main Component ────────────────────────────────────────────────────────────
export default function LibraryBrowser() {
  const navigate = useNavigate();
  const [folders, setFolders] = useState([]);
  const [books, setBooks] = useState([]);
  const [selectedFolderId, setSelectedFolderId] = useState(null); // null = all books
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false); // mobile

  // Auth gate
  useEffect(() => {
    if (localStorage.getItem('library_auth') !== 'true') {
      navigate('/library');
      return;
    }
    fetchData();
  }, [navigate]);

  const fetchData = useCallback(async () => {
    setLoading(true);
    const [fRes, bRes] = await Promise.all([
      supabase.from('library_folders').select('*').order('name'),
      supabase.from('library_books').select('*').order('title'),
    ]);
    if (!fRes.error) setFolders(fRes.data || []);
    if (!bRes.error) setBooks(bRes.data || []);
    setLoading(false);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('library_auth');
    navigate('/library');
  };

  // Recursively collect a folder's ID + all its children's IDs
  const getDescendantFolderIds = (folderId, allFolders) => {
    const ids = [folderId];
    const children = allFolders.filter(f => f.parent_folder_id === folderId);
    for (const child of children) {
      ids.push(...getDescendantFolderIds(child.id, allFolders));
    }
    return ids;
  };

  // Derived data
  const rootFolders = folders.filter(f => !f.parent_folder_id);
  const selectedFolder = folders.find(f => f.id === selectedFolderId);

  const filteredBooks = books.filter(book => {
    const q = searchQuery.trim().toLowerCase();
    // When searching, scan ALL books across all folders globally
    if (q !== '') {
      return (
        book.title?.toLowerCase().includes(q) ||
        book.author?.toLowerCase().includes(q) ||
        book.tags?.some(t => t.toLowerCase().includes(q))
      );
    }
    // No search query — apply folder filter
    if (selectedFolderId === null) return true;
    const folderIds = getDescendantFolderIds(selectedFolderId, folders);
    return folderIds.includes(book.folder_id);
  });

  const getFolderName = (folderId) => folders.find(f => f.id === folderId)?.name;

  // Sidebar content (shared between desktop + mobile drawer)
  const SidebarContent = () => (
    <div className="p-3 space-y-0.5">
      {/* All Books */}
      <button
        onClick={() => { setSelectedFolderId(null); setSidebarOpen(false); }}
        className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all text-left ${
          selectedFolderId === null
            ? 'bg-white text-black'
            : 'text-white/60 hover:text-white hover:bg-white/[0.06]'
        }`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
        </svg>
        All Books
        <span className="ml-auto text-[11px] opacity-50 font-mono">{books.length}</span>
      </button>

      {rootFolders.length > 0 && (
        <>
          <p className="text-white/25 text-[10px] font-bold uppercase tracking-widest px-3 pt-3 pb-1">Folders</p>
          {rootFolders.map(folder => (
            <FolderNode
              key={folder.id}
              folder={folder}
              allFolders={folders}
              selectedId={selectedFolderId}
              onSelect={(id) => { setSelectedFolderId(id); setSidebarOpen(false); }}
            />
          ))}
        </>
      )}
      {rootFolders.length === 0 && (
        <p className="text-white/20 text-xs italic px-3 pt-2">No folders yet</p>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0a0a0a] font-sora flex flex-col">

      {/* ── Top Bar ── */}
      <div className="bg-[#0f0f0f] border-b border-white/[0.07] px-4 lg:px-8 py-3.5 flex items-center gap-4 sticky top-0 z-30">
        {/* Mobile: hamburger */}
        <button
          onClick={() => setSidebarOpen(true)}
          className="lg:hidden text-white/50 hover:text-white transition-colors p-1"
          aria-label="Open sidebar"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>
          </svg>
        </button>

        {/* Logo */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="w-7 h-7 bg-white rounded-md flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
            </svg>
          </div>
          <span className="text-white font-bold text-sm tracking-tight hidden sm:block">Private Library</span>
        </div>

        {/* Search */}
        <div className="flex-1 max-w-xs">
          <div className="relative">
            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="absolute left-3 top-1/2 -translate-y-1/2 text-white/25 pointer-events-none">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input
              type="text"
              placeholder="Search title, author, tag…"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-white/[0.05] border border-white/[0.08] rounded-lg pl-8 pr-3 py-2 text-white text-xs placeholder-white/25 focus:outline-none focus:border-white/20 transition-all"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60">
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Exit */}
        <button
          onClick={handleLogout}
          className="ml-auto text-white/35 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shrink-0"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
            <polyline points="16 17 21 12 16 7"/>
            <line x1="21" y1="12" x2="9" y2="12"/>
          </svg>
          <span className="hidden sm:inline">Exit</span>
        </button>
      </div>

      {/* ── Mobile Sidebar Drawer ── */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-black/70 z-40 lg:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed top-0 left-0 h-full w-64 bg-[#0f0f0f] border-r border-white/[0.07] z-50 overflow-y-auto"
            >
              <div className="flex items-center justify-between p-4 border-b border-white/[0.07]">
                <span className="text-white font-bold text-sm">Library</span>
                <button onClick={() => setSidebarOpen(false)} className="text-white/40 hover:text-white">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                </button>
              </div>
              <SidebarContent />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── Body ── */}
      <div className="flex flex-1 overflow-hidden">

        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-56 shrink-0 bg-[#0d0d0d] border-r border-white/[0.07] overflow-y-auto">
          <SidebarContent />
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-5 lg:p-8">
            {/* Header */}
            <div className="mb-6">
              <h2 className="text-white font-bold text-lg">
                {selectedFolderId ? selectedFolder?.name ?? 'Folder' : 'All Books'}
              </h2>
              <p className="text-white/30 text-xs mt-1">
                {filteredBooks.length} book{filteredBooks.length !== 1 ? 's' : ''}
                {searchQuery && ` · matching "${searchQuery}"`}
              </p>
            </div>

            {/* States */}
            {loading ? (
              <div className="flex items-center justify-center h-52">
                <div className="w-7 h-7 border-2 border-white/15 border-t-white/70 rounded-full animate-spin" />
              </div>
            ) : filteredBooks.length === 0 ? (
              <div className="text-center py-24">
                <div className="w-14 h-14 bg-white/[0.04] rounded-2xl flex items-center justify-center mx-auto mb-4 border border-white/[0.07]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="opacity-20">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
                  </svg>
                </div>
                <p className="text-white/25 text-sm">
                  {searchQuery ? `No books match "${searchQuery}"` : 'No books in this section yet'}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-5">
                {filteredBooks.map((book, i) => (
                  <BookCard
                    key={book.id}
                    book={book}
                    folderName={book.folder_id && selectedFolderId === null ? getFolderName(book.folder_id) : null}
                    index={i}
                  />
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
