import { createAction, props } from '@ngrx/store';
import { Todo } from '../models/todo.model';

/**
 * NgRx Actions for Todos feature.
 * 
 * @description
 * This file defines all actions for managing todos state using NgRx.
 * Actions are organized in groups for each operation (Load, Add, Update, Delete),
 * with success and failure actions for handling async operations.
 * 
 * Action naming convention: [Source] Event
 * - Source: The feature or component dispatching the action
 * - Event: What happened
 */

// ============================================================================
// Load Todos Actions
// ============================================================================

/**
 * Action to initiate loading all todos from the API.
 * 
 * @description
 * Dispatched when the application needs to fetch the list of todos.
 * This triggers an effect that calls the TodosService.
 */
export const loadTodos = createAction('[Todos] Load Todos');

/**
 * Action dispatched when todos are successfully loaded from the API.
 * 
 * @property todos - Array of todo items retrieved from the API
 */
export const loadTodosSuccess = createAction(
  '[Todos] Load Todos Success',
  props<{ todos: Todo[] }>()
);

/**
 * Action dispatched when loading todos fails.
 * 
 * @property error - Error object or message describing the failure
 */
export const loadTodosFailure = createAction(
  '[Todos] Load Todos Failure',
  props<{ error: any }>()
);

// ============================================================================
// Add Todo Actions
// ============================================================================

/**
 * Action to initiate creating a new todo item.
 * 
 * @description
 * Dispatched when a user submits a new todo.
 * This triggers an effect that calls the TodosService to create the todo.
 * 
 * @property todo - Partial todo object containing the new todo data
 */
export const addTodo = createAction(
  '[Todos] Add Todo',
  props<{ todo: Partial<Todo> }>()
);

/**
 * Action dispatched when a todo is successfully created.
 * 
 * @property todo - The newly created todo item with server-generated ID
 */
export const addTodoSuccess = createAction(
  '[Todos] Add Todo Success',
  props<{ todo: Todo }>()
);

/**
 * Action dispatched when creating a todo fails.
 * 
 * @property error - Error object or message describing the failure
 */
export const addTodoFailure = createAction(
  '[Todos] Add Todo Failure',
  props<{ error: any }>()
);

// ============================================================================
// Update Todo Actions
// ============================================================================

/**
 * Action to initiate updating an existing todo item.
 * 
 * @description
 * Dispatched when a user modifies a todo (e.g., toggles completion, edits title).
 * This triggers an effect that calls the TodosService to update the todo.
 * 
 * @property id - The unique identifier of the todo to update
 * @property changes - Partial todo object containing only the fields to update
 */
export const updateTodo = createAction(
  '[Todos] Update Todo',
  props<{ id: string; changes: Partial<Todo> }>()
);

/**
 * Action dispatched when a todo is successfully updated.
 * 
 * @property todo - The updated todo item with all current values
 */
export const updateTodoSuccess = createAction(
  '[Todos] Update Todo Success',
  props<{ todo: Todo }>()
);

/**
 * Action dispatched when updating a todo fails.
 * 
 * @property error - Error object or message describing the failure
 */
export const updateTodoFailure = createAction(
  '[Todos] Update Todo Failure',
  props<{ error: any }>()
);

// ============================================================================
// Delete Todo Actions
// ============================================================================

/**
 * Action to initiate deleting a todo item.
 * 
 * @description
 * Dispatched when a user deletes a todo.
 * This triggers an effect that calls the TodosService to delete the todo.
 * 
 * @property id - The unique identifier of the todo to delete
 */
export const deleteTodo = createAction(
  '[Todos] Delete Todo',
  props<{ id: string }>()
);

/**
 * Action dispatched when a todo is successfully deleted.
 * 
 * @property id - The ID of the deleted todo item
 */
export const deleteTodoSuccess = createAction(
  '[Todos] Delete Todo Success',
  props<{ id: string }>()
);

/**
 * Action dispatched when deleting a todo fails.
 * 
 * @property error - Error object or message describing the failure
 */
export const deleteTodoFailure = createAction(
  '[Todos] Delete Todo Failure',
  props<{ error: any }>()
);
