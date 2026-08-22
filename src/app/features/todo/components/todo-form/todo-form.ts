import { Component, OnInit, inject } from '@angular/core';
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
export class TodoForm implements OnInit {
  private todoService = inject(TodoService);

  editingTodo: Todo | null = null;
  title: string = '';
  description: string = '';
  start_at: string = ''; // 1. أضفنا متغير الـ Start Date
  due_at: string = '';
  dateError: string = '';

  ngOnInit(): void {
    this.todoService.selectedTodo$.subscribe(todo => {
      this.editingTodo = todo;
      if (todo) {
        this.title = todo.title;
        this.description = todo.description || '';
        this.start_at = todo.created_at ? todo.created_at.substring(0, 16) : '';
        this.due_at = todo.due_at ? todo.due_at.substring(0, 16) : '';
      } else {
        this.resetForm();
      }
    });
  }

  onSubmit(): void {
    if (!this.title.trim()) return;

    const now = new Date();
    const startDate = this.start_at ? new Date(this.start_at) : now;
    const dueDate = this.due_at ? new Date(this.due_at) : null;

    // 2. Validation: الـ Start Date ميكونش في الماضي
    if (this.start_at && startDate < new Date(now.getTime() - 60000)) {
      this.dateError = 'Start date cannot be in the past!';
      return;
    }

    // 3. Validation: الـ Due Date يجي بعد الـ Start Date
    if (dueDate && dueDate <= startDate) {
      this.dateError = 'Due date must be after the start date!';
      return;
    }

    this.dateError = '';

    const payload: Partial<Todo> = {
      title: this.title,
      description: this.description,
      created_at: startDate.toISOString(),
      due_at: dueDate ? dueDate.toISOString() : new Date().toISOString()
    };

    if (this.editingTodo && this.editingTodo.id) {
      this.todoService.updateTodo(this.editingTodo.id, payload).subscribe();
    } else {
      this.todoService.createTodo({
        ...payload,
        is_completed: false
      } as any).subscribe();
    }
  }

  onCancel(): void {
    this.todoService.selectTodoForEdit(null);
  }

  private resetForm(): void {
    this.title = '';
    this.description = '';
    this.start_at = '';
    this.due_at = '';
    this.dateError = '';
  }
}