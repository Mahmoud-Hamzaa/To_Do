import { Component } from '@angular/core';
import { TodoForm } from "../components/todo-form/todo-form";
import { TodoList } from "../components/todo-list/todo-list";

@Component({
  selector: 'app-todo-parent',
  imports: [TodoForm, TodoList],
  templateUrl: './todo-parent.html',
  styleUrl: './todo-parent.css',
})
export class TodoParent {

}
