import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

import * as fromTodos from './state/todos.reducer';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { TodosEffects } from './state/todos.effects';

import { TodoEditComponent } from './components/todo-edit/todo-edit.component';
import { TodoItemComponent } from './components/todo-item/todo-item.component';
import { TodosListComponent } from './components/todos-list/todos-list.component';
import { TodosShellComponent } from './components/todos-shell/todos-shell.component';

/**
 * Feature module for the Todos functionality.
 * 
 * @description
 * This module encapsulates all todos-related functionality including:
 * - Components (shell, list, item, edit)
 * - NgRx state management (reducer, effects, actions, selectors, facade)
 * - Services (TodosService for HTTP operations)
 * - Models (Todo interface)
 * 
 * The module is currently eagerly loaded in AppModule but can be
 * converted to lazy loading by:
 * 1. Removing it from AppModule imports
 * 2. Adding a route with loadChildren in the routing configuration
 * 
 * NgRx Setup:
 * - Registers the todos feature state slice with StoreModule.forFeature
 * - Registers effects with EffectsModule.forFeature
 * - TodosFacade is provided at root level (providedIn: 'root')
 * 
 * @example
 * // Eager loading (current setup):
 * imports: [TodosModule]
 * 
 * @example
 * // Lazy loading (alternative):
 * const routes: Routes = [
 *   {
 *     path: 'todos',
 *     loadChildren: () => import('./todos/todos.module').then(m => m.TodosModule)
 *   }
 * ];
 */
@NgModule({
  declarations: [
    TodosShellComponent,
    TodosListComponent,
    TodoItemComponent,
    TodoEditComponent,
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    // Register feature reducer for the todos state slice using createFeature
    StoreModule.forFeature(fromTodos.todosFeature),
    // Register effects for handling side effects (HTTP calls)
    EffectsModule.forFeature([TodosEffects]),
  ],
  // providers: [TodosFacade], // Not needed - TodosFacade uses providedIn: 'root'
  exports: [TodosShellComponent], // Export shell for use in AppComponent
})
export class TodosModule {}
