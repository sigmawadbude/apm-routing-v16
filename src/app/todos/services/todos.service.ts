import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Todo } from '../models/todo.model';

/**
 * Service for managing Todo items via HTTP API.
 * 
 * @description
 * This service provides CRUD (Create, Read, Update, Delete) operations
 * for todo items by communicating with a REST API backend.
 * 
 * All methods return RxJS Observables for reactive data handling.
 * The service is provided at the root level, making it a singleton
 * throughout the application.
 * 
 * @example
 * // Inject the service in a component:
 * constructor(private todosService: TodosService) {}
 * 
 * // Use the service methods:
 * this.todosService.list().subscribe(todos => console.log(todos));
 */
@Injectable({ providedIn: 'root' })
export class TodosService {
  /**
   * Base URL for the todos API endpoint.
   * In a production app, this should be replaced with environment.apiUrl
   */
  private base = '/api/todos';

  /**
   * Creates an instance of TodosService.
   * 
   * @param http - Angular HttpClient for making HTTP requests
   */
  constructor(private http: HttpClient) {}

  /**
   * Retrieves all todo items from the API.
   * 
   * @returns Observable that emits an array of all todo items
   * 
   * @example
   * this.todosService.list().subscribe({
   *   next: (todos) => console.log('Todos:', todos),
   *   error: (err) => console.error('Error loading todos:', err)
   * });
   */
  list(): Observable<Todo[]> {
    return this.http.get<Todo[]>(this.base);
  }

  /**
   * Retrieves a single todo item by its ID.
   * 
   * @param id - The unique identifier of the todo item
   * @returns Observable that emits the requested todo item
   * 
   * @example
   * this.todosService.get('123').subscribe({
   *   next: (todo) => console.log('Todo:', todo),
   *   error: (err) => console.error('Todo not found:', err)
   * });
   */
  get(id: string): Observable<Todo> {
    return this.http.get<Todo>(`${this.base}/${id}`);
  }

  /**
   * Creates a new todo item.
   * 
   * @param todo - Partial todo object containing at least the required fields
   * @returns Observable that emits the newly created todo item with server-generated ID
   * 
   * @example
   * const newTodo = { title: 'New Task', completed: false };
   * this.todosService.create(newTodo).subscribe({
   *   next: (todo) => console.log('Created todo:', todo),
   *   error: (err) => console.error('Error creating todo:', err)
   * });
   */
  create(todo: Partial<Todo>) {
    return this.http.post<Todo>(this.base, todo);
  }

  /**
   * Updates an existing todo item with partial changes.
   * 
   * @param id - The unique identifier of the todo item to update
   * @param patch - Partial todo object containing only the fields to update
   * @returns Observable that emits the updated todo item
   * 
   * @example
   * this.todosService.update('123', { completed: true }).subscribe({
   *   next: (todo) => console.log('Updated todo:', todo),
   *   error: (err) => console.error('Error updating todo:', err)
   * });
   */
  update(id: string, patch: Partial<Todo>) {
    return this.http.patch<Todo>(`${this.base}/${id}`, patch);
  }

  /**
   * Deletes a todo item by its ID.
   * 
   * @param id - The unique identifier of the todo item to delete
   * @returns Observable that completes when the deletion is successful
   * 
   * @example
   * this.todosService.delete('123').subscribe({
   *   next: () => console.log('Todo deleted successfully'),
   *   error: (err) => console.error('Error deleting todo:', err)
   * });
   */
  delete(id: string) {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
