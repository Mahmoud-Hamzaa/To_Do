export interface Todo {
  id?: number | string;
  title: string;
  description: string;
  is_completed: boolean;
  due_at: string;
  created_at?: string;
  isExpanded?: boolean; // خاصية للـ Collapse/Expand
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
}