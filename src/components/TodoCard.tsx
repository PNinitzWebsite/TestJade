import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Trash2 } from 'lucide-react';
import { Todo } from '../types';

interface TodoCardProps {
  todo: Todo;
  onDelete: (id: string) => void;
}

export function TodoCard({ todo, onDelete }: TodoCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: todo.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`
        group relative bg-white rounded-xl p-4 shadow-sm
        border-2 border-transparent hover:border-indigo-200
        transition-all duration-200 ease-in-out
        ${isDragging ? 'opacity-50 shadow-lg scale-105 rotate-2' : 'opacity-100'}
      `}
    >
      <div className="flex items-start gap-3">
        <button
          {...attributes}
          {...listeners}
          className="mt-1 p-1 rounded hover:bg-gray-100 cursor-grab active:cursor-grabbing text-gray-400 hover:text-gray-600 transition-colors"
        >
          <GripVertical size={16} />
        </button>
        
        <p className="flex-1 text-gray-700 text-sm leading-relaxed break-words">
          {todo.content}
        </p>
        
        <button
          onClick={() => onDelete(todo.id)}
          className="p-1.5 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-red-50 text-gray-400 hover:text-red-500 transition-all duration-200"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}
