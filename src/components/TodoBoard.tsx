import { useState } from 'react';
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
} from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import { CheckCircle2, ListTodo, Sparkles } from 'lucide-react';
import { Todo, Column as ColumnType } from '../types';
import { Column } from './Column';
import { TodoCard } from './TodoCard';
import { AddTodoModal } from './AddTodoModal';

const columns: ColumnType[] = [
  {
    id: 'todo',
    title: 'รอดำเนินการ',
    color: 'bg-amber-400',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-300',
  },
  {
    id: 'in-progress',
    title: 'กำลังทำ',
    color: 'bg-blue-400',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-300',
  },
  {
    id: 'done',
    title: 'เสร็จแล้ว',
    color: 'bg-emerald-400',
    bgColor: 'bg-emerald-50',
    borderColor: 'border-emerald-300',
  },
];

const initialTodos: Todo[] = [
  { id: '1', content: 'ออกแบบ UI สำหรับหน้าแรก', status: 'todo', createdAt: new Date() },
  { id: '2', content: 'เขียน API สำหรับ login', status: 'todo', createdAt: new Date() },
  { id: '3', content: 'ทดสอบระบบ payment', status: 'in-progress', createdAt: new Date() },
  { id: '4', content: 'แก้ไขบัคหน้า dashboard', status: 'in-progress', createdAt: new Date() },
  { id: '5', content: 'Deploy เวอร์ชัน 1.0', status: 'done', createdAt: new Date() },
];

export function TodoBoard() {
  const [todos, setTodos] = useState<Todo[]>(initialTodos);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalStatus, setModalStatus] = useState<Todo['status']>('todo');

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const activeTodo = activeId ? todos.find((t) => t.id === activeId) : null;

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    const activeTodo = todos.find((t) => t.id === activeId);
    if (!activeTodo) return;

    // Check if we're over a column
    const overColumn = columns.find((c) => c.id === overId);
    if (overColumn && activeTodo.status !== overColumn.id) {
      setTodos((prev) =>
        prev.map((t) =>
          t.id === activeId ? { ...t, status: overColumn.id } : t
        )
      );
      return;
    }

    // Check if we're over another todo
    const overTodo = todos.find((t) => t.id === overId);
    if (overTodo && activeTodo.status !== overTodo.status) {
      setTodos((prev) =>
        prev.map((t) =>
          t.id === activeId ? { ...t, status: overTodo.status } : t
        )
      );
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);

    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    if (activeId === overId) return;

    const activeTodo = todos.find((t) => t.id === activeId);
    const overTodo = todos.find((t) => t.id === overId);

    if (!activeTodo) return;

    // If dropped over a todo in the same column, reorder
    if (overTodo && activeTodo.status === overTodo.status) {
      const columnTodos = todos.filter((t) => t.status === activeTodo.status);
      const activeIndex = columnTodos.findIndex((t) => t.id === activeId);
      const overIndex = columnTodos.findIndex((t) => t.id === overId);

      const newColumnTodos = arrayMove(columnTodos, activeIndex, overIndex);
      
      setTodos((prev) => {
        const otherTodos = prev.filter((t) => t.status !== activeTodo.status);
        return [...otherTodos, ...newColumnTodos];
      });
    }
  };

  const handleDelete = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const handleAddTodo = (status: Todo['status']) => {
    setModalStatus(status);
    setIsModalOpen(true);
  };

  const handleCreateTodo = (content: string, status: Todo['status']) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      content,
      status,
      createdAt: new Date(),
    };
    setTodos((prev) => [...prev, newTodo]);
  };

  const todoCount = todos.filter((t) => t.status === 'todo').length;
  const inProgressCount = todos.filter((t) => t.status === 'in-progress').length;
  const doneCount = todos.filter((t) => t.status === 'done').length;

  return (
    <div className="min-h-screen p-4 md:p-8">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-white/20 backdrop-blur-sm rounded-xl">
            <ListTodo className="text-white" size={28} />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            Todo Board
          </h1>
          <Sparkles className="text-yellow-300" size={24} />
        </div>
        <p className="text-white/80 text-sm md:text-base">
          ลากและวางรายการเพื่อจัดการงานของคุณ
        </p>

        {/* Stats */}
        <div className="flex gap-4 mt-6">
          <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2">
            <div className="w-2 h-2 rounded-full bg-amber-400" />
            <span className="text-white text-sm">{todoCount} รอทำ</span>
          </div>
          <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2">
            <div className="w-2 h-2 rounded-full bg-blue-400" />
            <span className="text-white text-sm">{inProgressCount} กำลังทำ</span>
          </div>
          <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2">
            <CheckCircle2 className="text-emerald-400" size={16} />
            <span className="text-white text-sm">{doneCount} เสร็จแล้ว</span>
          </div>
        </div>
      </div>

      {/* Board */}
      <div className="max-w-6xl mx-auto">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {columns.map((column) => (
              <Column
                key={column.id}
                column={column}
                todos={todos.filter((t) => t.status === column.id)}
                onDelete={handleDelete}
                onAddTodo={handleAddTodo}
              />
            ))}
          </div>

          <DragOverlay>
            {activeTodo ? (
              <div className="rotate-3 scale-105">
                <TodoCard todo={activeTodo} onDelete={() => {}} />
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      </div>

      {/* Add Todo Modal */}
      <AddTodoModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleCreateTodo}
        defaultStatus={modalStatus}
      />
    </div>
  );
}
