import { Component, inject, OnInit, signal } from '@angular/core';
import { TodosService } from '../services/todos.service';
import { Todo } from '../model/todo.type';
import { catchError } from 'rxjs';
@Component({
  selector: 'app-todos',
  imports: [],
  templateUrl: './todos.html',
  styleUrl: './todos.scss',
})
export class Todos implements OnInit {
  toService = inject(TodosService);
  todoItems = signal<Array<Todo>>([]);
  ngOnInit(): void {
    this.toService
      .getTodosFromApi()
      .pipe(
        catchError((error: any) => {
          console.error('Error fetching todos:', error);
          return [];
        }),
      )
      .subscribe((todos) => {
        this.todoItems.set(todos as Array<Todo>);
      });
  }
}
