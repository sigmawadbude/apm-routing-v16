import { Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import * as TodosActions from './todos.actions';
import * as TodosSelectors from './todos.selectors';
import { Observable } from 'rxjs';
import { Todo } from '../models/todo.model';

/**
 * Facade service for the Todos feature.
 * 
 * @description
 * This facade provides a simplified API for components to interact with
 * the NgRx store. It encapsulates the complexity of actions and selectors,
 * offering a clean interface for:
 * - Accessing state via observables
 * - Dispatching actions
 * 
 * Benefits of the facade pattern:
 * - Components don't need to know about actions or selectors
 * - Easier to test components (mock the facade instead of the store)
 * - Centralized access point for feature state
 * - Simplified refactoring if state management changes
 * 
 * @example
 * // Inject in a component:
 * constructor(private todosFacade: TodosFacade) {}
 * 
 * // Access state:
 * this.todos$ = this.todosFacade.todos$;
 * 
 * // Dispatch actions:
 * this.todosFacade.loadTodos();
 */
@Injectable({ providedIn: 'root' })
export class TodosFacade {
  // ========================================================================
  // Public Observables (State Streams)
  // ========================================================================

  /**
   * Observable stream of all todos.
   * 
   * @description
   * Emits the complete list of todos whenever the state changes.
   * Components can subscribe to this to display the todo list.
   */
  todos$: Observable<Todo[]> = this.store.select(TodosSelectors.selectAllTodos);

  /**
   * Observable stream indicating if todos are being loaded.
   * 
   * @description
   * Emits true when the initial load is in progress, false otherwise.
   * Useful for showing loading spinners.
   */
  loadingList$: Observable<boolean> = this.store.select(TodosSelectors.selectLoadingList);

  /**
   * Observable stream indicating if a todo is being added.
   * 
   * @description
   * Emits true when a new todo is being created, false otherwise.
   * Useful for disabling the add button during creation.
   */
  loadingAdd$: Observable<boolean> = this.store.select(TodosSelectors.selectLoadingAdd);

  /**
   * Observable stream indicating if a todo is being updated.
   * 
   * @description
   * Emits true when a todo is being updated, false otherwise.
   * Useful for showing loading indicators on todo items.
   */
  loadingUpdate$: Observable<boolean> = this.store.select(TodosSelectors.selectLoadingUpdate);

  /**
   * Observable stream indicating if a todo is being deleted.
   * 
   * @description
   * Emits true when a todo is being deleted, false otherwise.
   * Useful for disabling delete buttons during deletion.
   */
  loadingDelete$: Observable<boolean> = this.store.select(TodosSelectors.selectLoadingDelete);

  /**
   * Observable stream indicating if any operation is in progress.
   * 
   * @description
   * Emits true if any CRUD operation is loading, false otherwise.
   * Useful for showing a global loading indicator.
   */
  anyLoading$: Observable<boolean> = this.store.select(TodosSelectors.selectAnyLoading);

  /**
   * Observable stream of error messages.
   * 
   * @description
   * Emits the error message from the last failed operation, or null.
   * Components can subscribe to this to display error messages.
   */
  error$: Observable<string | null> = this.store.select(TodosSelectors.selectTodosError);

  /**
   * Creates an instance of TodosFacade.
   * 
   * @param store - NgRx Store instance for dispatching actions and selecting state
   */
  constructor(private store: Store) {}

  // ========================================================================
  // Action Dispatchers
  // ========================================================================

  /**
   * Loads all todos from the API.
   * 
   * @description
   * Dispatches the loadTodos action to trigger fetching todos from the backend.
   * The result will be reflected in the todos$ observable.
   * 
   * @example
   * ngOnInit() {
   *   this.todosFacade.loadTodos();
   * }
   */
  loadTodos(): void {
    this.store.dispatch(TodosActions.loadTodos());
  }

  /**
   * Creates a new todo.
   * 
   * @description
   * Dispatches the addTodo action to create a new todo item.
   * The new todo will be added to the todos$ observable on success.
   * 
   * @param todo - Partial todo object containing at least the required fields
   * 
   * @example
   * this.todosFacade.create({ title: 'New Task', completed: false });
   */
  create(todo: Partial<Todo>): void {
    this.store.dispatch(TodosActions.addTodo({ todo }));
  }

  /**
   * Updates an existing todo.
   * 
   * @description
   * Dispatches the updateTodo action to modify a todo item.
   * The updated todo will be reflected in the todos$ observable on success.
   * 
   * @param id - The unique identifier of the todo to update
   * @param changes - Partial todo object containing only the fields to update
   * 
   * @example
   * // Toggle completion status:
   * this.todosFacade.update('123', { completed: true });
   * 
   * // Update title:
   * this.todosFacade.update('123', { title: 'Updated title' });
   */
  update(id: string, changes: Partial<Todo>): void {
    this.store.dispatch(TodosActions.updateTodo({ id, changes }));
  }

  /**
   * Deletes a todo.
   * 
   * @description
   * Dispatches the deleteTodo action to remove a todo item.
   * The todo will be removed from the todos$ observable on success.
   * 
   * @param id - The unique identifier of the todo to delete
   * 
   * @example
   * this.todosFacade.delete('123');
   */
  delete(id: string): void {
    this.store.dispatch(TodosActions.deleteTodo({ id }));
  }

  // ========================================================================
  // Selector Helpers
  // ========================================================================

  /**
   * Selects a single todo by its ID.
   * 
   * @description
   * Returns an observable that emits the todo with the specified ID,
   * or null if not found. Useful for detail views or edit forms.
   * 
   * @param id - The unique identifier of the todo to select
   * @returns Observable that emits the todo or null
   * 
   * @example
   * this.todo$ = this.todosFacade.selectById('123');
   * this.todo$.subscribe(todo => {
   *   if (todo) {
   *     console.log('Todo found:', todo);
   *   }
   * });
   */
  selectById(id: string): Observable<Todo | null> {
    return this.store.select(TodosSelectors.selectTodoById(id));
  }
}
