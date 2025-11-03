import {
  Component,
  ChangeDetectionStrategy,
  Input,
  Output,
  EventEmitter,
} from '@angular/core';
import { Todo } from '../../models/todo.model';

/**
 * Presentational component for displaying a single todo item.
 * 
 * @description
 * This is a "dumb" or presentational component that:
 * - Displays a single todo with checkbox, title, and delete button
 * - Emits events for user interactions (toggle, delete)
 * - Has no knowledge of the store or business logic
 * - Applies visual styling based on completion status
 * 
 * The component uses OnPush change detection for optimal performance,
 * only re-rendering when input references change.
 * 
 * @selector app-todo-item
 * 
 * @example
 * <app-todo-item
 *   [todo]="todo"
 *   (toggle)="onToggle($event)"
 *   (delete)="onDelete($event)">
 * </app-todo-item>
 */
@Component({
  selector: 'app-todo-item',
  template: `
    <div class="todo-item">
      <input type="checkbox" [checked]="todo.completed" (change)="onToggle()" />
      <span [class.completed]="todo.completed">{{ todo.title }}</span>
      <button (click)="onDelete()">Delete</button>
    </div>
  `,
  styles: [
    `
      .completed {
        text-decoration: line-through;
      }
      .todo-item {
        display: flex;
        gap: 8px;
        align-items: center;
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodoItemComponent {
  /**
   * The todo item to display.
   * 
   * @description
   * Receives the todo object from the parent component.
   * Required input - component will not function without it.
   */
  @Input() todo!: Todo;

  /**
   * Event emitted when the todo's checkbox is toggled.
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
   * Event emitted when the delete button is clicked.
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

  /**
   * Handles checkbox change events.
   * 
   * @description
   * Called when the user clicks the checkbox to toggle completion status.
   * Emits the toggle event with the current todo object.
   */
  onToggle() {
    this.toggle.emit(this.todo);
  }

  /**
   * Handles delete button click events.
   * 
   * @description
   * Called when the user clicks the delete button.
   * Emits the delete event with the todo's ID.
   */
  onDelete() {
    this.delete.emit(this.todo.id);
  }
}
