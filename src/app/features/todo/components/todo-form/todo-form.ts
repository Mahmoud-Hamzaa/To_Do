import { Component, inject } from '@angular/core';
import { Todo } from '../../models/todo.model';
import { TodoService } from '../../services/todo.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo-form',
  imports: [CommonModule, FormsModule],
  templateUrl: './todo-form.html',
  styleUrl: './todo-form.css',
})
export class TodoForm {
 private todoService = inject(TodoService);

  editingTodo: Todo | null = null;
  title: string = '';
  description: string = '';
  due_at: string = '';
  dateError: string = '';

  ngOnInit(): void {
    this.todoService.selectedTodo$.subscribe(todo => {
      this.editingTodo = todo;
      if (todo) {
        this.title = todo.title;
        this.description = todo.description || '';
        this.due_at = todo.due_at ? todo.due_at.substring(0, 16) : '';
      } else {
        this.resetForm();
      }
    });
  }

  onSubmit(): void {
    if (!this.title.trim()) return;

    // Validation: التأكد أن تاريخ الاستحقاق صحيح وفي المستقبل
    if (this.due_at) {
      const selectedDate = new Date(this.due_at);
      const currentDate = new Date();
      if (selectedDate < currentDate) {
        this.dateError = 'Due date must be in the future (a valid true date)!';
        return;
      }
    }
    this.dateError = '';

    const payload: Partial<Todo> = {
      title: this.title,
      description: this.description,
      due_at: this.due_at ? new Date(this.due_at).toISOString() : new Date().toISOString()
    };

    if (this.editingTodo && this.editingTodo.id) {
      this.todoService.updateTodo(this.editingTodo.id, payload).subscribe();
    } else {
      this.todoService.createTodo({
        ...payload,
        is_completed: false,
        created_at: new Date().toISOString() // تسجيل تاريخ الإنشاء
      } as any).subscribe();
    }
  }

  onCancel(): void {
    this.todoService.selectTodoForEdit(null);
  }

  private resetForm(): void {
    this.title = '';
    this.description = '';
    this.due_at = '';
    this.dateError = '';
  }
}
