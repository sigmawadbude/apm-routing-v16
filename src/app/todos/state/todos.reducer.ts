import { createFeature, createReducer, on } from '@ngrx/store';
import { EntityState, createEntityAdapter } from '@ngrx/entity';
import * as TodosActions from './todos.actions';
import { Todo } from '../models/todo.model';

/**
 * NgRx Reducer for Todos feature.
 * 
 * @description
 * This file defines the state structure and reducer logic for managing todos.
 * It uses NgRx Entity for efficient CRUD operations on normalized state.
 * 
 * The state includes:
 * - Normalized todo entities (managed by EntityAdapter)
 * - Granular loading flags for each operation type
 * - Error tracking for failed operations
 */

/**
 * Feature key used to register this state slice in the store.
 */
export const TODOS_FEATURE_KEY = 'todos';

/**
 * State interface for the Todos feature.
 * 
 * @description
 * Extends EntityState to include normalized todo entities with additional
 * properties for tracking loading states and errors.
 * 
 * @property ids - Array of todo IDs (from EntityState)
 * @property entities - Dictionary of todos keyed by ID (from EntityState)
 * @property loadingList - Indicates if todos are being loaded
 * @property loadingAdd - Indicates if a todo is being created
 * @property loadingUpdate - Indicates if a todo is being updated
 * @property loadingDelete - Indicates if a todo is being deleted
 * @property error - Error message from the last failed operation, or null
 */
export interface TodosState extends EntityState<Todo> {
  loadingList: boolean;
  loadingAdd: boolean;
  loadingUpdate: boolean;
  loadingDelete: boolean;
  error: string | null;
}

/**
 * Entity adapter for managing normalized todo state.
 * 
 * @description
 * Provides helper methods for CRUD operations on the entity collection.
 * Configured to use 'id' as the unique identifier for todos.
 */
export const adapter = createEntityAdapter<Todo>({ selectId: (t) => t.id });

/**
 * Initial state for the Todos feature.
 * 
 * @description
 * Combines the initial entity state (empty collection) with default values
 * for loading flags and error state.
 */
export const initialState: TodosState = adapter.getInitialState({
  loadingList: false,
  loadingAdd: false,
  loadingUpdate: false,
  loadingDelete: false,
  error: null,
});

/**
 * Todos feature configuration with reducer and selectors.
 * 
 * @description
 * Creates a feature slice using createFeature, which automatically generates
 * selectors for the state. The reducer handles all todo-related actions and
 * updates the state accordingly.
 * 
 * Reducer logic:
 * - Load: Sets loading flag, fetches todos, updates state on success/failure
 * - Add: Sets loading flag, creates todo, adds to state on success
 * - Update: Sets loading flag, updates todo, upserts in state on success
 * - Delete: Sets loading flag, removes todo from state on success
 * 
 * All operations clear errors on initiation and set them on failure.
 */
export const todosFeature = createFeature({
  name: TODOS_FEATURE_KEY,
  reducer: createReducer(
    initialState,

    // ========================================================================
    // Load Todos Reducers
    // ========================================================================

    /**
     * Handles the loadTodos action.
     * Sets loading flag and clears any previous errors.
     */
    on(TodosActions.loadTodos, (s) => ({
      ...s,
      loadingList: true,
      error: null,
    })),

    /**
     * Handles the loadTodosSuccess action.
     * Replaces all todos in state with the loaded todos and clears loading flag.
     */
    on(TodosActions.loadTodosSuccess, (s, { todos }) =>
      adapter.setAll(todos, { ...s, loadingList: false, error: null })
    ),

    /**
     * Handles the loadTodosFailure action.
     * Clears loading flag and stores the error message.
     */
    on(TodosActions.loadTodosFailure, (s, { error }) => ({
      ...s,
      loadingList: false,
      error: String(error?.message ?? error ?? 'Unknown error'),
    })),

    // ========================================================================
    // Add Todo Reducers
    // ========================================================================

    /**
     * Handles the addTodo action.
     * Sets loading flag and clears any previous errors.
     */
    on(TodosActions.addTodo, (s) => ({ ...s, loadingAdd: true, error: null })),

    /**
     * Handles the addTodoSuccess action.
     * Adds the new todo to the state and clears loading flag.
     */
    on(TodosActions.addTodoSuccess, (s, { todo }) =>
      adapter.addOne(todo, { ...s, loadingAdd: false, error: null })
    ),

    /**
     * Handles the addTodoFailure action.
     * Clears loading flag and stores the error message.
     */
    on(TodosActions.addTodoFailure, (s, { error }) => ({
      ...s,
      loadingAdd: false,
      error: String(error?.message ?? error ?? 'Unknown error'),
    })),

    // ========================================================================
    // Update Todo Reducers
    // ========================================================================

    /**
     * Handles the updateTodo action.
     * Sets loading flag and clears any previous errors.
     */
    on(TodosActions.updateTodo, (s) => ({
      ...s,
      loadingUpdate: true,
      error: null,
    })),

    /**
     * Handles the updateTodoSuccess action.
     * Updates or inserts the todo in state and clears loading flag.
     */
    on(TodosActions.updateTodoSuccess, (s, { todo }) =>
      adapter.upsertOne(todo, { ...s, loadingUpdate: false, error: null })
    ),

    /**
     * Handles the updateTodoFailure action.
     * Clears loading flag and stores the error message.
     */
    on(TodosActions.updateTodoFailure, (s, { error }) => ({
      ...s,
      loadingUpdate: false,
      error: String(error?.message ?? error ?? 'Unknown error'),
    })),

    // ========================================================================
    // Delete Todo Reducers
    // ========================================================================

    /**
     * Handles the deleteTodo action.
     * Sets loading flag and clears any previous errors.
     */
    on(TodosActions.deleteTodo, (s) => ({
      ...s,
      loadingDelete: true,
      error: null,
    })),

    /**
     * Handles the deleteTodoSuccess action.
     * Removes the todo from state and clears loading flag.
     */
    on(TodosActions.deleteTodoSuccess, (s, { id }) =>
      adapter.removeOne(id, { ...s, loadingDelete: false, error: null })
    ),

    /**
     * Handles the deleteTodoFailure action.
     * Clears loading flag and stores the error message.
     */
    on(TodosActions.deleteTodoFailure, (s, { error }) => ({
      ...s,
      loadingDelete: false,
      error: String(error?.message ?? error ?? 'Unknown error'),
    }))
  ),
  extraSelectors: ({ selectTodosState }) =>
    adapter.getSelectors(selectTodosState),
});

/**
 * Exported feature properties for use in other parts of the application.
 * 
 * @property name - The feature key
 * @property reducer - The reducer function
 * @property selectTodosState - Selector for the entire todos state
 * @property selectAll - Selector for all todos as an array
 * @property selectEntities - Selector for todos as a dictionary
 * @property selectIds - Selector for all todo IDs
 * @property selectTotal - Selector for the total count of todos
 */
export const {
  name,
  reducer,
  selectTodosState,
  selectAll,
  selectEntities,
  selectIds,
  selectTotal,
} = todosFeature;
