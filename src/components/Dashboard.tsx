'use client';

import { useState } from 'react';
import { 
  Menu, 
  Search, 
  Grid2X2, 
  Grid3X3, 
  LayoutGrid, 
  List, 
  AlignJustify, 
  MoreVertical, 
  FileEdit,
  Star,
  Trash2,
  FolderOpen,
  Settings,
  Plus,
  StickyNote
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { useZenStore, Note } from '@/lib/store';
import NoteEditor from './NoteEditor';

type ViewMode = 'grid-small' | 'grid-medium' | 'grid-large' | 'list' | 'simple-list';

export default function Dashboard() {
  const { notes, folders, isLoading, addNote, updateNote, deleteNote } = useZenStore();
  const [viewMode, setViewMode] = useState<ViewMode>('grid-medium');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  const filteredNotes = notes
    .filter(n => !n.isInTrash)
    .filter(n => 
      n.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      n.content.toLowerCase().includes(searchQuery.toLowerCase())
    );

  const getGridCols = () => {
    switch(viewMode) {
      case 'grid-small': return 'grid-cols-3 md:grid-cols-4 lg:grid-cols-6';
      case 'grid-medium': return 'grid-cols-3 md:grid-cols-3 lg:grid-cols-4';
      case 'grid-large': return 'grid-cols-2 md:grid-cols-2 lg:grid-cols-3';
      case 'list': 
      case 'simple-list': return 'grid-cols-1';
      default: return 'grid-cols-3';
    }
  };

  if (isLoading) return null;

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col max-w-4xl mx-auto shadow-2xl relative overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-background to-background">
      {/* Header Bar */}
      <header className="p-4 flex items-center space-x-3 bg-background/50 backdrop-blur-md sticky top-0 z-20">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full hover:bg-primary/10">
              <Menu className="w-6 h-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[300px] p-0 border-r rounded-r-[2rem]">
            <div className="p-6 space-y-6">
              <SheetHeader className="mb-6">
                <SheetTitle className="text-3xl font-headline text-primary">ZenNotes</SheetTitle>
                <p className="text-xs text-muted-foreground uppercase tracking-widest">Premium Edition</p>
              </SheetHeader>
              <nav className="space-y-2">
                <Button variant="ghost" className="w-full justify-start rounded-2xl h-14 space-x-4 bg-primary/10 text-primary">
                  <StickyNote className="w-5 h-5" />
                  <span className="flex-1 text-left font-medium">All Notes</span>
                  <span className="bg-primary/20 px-2 py-0.5 rounded-full text-xs">{notes.length}</span>
                </Button>
                <Button variant="ghost" className="w-full justify-start rounded-2xl h-14 space-x-4">
                  <Star className="w-5 h-5" />
                  <span className="flex-1 text-left">Favorites</span>
                </Button>
                <Button variant="ghost" className="w-full justify-start rounded-2xl h-14 space-x-4">
                  <FolderOpen className="w-5 h-5" />
                  <span className="flex-1 text-left">Folders</span>
                </Button>
                <DropdownMenuSeparator className="my-4" />
                <Button variant="ghost" className="w-full justify-start rounded-2xl h-14 space-x-4 text-muted-foreground">
                  <Trash2 className="w-5 h-5" />
                  <span className="flex-1 text-left">Recycle Bin</span>
                </Button>
                <Button variant="ghost" className="w-full justify-start rounded-2xl h-14 space-x-4 text-muted-foreground">
                  <Settings className="w-5 h-5" />
                  <span className="flex-1 text-left">Settings</span>
                </Button>
              </nav>
              <div className="absolute bottom-8 left-6 right-6">
                <div className="bg-primary/5 rounded-[2rem] p-6 text-center">
                  <p className="text-sm font-headline text-primary">ZenNotes Premium</p>
                  <p className="text-[10px] text-muted-foreground mt-1">Version 2.5.0</p>
                  <p className="text-[10px] text-muted-foreground mt-4">Made by Teacher Najibullah Zahed</p>
                </div>
              </div>
            </div>
          </SheetContent>
        </Sheet>
        
        <div className="flex-1 relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <Input 
            placeholder="Search notes" 
            className="w-full pl-10 pr-4 bg-secondary/50 border-none rounded-full h-12 focus-visible:ring-1 focus-visible:ring-primary/20"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full hover:bg-primary/10">
              <MoreVertical className="w-6 h-6" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 p-2 rounded-[1.5rem] samsung-shadow">
            <DropdownMenuItem onClick={() => setViewMode('grid-small')} className="rounded-xl flex items-center p-3">
              <Grid3X3 className="w-4 h-4 mr-3" /> Grid Small
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setViewMode('grid-medium')} className="rounded-xl flex items-center p-3">
              <LayoutGrid className="w-4 h-4 mr-3" /> Grid Medium
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setViewMode('grid-large')} className="rounded-xl flex items-center p-3">
              <Grid2X2 className="w-4 h-4 mr-3" /> Grid Large
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setViewMode('list')} className="rounded-xl flex items-center p-3">
              <AlignJustify className="w-4 h-4 mr-3" /> List View
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setViewMode('simple-list')} className="rounded-xl flex items-center p-3">
              <List className="w-4 h-4 mr-3" /> Simple List
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </header>

      {/* Grid Container */}
      <main className="flex-1 p-4 overflow-y-auto no-scrollbar">
        {filteredNotes.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center opacity-40 space-y-4 animate-in fade-in duration-500">
            <div className="p-10 bg-secondary rounded-[3rem]">
              <StickyNote className="w-24 h-24 text-primary" strokeWidth={1} />
            </div>
            <p className="text-xl font-headline">No notes found</p>
            <p className="text-sm">Start your productivity journey</p>
          </div>
        ) : (
          <div className={`grid ${getGridCols()} gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500`}>
            {filteredNotes.map((note) => (
              <div 
                key={note.id}
                onClick={() => setEditingNote(note)}
                className={`group relative bg-card hover:bg-secondary/50 cursor-pointer transition-all duration-300 samsung-shadow rounded-[2rem] flex flex-col border border-border/40 p-5 ${
                  viewMode === 'list' || viewMode === 'simple-list' ? 'flex-row items-center' : ''
                }`}
              >
                <div className={`p-3 bg-primary/5 rounded-2xl mb-3 group-hover:bg-primary/10 transition-colors w-fit ${
                   viewMode === 'list' || viewMode === 'simple-list' ? 'mb-0 mr-4' : ''
                }`}>
                  <FileEdit className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 overflow-hidden">
                  <h3 className={`font-headline text-lg line-clamp-1 mb-1 transition-colors group-hover:text-primary ${
                    viewMode === 'grid-small' ? 'text-sm' : ''
                  }`}>
                    {note.title || 'Untitled'}
                  </h3>
                  {viewMode !== 'grid-small' && viewMode !== 'simple-list' && (
                    <p className="text-muted-foreground text-sm line-clamp-3 mb-3 leading-relaxed">
                      {note.content || 'Empty note...'}
                    </p>
                  )}
                  {viewMode !== 'simple-list' && (
                    <p className="text-[10px] text-muted-foreground/60 font-medium">
                      {note.date}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* FAB */}
      <Button 
        size="icon" 
        className="fixed bottom-10 right-10 h-16 w-16 rounded-[1.8rem] samsung-shadow bg-primary hover:bg-primary/90 hover:scale-105 active:scale-95 transition-all z-30 group"
        onClick={() => setIsCreating(true)}
      >
        <Plus className="w-8 h-8 group-hover:rotate-90 transition-transform duration-300" />
      </Button>

      {/* Editor Overlays */}
      {(editingNote || isCreating) && (
        <NoteEditor 
          note={editingNote || undefined} 
          onSave={(updates) => {
            if (editingNote) {
              updateNote(editingNote.id, updates);
            } else if (isCreating) {
              const newNote = addNote({ ...updates, title: updates.title || '', content: updates.content || '' });
              setEditingNote(newNote);
              setIsCreating(false);
            }
          }}
          onClose={() => {
            setEditingNote(null);
            setIsCreating(false);
          }}
        />
      )}
    </div>
  );
}