import {
  Component,
  ChangeDetectionStrategy,
  Output,
  EventEmitter,
} from '@angular/core';
import { Validators, FormBuilder, FormGroup } from '@angular/forms';

/**
 * Presentational component for creating new todos.
 * 
 * @description
 * This is a "dumb" or presentational component that:
 * - Provides a form for entering new todo titles
 * - Validates user input (required, minimum length)
 * - Emits events when a valid todo is submitted
 * - Resets the form after successful submission
 * - Has no knowledge of the store or business logic
 * 
 * The component uses OnPush change detection for optimal performance
 * and reactive forms for robust form handling and validation.
 * 
 * @selector app-todo-edit
 * 
 * @example
 * <app-todo-edit (create)="onCreate($event)"></app-todo-edit>
 */
@Component({
  selector: 'app-todo-edit',
  template: `
    <form [formGroup]="form" (ngSubmit)="submit()" class="todo-edit">
      <input
        formControlName="title"
        placeholder="New todo title"
        aria-label="New todo title"
      />
      <button type="submit" [disabled]="form.invalid">Add</button>
    </form>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodoEditComponent {
  /**
   * Event emitted when a new todo is created.
   * 
   * @description
   * Emits an object containing the new todo's title when the form is
   * submitted with valid data. The parent component handles the actual
   * creation logic.
   * 
   * @example
   * // In parent component:
   * onCreate(payload: { title: string }) {
   *   this.todosFacade.create({ title: payload.title, completed: false });
   * }
   */
  @Output() create = new EventEmitter<{ title: string }>();

  /**
   * Reactive form for todo creation.
   * 
   * @description
   * Form group with a single 'title' control that:
   * - Is required (cannot be empty)
   * - Must have at least 1 character
   * - Uses nonNullable to ensure type safety
   * 
   * The form is automatically validated and the submit button is
   * disabled when the form is invalid.
   */
  form: FormGroup = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(1)]],
  });

  /**
   * Creates an instance of TodoEditComponent.
   * 
   * @param fb - Angular FormBuilder for creating reactive forms
   */
  constructor(private fb: FormBuilder) {}

  /**
   * Handles form submission.
   * 
   * @description
   * Called when the user submits the form (clicks Add button or presses Enter).
   * If the form is valid:
   * 1. Extracts the title from the form
   * 2. Emits the create event with the title
   * 3. Resets the form for the next entry
   * 
   * If the form is invalid, nothing happens (button is disabled anyway).
   * 
   * @example
   * // User enters "Buy groceries" and clicks Add:
   * // 1. Form is validated
   * // 2. create event emits: { title: "Buy groceries" }
   * // 3. Form is reset to empty state
   */
  submit(): void {
    if (this.form.valid) {
      const { title } = this.form.getRawValue();
      this.create.emit({ title });
      this.form.reset();
    }
  }
}
