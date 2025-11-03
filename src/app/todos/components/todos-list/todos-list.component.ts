import {
  Component,
  Input,
  Output,
  EventEmitter,
  ChangeDetectionStrategy,
} from '@angular/core';
import { Todo } from '../../models/todo.model';

/**
 * Presentational component for displaying a list of todos.
 * 
 * @description
 * This is a "dumb" or presentational component that:
 * - Receives data via @Input properties
 * - Emits events via @Output properties
 * - Has no knowledge of the store or business logic
 * - Focuses purely on presentation
 * 
 * The component uses OnPush change detection for optimal performance,
 * only re-rendering when input references change.
 * 
 * @selector app-todos-list
 * 
 * @example
 * <app-todos-list
 *   [todos]="todos$ | async"
 *   (toggle)="onToggle($event)"
 *   (delete)="onDelete($event)">
 * </app-todos-list>
 */
@Component({
  selector: 'app-todos-list',
  template: `
    <ul class="todos-list">
      <li *ngFor="let todo of todos">
        <app-todo-item
          [todo]="todo"
          (toggle)="toggle.emit($event)"
          (delete)="delete.emit($event)"
        ></app-todo-item>
      </li>
    </ul>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodosListComponent {
  /**
   * Array of todos to display.
   * 
   * @description
   * Receives the list of todos from the parent component.
   * Can be null during initial loading state.
   * 
   * @default []
   */
  @Input() todos: Todo[] | null = [];

  /**
   * Event emitted when a todo's completion status is toggled.
   * 
   * @description
   * Emits the entire todo object when the user clicks the checkbox.
   * The parent component handles the actual state update.
   * 
   * @example
   * // In parent component:
   * onToggle(todo: Todo) {
   *   // Update todo completion status
   * }
   */
  @Output() toggle = new EventEmitter<Todo>();

  /**
   * Event emitted when a todo is deleted.
   * 
   * @description
   * Emits the todo's ID when the user clicks the delete button.
   * The parent component handles the actual deletion.
   * 
   * @example
   * // In parent component:
   * onDelete(id: string) {
   *   // Delete todo by ID
   * }
   */
  @Output() delete = new EventEmitter<string>();
}
