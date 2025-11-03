import { createFeatureSelector, createSelector } from '@ngrx/store';
import * as fromTodos from './todos.reducer';
import { Todo } from '../models/todo.model';

/**
 * NgRx Selectors for Todos feature.
 * 
 * @description
 * This file defines memoized selectors for accessing todos state.
 * Selectors provide efficient, composable access to state slices and
 * derived data. They are memoized, meaning they only recompute when
 * their input state changes.
 * 
 * Selector categories:
 * - Feature selector: Access to the entire todos state slice
 * - Entity selectors: Access to todo entities and collections
 * - Loading selectors: Access to loading flags for UI feedback
 * - Error selector: Access to error state
 */

// ============================================================================
// Feature Selector
// ============================================================================

/**
 * Feature selector for the entire todos state.
 * 
 * @description
 * Selects the todos state slice from the root store state.
 * This is the base selector used by other selectors.
 * 
 * @returns The complete TodosState object
 */
export const selectTodosState = createFeatureSelector<fromTodos.TodosState>(fromTodos.TODOS_FEATURE_KEY);

// ============================================================================
// Entity Selectors
// ============================================================================

/**
 * Selector for all todos as an array.
 * 
 * @description
 * Returns all todo items from the normalized state as an array.
 * Provided by the EntityAdapter via extraSelectors.
 * 
 * @returns Array of all todo items
 * 
 * @example
 * this.store.select(selectAllTodos).subscribe(todos => {
 *   console.log('All todos:', todos);
 * });
 */
export const selectAllTodos = createSelector(
  selectTodosState,
  (state) => state ? fromTodos.adapter.getSelectors().selectAll(state) : []
);

/**
 * Selector for todos as a dictionary/entity map.
 * 
 * @description
 * Returns todos as a dictionary keyed by ID for efficient lookups.
 * Provided by the EntityAdapter via extraSelectors.
 * 
 * @returns Dictionary of todos keyed by ID
 * 
 * @example
 * this.store.select(selectTodoEntities).subscribe(entities => {
 *   const todo = entities['123'];
 * });
 */
export const selectTodoEntities = createSelector(
  selectTodosState,
  (state) => state ? fromTodos.adapter.getSelectors().selectEntities(state) : {}
);

/**
 * Selector factory for getting a single todo by ID.
 * 
 * @description
 * Creates a selector that returns a specific todo by its ID.
 * Returns null if the todo is not found.
 * 
 * @param id - The unique identifier of the todo to select
 * @returns Selector that emits the todo or null
 * 
 * @example
 * this.store.select(selectTodoById('123')).subscribe(todo => {
 *   if (todo) {
 *     console.log('Found todo:', todo);
 *   }
 * });
 */
export const selectTodoById = (id: string) =>
  createSelector(selectTodoEntities, (entities) => (entities ? entities[id] ?? null : null));

// ============================================================================
// Loading Selectors
// ============================================================================

/**
 * Selector for the list loading state.
 * 
 * @description
 * Indicates whether todos are currently being loaded from the API.
 * Useful for showing loading spinners during initial data fetch.
 * 
 * @returns true if loading, false otherwise
 */
export const selectLoadingList = createSelector(selectTodosState, (s) => s.loadingList);

/**
 * Selector for the add loading state.
 * 
 * @description
 * Indicates whether a new todo is currently being created.
 * Useful for disabling the add button during creation.
 * 
 * @returns true if adding, false otherwise
 */
export const selectLoadingAdd = createSelector(selectTodosState, (s) => s.loadingAdd);

/**
 * Selector for the update loading state.
 * 
 * @description
 * Indicates whether a todo is currently being updated.
 * Useful for showing loading indicators on individual todo items.
 * 
 * @returns true if updating, false otherwise
 */
export const selectLoadingUpdate = createSelector(selectTodosState, (s) => s.loadingUpdate);

/**
 * Selector for the delete loading state.
 * 
 * @description
 * Indicates whether a todo is currently being deleted.
 * Useful for disabling delete buttons during deletion.
 * 
 * @returns true if deleting, false otherwise
 */
export const selectLoadingDelete = createSelector(selectTodosState, (s) => s.loadingDelete);

/**
 * Selector for combined loading state.
 * 
 * @description
 * Returns true if any operation (load, add, update, delete) is in progress.
 * Useful for showing a global loading indicator at the shell level.
 * 
 * @returns true if any operation is loading, false otherwise
 * 
 * @example
 * <div *ngIf="anyLoading$ | async">Loading...</div>
 */
export const selectAnyLoading = createSelector(
  selectLoadingList,
  selectLoadingAdd,
  selectLoadingUpdate,
  selectLoadingDelete,
  (list, add, update, del) => list || add || update || del
);

// ============================================================================
// Error Selector
// ============================================================================

/**
 * Selector for the error state.
 * 
 * @description
 * Returns the error message from the last failed operation, or null if
 * there are no errors. Useful for displaying error messages to users.
 * 
 * @returns Error message string or null
 * 
 * @example
 * <div *ngIf="error$ | async as error" class="error">
 *   {{ error }}
 * </div>
 */
export const selectTodosError = createSelector(selectTodosState, (s) => s.error);
