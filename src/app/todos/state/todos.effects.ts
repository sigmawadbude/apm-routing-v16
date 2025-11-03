import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, mergeMap, of, switchMap } from 'rxjs';
import * as TodosActions from './todos.actions';
import { TodosService } from '../services/todos.service';

/**
 * NgRx Effects for Todos feature.
 * 
 * @description
 * This class handles side effects for todo-related actions, primarily
 * HTTP requests to the backend API. Each effect listens for specific
 * actions, performs async operations, and dispatches success or failure
 * actions based on the result.
 * 
 * Effects use RxJS operators:
 * - switchMap: Cancels previous requests (used for load operations)
 * - mergeMap: Allows concurrent requests (used for add/update/delete)
 * - catchError: Handles errors and dispatches failure actions
 * 
 * @example
 * // Effects are automatically registered in the TodosModule:
 * EffectsModule.forFeature([TodosEffects])
 */
@Injectable()
export class TodosEffects {
  /**
   * Creates an instance of TodosEffects.
   * 
   * @param actions$ - Stream of all dispatched actions
   * @param service - TodosService for HTTP operations
   */
  constructor(private actions$: Actions, private service: TodosService) {}

  /**
   * Effect for loading all todos.
   * 
   * @description
   * Listens for loadTodos action, calls the API to fetch todos,
   * and dispatches either loadTodosSuccess or loadTodosFailure.
   * 
   * Uses switchMap to cancel any pending load requests when a new
   * load action is dispatched.
   * 
   * @returns Observable of success or failure actions
   */
  load$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TodosActions.loadTodos),
      switchMap(() =>
        this.service.list().pipe(
          map((todos) => TodosActions.loadTodosSuccess({ todos })),
          catchError((error) => of(TodosActions.loadTodosFailure({ error })))
        )
      )
    )
  );

  /**
   * Effect for adding a new todo.
   * 
   * @description
   * Listens for addTodo action, calls the API to create the todo,
   * and dispatches either addTodoSuccess or addTodoFailure.
   * 
   * Uses mergeMap to allow multiple concurrent add operations.
   * 
   * @returns Observable of success or failure actions
   */
  add$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TodosActions.addTodo),
      mergeMap(({ todo }) =>
        this.service.create(todo).pipe(
          map((created) => TodosActions.addTodoSuccess({ todo: created })),
          catchError((error) => of(TodosActions.addTodoFailure({ error })))
        )
      )
    )
  );

  /**
   * Effect for updating an existing todo.
   * 
   * @description
   * Listens for updateTodo action, calls the API to update the todo,
   * and dispatches either updateTodoSuccess or updateTodoFailure.
   * 
   * Uses mergeMap to allow multiple concurrent update operations.
   * 
   * @returns Observable of success or failure actions
   */
  update$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TodosActions.updateTodo),
      mergeMap(({ id, changes }) =>
        this.service.update(id, changes).pipe(
          map((todo) => TodosActions.updateTodoSuccess({ todo })),
          catchError((error) => of(TodosActions.updateTodoFailure({ error })))
        )
      )
    )
  );

  /**
   * Effect for deleting a todo.
   * 
   * @description
   * Listens for deleteTodo action, calls the API to delete the todo,
   * and dispatches either deleteTodoSuccess or deleteTodoFailure.
   * 
   * Uses mergeMap to allow multiple concurrent delete operations.
   * 
   * @returns Observable of success or failure actions
   */
  delete$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TodosActions.deleteTodo),
      mergeMap(({ id }) =>
        this.service.delete(id).pipe(
          map(() => TodosActions.deleteTodoSuccess({ id })),
          catchError((error) => of(TodosActions.deleteTodoFailure({ error })))
        )
      )
    )
  );
}
