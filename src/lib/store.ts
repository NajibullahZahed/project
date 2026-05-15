'use client';

import { useState, useEffect } from 'react';

export type Note = {
  id: string;
  title: string;
  content: string;
  date: string;
  folderId?: string;
  isFavorite?: boolean;
  isInTrash?: boolean;
};

export type Folder = {
  id: string;
  name: string;
  icon: string;
  isPinned?: boolean;
};

const STORAGE_KEY = 'zennotes_data';

export function useZenStore() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [folders, setFolders] = useState<Folder[]>([
    { id: 'all', name: 'All Notes', icon: 'FileText' },
    { id: 'personal', name: 'Personal', icon: 'User' },
    { id: 'work', name: 'Work', icon: 'Briefcase' }
  ]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setNotes(parsed.notes || []);
        if (parsed.folders) setFolders(parsed.folders);
      } catch (e) {
        console.error('Failed to parse notes', e);
      }
    }
    setIsLoading(false);
  }, []);

  const saveToDisk = (newNotes: Note[], newFolders: Folder[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ notes: newNotes, folders: newFolders }));
  };

  const addNote = (note: Omit<Note, 'id' | 'date'>) => {
    const newNote = {
      ...note,
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toLocaleString(),
    };
    const updated = [newNote, ...notes];
    setNotes(updated);
    saveToDisk(updated, folders);
    return newNote;
  };

  const updateNote = (id: string, updates: Partial<Note>) => {
    const updated = notes.map(n => n.id === id ? { ...n, ...updates } : n);
    setNotes(updated);
    saveToDisk(updated, folders);
  };

  const deleteNote = (id: string) => {
    const updated = notes.map(n => n.id === id ? { ...n, isInTrash: true } : n);
    setNotes(updated);
    saveToDisk(updated, folders);
  };

  const permanentlyDelete = (id: string) => {
    const updated = notes.filter(n => n.id !== id);
    setNotes(updated);
    saveToDisk(updated, folders);
  };

  const addFolder = (name: string) => {
    const newFolder = { id: Math.random().toString(36).substr(2, 9), name, icon: 'Folder' };
    const updated = [...folders, newFolder];
    setFolders(updated);
    saveToDisk(notes, updated);
  };

  return {
    notes,
    folders,
    isLoading,
    addNote,
    updateNote,
    deleteNote,
    permanentlyDelete,
    addFolder
  };
}