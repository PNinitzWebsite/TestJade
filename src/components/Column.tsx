import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { Plus } from 'lucide-react';
import { Todo, Column as ColumnType } from '../types';
import { TodoCard } from './TodoCard';

interface ColumnProps {
  column: ColumnType;
  todos: Todo[];
  onDelete: (id: string) => void;
  onAddTodo: (status: Todo['status']) => void;
}

export function Column({ column, todos, onDelete, onAddTodo }: ColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
  });

  return (
    <div
      className={`
        flex flex-col bg-gray-50/80 backdrop-blur-sm rounded-2xl p-4 min-h-[500px]
        border-2 transition-all duration-300
        ${isOver ? `${column.borderColor} bg-opacity-90 shadow-lg` : 'border-transparent'}
      `}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-3 h-3 rounded-full ${column.color}`} />
          <h2 className="font-semibold text-gray-800">{column.title}</h2>
          <span className="px-2 py-0.5 rounded-full bg-gray-200 text-gray-600 text-xs font-medium">
            {todos.length}
          </span>
        </div>
        <button
          onClick={() => onAddTodo(column.id)}
          className={`
            p-1.5 rounded-lg hover:${column.bgColor} text-gray-400 
            hover:text-gray-600 transition-all duration-200
          `}
        >
          <Plus size={18} />
        </button>
      </div>

      {/* Todo List */}
      <div
        ref={setNodeRef}
        className="flex-1 space-y-3 overflow-y-auto"
      >
        <SortableContext items={todos.map(t => t.id)} strategy={verticalListSortingStrategy}>
          {todos.map((todo) => (
            <TodoCard
              key={todo.id}
              todo={todo}
              onDelete={onDelete}
            />
          ))}
        </SortableContext>
        
        {todos.length === 0 && (
          <div className="flex items-center justify-center h-32 border-2 border-dashed border-gray-200 rounded-xl">
            <p className="text-gray-400 text-sm">ลากรายการมาวางที่นี่</p>
          </div>
        )}
      </div>
    </div>
  );
}
