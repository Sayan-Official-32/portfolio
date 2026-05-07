import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../utils/supabase';
import { useSecureSession } from '../hooks/useSecureSession';
import { useSessionTimer } from '../hooks/useSessionTimer';
import { getRandomColor } from '../utils/colors';

// ── Recursive folder tree node ──────────────────────────────────────────────
// Expansion state is lifted up so navigation in the main area drives the sidebar
function FolderNode({ folder, allFolders, selectedId, onSelect, expandedIds, onToggle, depth = 0 }) {
  const children = allFolders.filter(f => f.parent_folder_id === folder.id);
  const isSelected = selectedId === folder.id;
  const hasChildren = children.length > 0;
  const open = expandedIds.has(folder.id);

  return (
    <div>
      <div
        className={`flex items-center rounded-lg transition-all ${
          isSelected ? 'bg-white text-black' : 'text-white/60 hover:text-white hover:bg-white/[0.06]'
        }`}
        style={{ paddingLeft: `${8 + depth * 14}px`, paddingRight: '8px' }}
      >
        {/* Chevron — ONLY toggles expand/collapse */}
        <button
          onClick={e => { e.stopPropagation(); onToggle(folder.id); }}
          className={`shrink-0 p-1.5 transition-transform duration-200 ${open ? 'rotate-90' : ''} ${!hasChildren ? 'invisible pointer-events-none' : ''}`}
          tabIndex={hasChildren ? 0 : -1}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </button>

        {/* Folder name — ONLY selects */}
        <button
          onClick={() => onSelect(folder.id)}
          className="flex items-center gap-2 flex-1 min-w-0 py-2 pr-2 text-left"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24"
            fill={isSelected ? 'black' : 'none'} 
            stroke={isSelected ? 'black' : getRandomColor(folder.id)} 
            strokeWidth="2"
            strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
            <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
          </svg>
          <span className="truncate text-sm font-medium">{folder.name}</span>
        </button>
      </div>

      <AnimatePresence initial={false}>
        {open && hasChildren && (
          <motion.div key="children"
            initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.18 }}
            className="overflow-hidden"
          >
            {children.map(child => (
              <FolderNode key={child.id} folder={child} allFolders={allFolders}
                selectedId={selectedId} onSelect={onSelect}
                expandedIds={expandedIds} onToggle={onToggle}
                depth={depth + 1} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}


// ── Sidebar — top-level component so it never remounts ───────────────────────
function SidebarContent({ rootFolders, allFolders, selectedFolderId, onSelect,
  totalBooks, onClose, expandedIds, onToggle }) {
  return (
    <div className="p-3 space-y-0.5">
      <button
        onClick={() => { onSelect(null); onClose?.(); }}
        className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all text-left ${
          selectedFolderId === null
            ? 'bg-white text-black'
            : 'text-white/60 hover:text-white hover:bg-white/[0.06]'
        }`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24"
          fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
        </svg>
        All Books
        <span className="ml-auto text-[11px] opacity-50 font-mono">{totalBooks}</span>
      </button>

      {rootFolders.length > 0 && (
        <>
          <p className="text-white/25 text-[10px] font-bold uppercase tracking-widest px-3 pt-3 pb-1">Folders</p>
          {rootFolders.map(folder => (
            <FolderNode key={folder.id} folder={folder} allFolders={allFolders}
              selectedId={selectedFolderId}
              onSelect={id => { onSelect(id); onClose?.(); }}
              expandedIds={expandedIds} onToggle={onToggle} />
          ))}
        </>
      )}
      {rootFolders.length === 0 && (
        <p className="text-white/20 text-xs italic px-3 pt-2">No folders yet</p>
      )}
    </div>
  );
}

// ── Book Card ─────────────────────────────────────────────────────────────────
function BookCard({ book, folderName, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.045, duration: 0.3 }}
      onClick={() => book.pdf_url && window.open(book.pdf_url, '_blank')}
      className={`bg-[#141414] border border-white/[0.08] rounded-xl overflow-hidden hover:border-white/20 transition-all duration-200 flex flex-col group ${book.pdf_url ? 'cursor-pointer' : 'cursor-default'}`}
    >
      <div className="h-44 bg-[#1c1c1c] relative overflow-hidden shrink-0">
        {book.cover_url ? (
          <img src={book.cover_url} alt={book.title}
            className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500" />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center p-4 text-center select-none relative transition-all duration-500 group-hover:scale-[1.1] group-hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
            style={{ 
              background: `linear-gradient(145deg, ${getRandomColor(book.folder_id || 'root')}, ${getRandomColor(book.folder_id || 'root')}dd)`,
            }}
          >
            {/* Premium Golden Border */}
            <div className="absolute inset-0 border-[2px] border-transparent pointer-events-none z-20"
              style={{ 
                background: 'linear-gradient(135deg, #bf953f, #fcf6ba, #b38728, #fbf5b7, #aa771c) border-box',
                WebkitMask: 'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)',
                WebkitMaskComposite: 'xor',
                maskComposite: 'exclude',
                opacity: 0.6
              }}
            />

            {/* Elegant spine effect */}
            <div className="absolute left-0 top-0 bottom-0 w-3 bg-black/20 border-r border-white/10 shadow-[2px_0_5px_rgba(0,0,0,0.2)] z-10" />
            
            {/* Subtle paper texture overlay */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
              style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3C%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} 
            />

            {/* Glossy reflection */}
            <div className="absolute top-0 left-3 right-0 h-[50%] bg-gradient-to-b from-white/15 to-transparent pointer-events-none z-10" />

            {/* Attractive Title Plate */}
            <div className="z-10 w-full px-4 py-6 border-y border-white/20 bg-black/30 backdrop-blur-[3px] relative overflow-hidden shadow-inner">
               <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#fcf6ba]/60 to-transparent" />
               <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#fcf6ba]/60 to-transparent" />
               
               <span className="text-white text-[18px] font-bold italic leading-tight block drop-shadow-2xl" 
                style={{ 
                  fontFamily: "'Times New Roman', Times, serif",
                  textShadow: '0 3px 6px rgba(0,0,0,0.9)' 
                }}>
                {book.title}
              </span>
            </div>
            
            {/* Minimalist book detail at bottom */}
            <div className="absolute bottom-3 right-3 opacity-30 z-10">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fcf6ba" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
              </svg>
            </div>
          </div>
        )}
        {folderName && (
          <div className="absolute top-2 left-2 bg-black/65 backdrop-blur-sm text-white/70 text-[10px] px-2 py-0.5 rounded-full font-medium">
            {folderName}
          </div>
        )}
      </div>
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
            <div className="w-full flex items-center justify-center gap-1.5 bg-white text-black text-xs font-bold py-2 rounded-lg hover:bg-gray-100 transition-colors shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
              </svg>
              Open PDF
            </div>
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

// ── Compact Book Card ─────────────────────────────────────────────────────────
function CompactBookCard({ book, folderName, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.02, duration: 0.2 }}
      onClick={() => book.pdf_url && window.open(book.pdf_url, '_blank')}
      className={`bg-[#0f0f0f] hover:bg-white/[0.03] border border-white/[0.05] hover:border-white/10 rounded-lg p-2.5 flex items-center gap-4 transition-all group ${book.pdf_url ? 'cursor-pointer' : 'cursor-default'}`}
    >
      {/* Mini Cover */}
      <div className="w-10 h-14 bg-[#1c1c1c] rounded overflow-hidden shrink-0 shadow-lg relative">
        {book.cover_url ? (
          <img src={book.cover_url} alt="" className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center relative"
            style={{ background: `linear-gradient(135deg, ${getRandomColor(book.folder_id || 'root')}, ${getRandomColor(book.folder_id || 'root')}dd)` }}>
             <div className="absolute left-0 top-0 bottom-0 w-1 bg-black/20" />
             <span className="text-white text-[5px] font-bold italic leading-tight p-0.5" style={{ fontFamily: "'Times New Roman', Times, serif" }}>
              {book.title}
             </span>
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h3 className="text-white font-bold text-sm truncate">{book.title}</h3>
          {folderName && (
            <span className="text-[10px] text-white/20 font-medium px-1.5 py-0.5 rounded-full border border-white/5 uppercase tracking-wider">
              {folderName}
            </span>
          )}
        </div>
        <div className="flex items-center gap-3 mt-1">
          {book.author && <p className="text-white/40 text-xs truncate">by {book.author}</p>}
          <div className="flex items-center gap-1">
            <div className={`w-1.5 h-1.5 rounded-full ${book.pdf_url ? 'bg-green-500 shadow-[0_0_6px_rgba(34,197,94,0.4)]' : 'bg-white/10'}`} />
            <span className="text-white/20 text-[10px] font-bold uppercase tracking-tighter">
              {book.pdf_url ? 'Available' : 'Missing PDF'}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 px-2 shrink-0">
        {book.tags && book.tags.slice(0, 1).map((tag, i) => (
          <span key={i} className="hidden md:inline-block text-white/25 bg-white/[0.04] text-[10px] px-2 py-0.5 rounded-full border border-white/5">
            {tag}
          </span>
        ))}
        {book.pdf_url && (
          <div className="p-2 text-white/30 group-hover:text-white bg-white/[0.03] group-hover:bg-white/10 rounded-lg transition-all">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>
            </svg>
          </div>
        )}
      </div>
    </motion.div>
  );
}

// ── Sub-Folder Card (shown when clicking a parent folder) ─────────────────────
function FolderCard({ folder, bookCount, onClick, index }) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.25 }}
      onClick={onClick}
      className="bg-[#141414] border border-white/[0.08] rounded-xl p-5 flex flex-col items-start gap-3 hover:border-white/25 hover:bg-[#1a1a1a] transition-all duration-200 text-left group w-full"
    >
      <div className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 relative overflow-hidden"
        style={{ backgroundColor: `${getRandomColor(folder.id)}15` }}>
        <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity" 
          style={{ background: `radial-gradient(circle at center, ${getRandomColor(folder.id)}, transparent)` }} />
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"
          fill={bookCount > 0 ? getRandomColor(folder.id) : 'none'} 
          stroke={getRandomColor(folder.id)} strokeWidth="1.5"
          strokeLinecap="round" strokeLinejoin="round" 
          className="relative z-10 transition-transform group-hover:scale-110"
          style={{ filter: `drop-shadow(0 0 8px ${getRandomColor(folder.id)}40)` }}>
          <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
        </svg>
      </div>
      <div>
        <p className="text-white font-bold text-sm">{folder.name}</p>
        <p className="text-white/35 text-xs mt-0.5">{bookCount} book{bookCount !== 1 ? 's' : ''}</p>
      </div>
    </motion.button>
  );
}

// ── Main Component ────────────────────────────────────────────────────────────
export default function LibraryBrowser() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedFolderId = searchParams.get('folder');

  const [folders, setFolders] = useState([]);
  const [books, setBooks] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [viewMode, setViewMode] = useState(() => localStorage.getItem('library_viewMode') || 'grid');
  const [sortBy, setSortBy] = useState(() => localStorage.getItem('library_sortBy') || 'title');
  const [sortOrder, setSortOrder] = useState(() => localStorage.getItem('library_sortOrder') || 'asc');
  const [showSortMenu, setShowSortMenu] = useState(false);
  const [groupBy, setGroupBy] = useState(() => localStorage.getItem('library_groupBy') || 'none');
  const [showGroupMenu, setShowGroupMenu] = useState(false);

  useEffect(() => {
    localStorage.setItem('library_viewMode', viewMode);
    localStorage.setItem('library_sortBy', sortBy);
    localStorage.setItem('library_sortOrder', sortOrder);
    localStorage.setItem('library_groupBy', groupBy);
  }, [viewMode, sortBy, sortOrder, groupBy]);

  // Fixed-expiry session: reads 'library_expiry' from sessionStorage — persists across refreshes
  const secondsLeft = useSessionTimer('library_expiry');

  // Lifted expand state — drives sidebar from both sidebar chevrons and main area navigation
  const [expandedIds, setExpandedIds] = useState(() => new Set());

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

  // Check auth on mount
  useEffect(() => {
    if (sessionStorage.getItem('library_auth') !== 'true') {
      navigate('/library');
      return;
    }
    fetchData();
  }, [navigate, fetchData]);

  // ── Secure session: sign out + redirect when library_expiry timestamp passes ──
  useSecureSession('library_expiry', useCallback(() => {
    sessionStorage.removeItem('library_auth');
    sessionStorage.removeItem('library_expiry');
    navigate('/library');
  }, [navigate]));

  // Build ancestor path for a folder
  const getFolderPath = useCallback((folderId, allFolders) => {
    if (!folderId) return [];
    const folder = allFolders.find(f => f.id === folderId);
    if (!folder) return [];
    return [...getFolderPath(folder.parent_folder_id, allFolders), folder];
  }, []);

  // Auto-expand path to selected folder once loaded
  useEffect(() => {
    if (folders.length > 0 && selectedFolderId) {
      const path = getFolderPath(selectedFolderId, folders);
      setExpandedIds(prev => {
        const next = new Set(prev);
        path.forEach(f => next.add(f.id));
        return next;
      });
    }
  }, [folders, selectedFolderId, getFolderPath]);

  const navigateTo = useCallback((id) => {
    if (id) setSearchParams({ folder: id });
    else setSearchParams({});
    setSidebarOpen(false);
  }, [setSearchParams]);

  // Manual toggle for sidebar chevrons
  const toggleExpanded = useCallback((id) => {
    setExpandedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem('library_auth');
    sessionStorage.removeItem('library_expiry');
    navigate('/library');
  };

  // Recursively collects a folder's ID + all descendant IDs
  const getDescendantIds = useCallback((folderId, allFolders) => {
    const ids = [folderId];
    allFolders.filter(f => f.parent_folder_id === folderId)
      .forEach(child => ids.push(...getDescendantIds(child.id, allFolders)));
    return ids;
  }, []);

  const getTotalBooks = folderId =>
    books.filter(b => getDescendantIds(folderId, folders).includes(b.folder_id)).length;

  // Derived data
  const rootFolders = folders.filter(f => !f.parent_folder_id);
  const selectedFolder = folders.find(f => f.id === selectedFolderId);
  const directChildren = folders.filter(f => f.parent_folder_id === selectedFolderId);
  const isSearching = searchQuery.trim() !== '';
  const showSubFolders = selectedFolderId !== null && directChildren.length > 0 && !isSearching;

  const filteredBooks = books.filter(book => {
    const q = searchQuery.trim().toLowerCase();
    if (q !== '') {
      return (
        book.title?.toLowerCase().includes(q) ||
        book.author?.toLowerCase().includes(q) ||
        book.tags?.some(t => t.toLowerCase().includes(q))
      );
    }
    if (selectedFolderId === null) return true;
    return getDescendantIds(selectedFolderId, folders).includes(book.folder_id);
  });

  const sortedBooks = [...filteredBooks].sort((a, b) => {
    let valA, valB;
    if (sortBy === 'title') {
      valA = a.title?.toLowerCase() || '';
      valB = b.title?.toLowerCase() || '';
    } else if (sortBy === 'status') {
      // Books with PDF come first if ascending
      valA = a.pdf_url ? 1 : 0;
      valB = b.pdf_url ? 1 : 0;
    } else {
      // created_at or other date fields
      valA = new Date(a.created_at || a.updated_at || 0).getTime();
      valB = new Date(b.created_at || b.updated_at || 0).getTime();
    }

    if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
    if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
    return 0;
  });

  const getFolderName = useCallback(folderId => folders.find(f => f.id === folderId)?.name, [folders]);

  const groupedBooks = React.useMemo(() => {
    if (groupBy === 'none') return [{ key: 'all', label: null, items: sortedBooks }];
    
    const groups = {};
    sortedBooks.forEach(book => {
      let key, label;
      if (groupBy === 'folder') {
        key = book.folder_id || 'root';
        label = getFolderName(book.folder_id) || 'Uncategorized';
      } else if (groupBy === 'author') {
        key = book.author || 'Unknown Author';
        label = key;
      } else if (groupBy === 'status') {
        key = book.pdf_url ? 'Available' : 'Missing';
        label = key === 'Available' ? 'Available PDFs' : 'Missing PDFs';
      }
      
      if (!groups[key]) groups[key] = { key, label, items: [] };
      groups[key].items.push(book);
    });
    
    // Sort groups by label
    return Object.values(groups).sort((a, b) => {
      if (a.key === 'root' || a.key === 'Unknown Author') return 1;
      if (b.key === 'root' || b.key === 'Unknown Author') return -1;
      return a.label.localeCompare(b.label);
    });
  }, [sortedBooks, groupBy, getFolderName]);

  const breadcrumb = getFolderPath(selectedFolderId, folders);

  const sidebarProps = {
    rootFolders, allFolders: folders,
    selectedFolderId, onSelect: navigateTo,
    totalBooks: books.length,
    expandedIds, onToggle: toggleExpanded,
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] font-sora flex flex-col">

      {/* ── Top Bar ── */}
      <div className="bg-[#0f0f0f] border-b border-white/[0.07] px-4 lg:px-8 py-3.5 flex items-center gap-4 sticky top-0 z-30">
        <button onClick={() => setSidebarOpen(true)}
          className="lg:hidden text-white/50 hover:text-white transition-colors p-1" aria-label="Open sidebar">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>
          </svg>
        </button>

        <div className="flex items-center gap-2.5 shrink-0">
          <div className="w-7 h-7 bg-white rounded-md flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"
              fill="none" stroke="black" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
            </svg>
          </div>
          <span className="text-white font-bold text-sm tracking-tight hidden sm:block">Private Library</span>
        </div>

        <div className="flex-1 max-w-xs">
          <div className="relative">
            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
              className="absolute left-3 top-1/2 -translate-y-1/2 text-white/25 pointer-events-none">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input type="text" placeholder="Search title, author, tag…" value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-white/[0.05] border border-white/[0.08] rounded-lg pl-8 pr-3 py-2 text-white text-xs placeholder-white/25 focus:outline-none focus:border-white/20 transition-all" />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60">
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24"
                  fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* ── Session Timer ── */}
        {(() => {
          const m = Math.floor(secondsLeft / 60);
          const s = secondsLeft % 60;
          return (
            <div className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-bold font-mono border transition-all ${
              secondsLeft < 60  ? 'bg-red-500/15 text-red-400 border-red-500/25' :
              secondsLeft < 120 ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                                  'bg-white/[0.05] text-white/35 border-white/[0.07]'
            }`}>
              <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                className={secondsLeft < 60 ? 'animate-pulse' : ''}>
                <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
              </svg>
              {String(m).padStart(2,'0')}:{String(s).padStart(2,'0')}
            </div>
          );
        })()}

        <div className="ml-auto flex items-center gap-4">
          <button onClick={() => navigate('/admin')}
            className="text-white/35 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20h9"/>
              <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
            </svg>
            <span className="hidden sm:inline">Admin</span>
          </button>

          <button onClick={handleLogout}
            className="text-white/35 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            <span className="hidden sm:inline">Exit</span>
          </button>
        </div>
      </div>

      {/* ── Mobile Sidebar Drawer ── */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)} className="fixed inset-0 bg-black/70 z-40 lg:hidden" />
            <motion.div initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed top-0 left-0 h-full w-64 bg-[#0f0f0f] border-r border-white/[0.07] z-50 overflow-y-auto">
              <div className="flex items-center justify-between p-4 border-b border-white/[0.07]">
                <span className="text-white font-bold text-sm">Library</span>
                <button onClick={() => setSidebarOpen(false)} className="text-white/40 hover:text-white">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"
                    fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                </button>
              </div>
              <SidebarContent {...sidebarProps} onClose={() => setSidebarOpen(false)} />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── Body ── */}
      <div className="flex flex-1 overflow-hidden">

        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-56 shrink-0 bg-[#0d0d0d] border-r border-white/[0.07] overflow-y-auto">
          <SidebarContent {...sidebarProps} />
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-5 lg:p-8">

            {/* Breadcrumb */}
            <div className="flex items-center gap-1.5 text-xs text-white/30 mb-4 flex-wrap">
              <button onClick={() => navigateTo(null)}
                className="hover:text-white/70 transition-colors font-medium">
                All Books
              </button>
              {breadcrumb.map((f, i) => (
                <React.Fragment key={f.id}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24"
                    fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6"/>
                  </svg>
                  <button onClick={() => navigateTo(f.id)}
                    className={`font-medium transition-colors ${i === breadcrumb.length - 1 ? 'text-white/80' : 'hover:text-white/70'}`}>
                    {f.name}
                  </button>
                </React.Fragment>
              ))}
            </div>

            {/* Section header & Controls */}
            <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h2 className="text-white font-bold text-lg">
                  {selectedFolderId ? selectedFolder?.name ?? 'Folder' : 'All Books'}
                </h2>
                <p className="text-white/30 text-xs mt-1">
                  {showSubFolders
                    ? `${directChildren.length} folder${directChildren.length !== 1 ? 's' : ''}`
                    : `${filteredBooks.length} book${filteredBooks.length !== 1 ? 's' : ''}${isSearching ? ` matching "${searchQuery}"` : ''}`
                  }
                </p>
              </div>

              {!showSubFolders && sortedBooks.length > 0 && (
                <div className="flex items-center gap-2">
                  {/* View Mode Toggle */}
                  <div className="flex items-center bg-white/[0.03] border border-white/[0.08] rounded-lg p-0.5 mr-2">
                    <button onClick={() => setViewMode('grid')}
                      className={`p-1.5 rounded-md transition-all ${viewMode === 'grid' ? 'bg-white/10 text-white' : 'text-white/30 hover:text-white/60'}`}
                      title="Grid View">
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
                      </svg>
                    </button>
                    <button onClick={() => setViewMode('compact')}
                      className={`p-1.5 rounded-md transition-all ${viewMode === 'compact' ? 'bg-white/10 text-white' : 'text-white/30 hover:text-white/60'}`}
                      title="Compact View">
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
                      </svg>
                    </button>
                  </div>

                  {/* Sorting Controls */}
                  <div className="relative">
                    <button 
                      onClick={() => setShowSortMenu(!showSortMenu)}
                      className="flex items-center gap-2 bg-white/[0.03] border border-white/[0.08] hover:border-white/20 rounded-lg px-3 py-2 text-xs font-medium text-white/70 transition-all">
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="21" y1="4" x2="14" y2="4"/><line x1="21" y1="12" x2="7" y2="12"/><line x1="21" y1="20" x2="11" y2="20"/><polyline points="3 8 6 11 9 8"/><line x1="6" y1="11" x2="6" y2="3"/>
                      </svg>
                      {sortBy === 'title' ? 'Name' : sortBy === 'status' ? 'Status' : 'Date'}
                      <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform ${showSortMenu ? 'rotate-180' : ''}`}>
                        <polyline points="6 9 12 15 18 9"/>
                      </svg>
                    </button>

                    <AnimatePresence>
                      {showSortMenu && (
                        <>
                          <div className="fixed inset-0 z-40" onClick={() => setShowSortMenu(false)} />
                          <motion.div 
                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                            transition={{ duration: 0.15 }}
                            className="absolute right-0 mt-2 w-40 bg-[#161616] border border-white/10 rounded-xl shadow-2xl z-50 overflow-hidden p-1">
                            {[
                              ['title', 'Name'],
                              ['status', 'Status'],
                              ['created_at', 'Date Modified']
                            ].map(([key, label]) => (
                              <button key={key}
                                onClick={() => { setSortBy(key); setShowSortMenu(false); }}
                                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors ${sortBy === key ? 'bg-white/5 text-white' : 'text-white/40 hover:text-white/70 hover:bg-white/[0.02]'}`}>
                                {label}
                                {sortBy === key && <div className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.5)]" />}
                              </button>
                            ))}
                            <div className="h-px bg-white/5 my-1" />
                            <button 
                              onClick={() => { setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc'); setShowSortMenu(false); }}
                              className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-white/40 hover:text-white/70 hover:bg-white/[0.02] transition-colors">
                              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={sortOrder === 'desc' ? 'rotate-180' : ''}>
                                <line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/>
                              </svg>
                              {sortOrder === 'asc' ? 'Ascending' : 'Descending'}
                            </button>
                          </motion.div>
                        </>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Group By Controls */}
                  <div className="relative">
                    <button 
                      onClick={() => setShowGroupMenu(!showGroupMenu)}
                      className="flex items-center gap-2 bg-white/[0.03] border border-white/[0.08] hover:border-white/20 rounded-lg px-3 py-2 text-xs font-medium text-white/70 transition-all">
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z"/><path d="M12 8l-4 4 4 4"/><path d="M16 12H8"/>
                      </svg>
                      {groupBy === 'none' ? 'Group' : groupBy === 'folder' ? 'By Folder' : groupBy === 'author' ? 'By Author' : 'By Status'}
                      <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform ${showGroupMenu ? 'rotate-180' : ''}`}>
                        <polyline points="6 9 12 15 18 9"/>
                      </svg>
                    </button>

                    <AnimatePresence>
                      {showGroupMenu && (
                        <>
                          <div className="fixed inset-0 z-40" onClick={() => setShowGroupMenu(false)} />
                          <motion.div 
                            initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.95 }}
                            className="absolute right-0 mt-2 w-40 bg-[#161616] border border-white/10 rounded-xl shadow-2xl z-50 overflow-hidden p-1">
                            {[
                              ['none', 'None (List)'],
                              ['folder', 'By Folder'],
                              ['author', 'By Author'],
                              ['status', 'By Status']
                            ].map(([key, label]) => (
                              <button key={key}
                                onClick={() => { setGroupBy(key); setShowGroupMenu(false); }}
                                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors ${groupBy === key ? 'bg-white/5 text-white' : 'text-white/40 hover:text-white/70 hover:bg-white/[0.02]'}`}>
                                {label}
                                {groupBy === key && <div className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.5)]" />}
                              </button>
                            ))}
                          </motion.div>
                        </>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              )}
            </div>

            {loading ? (
              <div className="flex items-center justify-center h-52">
                <div className="w-7 h-7 border-2 border-white/15 border-t-white/70 rounded-full animate-spin" />
              </div>

            ) : showSubFolders ? (
              /* Sub-folder grid */
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {directChildren.map((folder, i) => (
                  <FolderCard key={folder.id} folder={folder}
                    bookCount={getTotalBooks(folder.id)}
                    onClick={() => navigateTo(folder.id)}
                    index={i} />
                ))}
              </div>

            ) : sortedBooks.length === 0 ? (
              <div className="text-center py-24">
                <div className="w-14 h-14 bg-white/[0.04] rounded-2xl flex items-center justify-center mx-auto mb-4 border border-white/[0.07]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24"
                    fill="none" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="opacity-20">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
                  </svg>
                </div>
                <p className="text-white/25 text-sm">
                  {isSearching ? `No books match "${searchQuery}"` : 'No books in this section yet'}
                </p>
              </div>

            ) : (
              /* Grouped Books grid / list */
              <div className="flex flex-col gap-10">
                {groupedBooks.map((group) => (
                  <div key={group.key} className="flex flex-col gap-4">
                    {group.label && (
                      <div className="flex items-center gap-3">
                        <div className="h-px flex-1 bg-white/[0.05]" />
                        <h3 className="text-white/30 text-[10px] font-bold uppercase tracking-[0.2em] whitespace-nowrap">
                          {group.label}
                        </h3>
                        <div className="h-px flex-1 bg-white/[0.05]" />
                      </div>
                    )}
                    <div className={
                      viewMode === 'grid' 
                        ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-5" 
                        : "flex flex-col gap-2"
                    }>
                      {group.items.map((book, i) => (
                        viewMode === 'grid' ? (
                          <BookCard key={book.id} book={book}
                            folderName={book.folder_id && (selectedFolderId === null || groupBy !== 'folder') ? getFolderName(book.folder_id) : null}
                            index={i} />
                        ) : (
                          <CompactBookCard key={book.id} book={book}
                            folderName={book.folder_id && (selectedFolderId === null || groupBy !== 'folder') ? getFolderName(book.folder_id) : null}
                            index={i} />
                        )
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
