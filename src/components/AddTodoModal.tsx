import { useState, FormEvent } from 'react';
import { X, Plus } from 'lucide-react';
import { Todo } from '../types';

interface AddTodoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (content: string, status: Todo['status']) => void;
  defaultStatus: Todo['status'];
}

export function AddTodoModal({ isOpen, onClose, onAdd, defaultStatus }: AddTodoModalProps) {
  const [content, setContent] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (content.trim()) {
      onAdd(content.trim(), defaultStatus);
      setContent('');
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800">เพิ่มรายการใหม่</h3>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-4">
          <textarea
            autoFocus
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="พิมพ์รายการที่ต้องทำ..."
            className="w-full p-3 rounded-xl border-2 border-gray-200 focus:border-indigo-400 focus:ring-0 outline-none resize-none h-32 text-gray-700 placeholder-gray-400 transition-colors"
          />
          
          <div className="flex justify-end gap-3 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-gray-600 hover:bg-gray-100 font-medium transition-colors"
            >
              ยกเลิก
            </button>
            <button
              type="submit"
              disabled={!content.trim()}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-medium hover:from-indigo-600 hover:to-purple-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2"
            >
              <Plus size={18} />
              เพิ่ม
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
