import { Component, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Todo } from '../../models/todo.model';
import { TodoService } from '../../services/todo.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-todo-list',
  imports: [CommonModule],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.css',
})
export class TodoList {
 private todoService = inject(TodoService);
  todos$: Observable<Todo[]> = this.todoService.todos$;

  ngOnInit(): void {
    this.todoService.loadTodos();
  }

  toggleExpand(todo: Todo): void {
    todo.isExpanded = !todo.isExpanded;
  }

  onEdit(todo: Todo, event: Event): void {
    event.stopPropagation(); // منع حدوث الـ Collapse لما ندوس على زر التعديل
    this.todoService.selectTodoForEdit(todo);
  }

  onDelete(id: number | string | undefined, event: Event): void {
    event.stopPropagation();
    if (id !== undefined) {
      this.todoService.deleteTodo(id).subscribe();
    }
  }

  onToggle(todo: Todo, event: Event): void {
    event.stopPropagation();
    if (todo.id !== undefined) {
      this.todoService.toggleComplete(todo.id, !todo.is_completed).subscribe();
    }
  }
}
