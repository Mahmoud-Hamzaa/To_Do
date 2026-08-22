import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { ApiResponse, Todo } from '../models/todo.model';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private http = inject(HttpClient);
  private baseUrl = 'https://huma-volve.com/api/todos';

  // 1. State for Todos List
  private todosSubject = new BehaviorSubject<Todo[]>([]);
  todos$ = this.todosSubject.asObservable();

  // 2. State for Currently Selected Todo for Editing
  private selectedTodoSubject = new BehaviorSubject<Todo | null>(null);
  selectedTodo$ = this.selectedTodoSubject.asObservable();

  // Load Todos from API and emit to observers
  loadTodos(): void {
    this.http.get<ApiResponse<Todo[]> | Todo[]>(this.baseUrl).subscribe({
      next: (res: any) => {
        const data = Array.isArray(res) ? res : res.data || [];
        this.todosSubject.next(data);
      }
    });
  }

  // Set selected todo for edit
  selectTodoForEdit(todo: Todo | null): void {
    this.selectedTodoSubject.next(todo);
  }

  // Add new todo
  createTodo(todo: Omit<Todo, 'id'>): Observable<any> {
    return this.http.post(this.baseUrl, todo).pipe(
      tap(() => this.loadTodos()) // Refresh list automatically
    );
  }

  // Update existing todo
  updateTodo(id: number | string, todo: Partial<Todo>): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}`, todo).pipe(
      tap(() => {
        this.selectTodoForEdit(null); // Clear selection
        this.loadTodos(); // Refresh list
      })
    );
  }

  // Toggle complete (PATCH)
  toggleComplete(id: number | string, is_completed: boolean): Observable<any> {
    return this.http.patch(`${this.baseUrl}/${id}`, { is_completed }).pipe(
      tap(() => this.loadTodos())
    );
  }

  // Delete todo
  deleteTodo(id: number | string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`).pipe(
      tap(() => this.loadTodos())
    );
  }
}
