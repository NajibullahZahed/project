'use client';

import { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  MoreVertical, 
  BookOpen, 
  FileText, 
  Type, 
  CheckSquare, 
  Palette, 
  Baseline, 
  Undo, 
  Redo, 
  Pencil,
  Highlighter,
  Eraser,
  MousePointer2,
  Mic
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Note } from '@/lib/store';
import VoiceRecorder from './VoiceRecorder';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';

type NoteEditorProps = {
  note?: Note;
  onSave: (note: Partial<Note>) => void;
  onClose: () => void;
};

export default function NoteEditor({ note, onSave, onClose }: NoteEditorProps) {
  const [title, setTitle] = useState(note?.title || '');
  const [content, setContent] = useState(note?.content || '');
  const [isReadingMode, setIsReadingMode] = useState(false);
  const [showHandwritingTools, setShowHandwritingTools] = useState(false);

  // Auto-save logic
  useEffect(() => {
    const timer = setTimeout(() => {
      if (title || content) {
        onSave({ title, content });
      }
    }, 1000);
    return () => clearTimeout(timer);
  }, [title, content, onSave]);

  const handleTranscribed = (text: string) => {
    setContent(prev => prev + ' ' + text);
  };

  return (
    <div className="fixed inset-0 z-50 bg-background flex flex-col animate-in slide-in-from-right duration-300">
      {/* Top Header */}
      <header className="flex items-center justify-between p-4 border-b bg-background/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </div>
        
        <div className="flex items-center space-x-1">
          <Button 
            variant="ghost" 
            size="icon" 
            className={`rounded-full ${isReadingMode ? 'text-primary bg-primary/10' : ''}`}
            onClick={() => setIsReadingMode(!isReadingMode)}
          >
            <BookOpen className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="rounded-full">
            <FileText className="w-5 h-5" />
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full">
                <MoreVertical className="w-5 h-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="rounded-2xl">
              <DropdownMenuItem className="rounded-xl">Add to favorites</DropdownMenuItem>
              <DropdownMenuItem className="rounded-xl">Save as PDF</DropdownMenuItem>
              <DropdownMenuItem className="rounded-xl text-destructive">Delete</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      {/* Editor Content */}
      <main className="flex-1 overflow-y-auto p-6 space-y-4 no-scrollbar">
        <Input 
          placeholder="Title" 
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border-none text-2xl font-headline focus-visible:ring-0 p-0 h-auto placeholder:text-muted-foreground/40"
          readOnly={isReadingMode}
        />
        <div className="h-[1px] bg-border/50" />
        <Textarea 
          placeholder="Start writing..." 
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="border-none text-lg resize-none focus-visible:ring-0 p-0 h-[calc(100%-80px)] placeholder:text-muted-foreground/30 leading-relaxed font-body"
          readOnly={isReadingMode}
        />
      </main>

      {/* Handwriting Popup Tools */}
      {showHandwritingTools && (
        <div className="absolute bottom-20 left-4 right-4 bg-card samsung-shadow border p-3 rounded-[2rem] flex justify-between animate-in slide-in-from-bottom-4 duration-300">
          {[
            { icon: Pencil, label: 'Pen' },
            { icon: Highlighter, label: 'Highlighter' },
            { icon: Eraser, label: 'Eraser' },
            { icon: MousePointer2, label: 'Select' },
            { icon: Undo, label: 'Undo' },
            { icon: Redo, label: 'Redo' },
          ].map((tool, idx) => (
            <Button key={idx} variant="ghost" size="icon" className="rounded-full h-12 w-12 hover:bg-primary/10">
              <tool.icon className="w-5 h-5" />
            </Button>
          ))}
        </div>
      )}

      {/* Bottom Toolbar */}
      {!isReadingMode && (
        <footer className="p-2 border-t bg-card/80 backdrop-blur-md flex items-center justify-around">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setShowHandwritingTools(!showHandwritingTools)}
            className={`rounded-full h-12 w-12 ${showHandwritingTools ? 'bg-primary/10 text-primary' : ''}`}
          >
            <Pencil className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="rounded-full h-12 w-12">
            <CheckSquare className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="rounded-full h-12 w-12">
            <Type className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="rounded-full h-12 w-12">
            <Palette className="w-5 h-5" />
          </Button>
          
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full h-12 w-12 bg-primary/5 hover:bg-primary/10">
                <Mic className="w-5 h-5 text-primary" />
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md rounded-[2.5rem] p-0 overflow-hidden border-none glass">
              <VoiceRecorder onTranscribed={handleTranscribed} />
            </DialogContent>
          </Dialog>

          <Button variant="ghost" size="icon" className="rounded-full h-12 w-12">
            <Undo className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="rounded-full h-12 w-12">
            <Redo className="w-5 h-5" />
          </Button>
        </footer>
      )}
    </div>
  );
}