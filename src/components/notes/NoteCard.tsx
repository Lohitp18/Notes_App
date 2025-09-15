import React, { useState } from 'react';
import { Note } from '../../types';
import { Pin, Archive, Trash2, Edit3, Calendar, Tag, Palette } from 'lucide-react';

interface NoteCardProps {
  note: Note;
  onUpdate: (id: string, updates: Partial<Note>) => void;
  onDelete: (id: string) => void;
  onClick: () => void;
}

const colorOptions = [
  '#ffffff', '#fef3c7', '#fecaca', '#fed7d7', '#e0e7ff', '#d1fae5', '#f3e8ff', '#fce7f3'
];

export const NoteCard: React.FC<NoteCardProps> = ({ note, onUpdate, onDelete, onClick }) => {
  const [showColorPicker, setShowColorPicker] = useState(false);

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(date));
  };

  const handleColorChange = (color: string) => {
    onUpdate(note._id!, { color });
    setShowColorPicker(false);
  };

  const handlePin = (e: React.MouseEvent) => {
    e.stopPropagation();
    onUpdate(note._id!, { isPinned: !note.isPinned });
  };

  const handleArchive = (e: React.MouseEvent) => {
    e.stopPropagation();
    onUpdate(note._id!, { isArchived: !note.isArchived });
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this note?')) {
      onDelete(note._id!);
    }
  };

  const handleColorPicker = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowColorPicker(!showColorPicker);
  };

  return (
    <div
      onClick={onClick}
      className="group relative bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:scale-[1.02] border border-gray-100"
      style={{ backgroundColor: note.color }}
    >
      {note.isPinned && (
        <div className="absolute -top-2 -right-2 bg-gradient-to-r from-amber-400 to-orange-400 rounded-full p-2 shadow-lg">
          <Pin className="h-4 w-4 text-white" />
        </div>
      )}

      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-lg font-semibold text-gray-900 line-clamp-2 flex-1 mr-2">
            {note.title}
          </h3>
          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={handlePin}
              className={`p-1.5 rounded-lg transition-colors ${
                note.isPinned 
                  ? 'text-amber-600 bg-amber-100' 
                  : 'text-gray-400 hover:text-amber-600 hover:bg-amber-50'
              }`}
            >
              <Pin className="h-4 w-4" />
            </button>
            <div className="relative">
              <button
                onClick={handleColorPicker}
                className="p-1.5 rounded-lg text-gray-400 hover:text-purple-600 hover:bg-purple-50 transition-colors"
              >
                <Palette className="h-4 w-4" />
              </button>
              {showColorPicker && (
                <div className="absolute top-full right-0 mt-2 bg-white rounded-xl shadow-lg border p-3 z-10">
                  <div className="grid grid-cols-4 gap-2">
                    {colorOptions.map((color) => (
                      <button
                        key={color}
                        onClick={() => handleColorChange(color)}
                        className="w-6 h-6 rounded-full border-2 border-gray-200 hover:scale-110 transition-transform"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="text-gray-600 text-sm mb-4 line-clamp-4">
          {note.content || 'No content'}
        </div>

        <div className="flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center gap-3">
            {note.category && (
              <div className="flex items-center gap-1">
                <Tag className="h-3 w-3" />
                <span className="bg-gray-100 px-2 py-1 rounded-full text-xs">
                  {note.category}
                </span>
              </div>
            )}
            {note.tags.length > 0 && (
              <div className="flex gap-1">
                {note.tags.slice(0, 2).map((tag, index) => (
                  <span key={index} className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs">
                    #{tag}
                  </span>
                ))}
                {note.tags.length > 2 && (
                  <span className="text-gray-400">+{note.tags.length - 2}</span>
                )}
              </div>
            )}
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            <span>{formatDate(note.updatedAt)}</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-4 right-4 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={handleArchive}
          className="p-1.5 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
        >
          <Archive className="h-4 w-4" />
        </button>
        <button
          onClick={handleDelete}
          className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};