export interface Todo {
  id: string;
  content: string;
  status: 'todo' | 'in-progress' | 'done';
  createdAt: Date;
}

export interface Column {
  id: 'todo' | 'in-progress' | 'done';
  title: string;
  color: string;
  bgColor: string;
  borderColor: string;
}
