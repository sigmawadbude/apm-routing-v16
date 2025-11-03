import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
} from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
import { TodosFacade } from '../../state/todos.facade';

/**
 * Smart container component for the Todos feature.
 * 
 * @description
 * This is the main shell component that orchestrates the todos feature.
 * It's a "smart" component that:
 * - Connects to the NgRx store via the TodosFacade
 * - Manages data loading and state
 * - Delegates presentation to child components
 * - Handles user interactions and dispatches actions
 * 
 * The component uses OnPush change detection for optimal performance,
 * relying on observables and immutable data patterns.
 * 
 * Component hierarchy:
 * - TodosShellComponent (this component - smart/container)
 *   - TodoEditComponent (presentational - for creating todos)
 *   - TodosListComponent (presentational - displays list)
 *     - TodoItemComponent (presentational - individual todo)
 * 
 * @selector app-todos-shell
 * 
 * @example
 * <app-todos-shell></app-todos-shell>
 */
@Component({
  selector: 'app-todos-shell',
  template: `
    <section>
      <app-todo-edit (create)="onCreate($event)"></app-todo-edit>
      <ng-container *ngIf="loading$ | async; else listTpl"
        >Loading...</ng-container
      >
      <ng-template #listTpl>
        <app-todos-list
          [todos]="todos$ | async"
          (toggle)="onToggle($event)"
          (delete)="onDelete($event)"
        ></app-todos-list>
      </ng-template>
      <div *ngIf="error$ | async as err" class="error">{{ err | json }}</div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodosShellComponent implements OnInit, OnDestroy {
  /**
   * Observable stream of all todos from the store.
   */
  todos$ = this.facade.todos$;

  /**
   * Observable stream indicating if todos are being loaded.
   */
  loading$ = this.facade.loadingList$;

  /**
   * Observable stream of error messages.
   */
  error$ = this.facade.error$;

  /**
   * Subject used to manage subscriptions and prevent memory leaks.
   * Emits when the component is destroyed.
   */
  private destroy$ = new Subject<void>();

  /**
   * Creates an instance of TodosShellComponent.
   * 
   * @param facade - TodosFacade for accessing state and dispatching actions
   */
  constructor(private facade: TodosFacade) {}

  /**
   * Angular lifecycle hook called after component initialization.
   * 
   * @description
   * Loads todos from the API when the component is initialized.
   * Also sets up any subscriptions that need to respond to state changes.
   */
  ngOnInit() {
    this.facade.loadTodos();
    // Example: respond to external events if needed
    this.facade.error$.pipe(takeUntil(this.destroy$)).subscribe();
  }

  /**
   * Handles the create event from the TodoEditComponent.
   * 
   * @description
   * Called when the user submits a new todo through the edit form.
   * Dispatches an action to create the todo via the facade.
   * 
   * @param payload - Object containing the new todo's title
   * 
   * @example
   * // Triggered by child component:
   * <app-todo-edit (create)="onCreate($event)"></app-todo-edit>
   */
  onCreate(payload: { title: string }) {
    this.facade.create({ title: payload.title, completed: false });
  }

  /**
   * Handles the toggle event from the TodosListComponent.
   * 
   * @description
   * Called when the user toggles a todo's completion status.
   * Dispatches an action to update the todo with the opposite completion state.
   * 
   * @param todo - The todo item to toggle
   * 
   * @example
   * // Triggered by child component:
   * <app-todos-list (toggle)="onToggle($event)"></app-todos-list>
   */
  onToggle(todo: any) {
    this.facade.update(todo.id, { completed: !todo.completed });
  }

  /**
   * Handles the delete event from the TodosListComponent.
   * 
   * @description
   * Called when the user deletes a todo.
   * Dispatches an action to remove the todo from the store.
   * 
   * @param id - The unique identifier of the todo to delete
   * 
   * @example
   * // Triggered by child component:
   * <app-todos-list (delete)="onDelete($event)"></app-todos-list>
   */
  onDelete(id: string) {
    this.facade.delete(id);
  }

  /**
   * Angular lifecycle hook called before component destruction.
   * 
   * @description
   * Cleans up subscriptions to prevent memory leaks by completing
   * the destroy$ subject, which triggers takeUntil operators.
   */
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
