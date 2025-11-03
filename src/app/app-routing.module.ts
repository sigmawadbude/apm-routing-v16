import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

/**
 * Application routing configuration.
 * 
 * @description
 * This module configures the root-level routing for the application.
 * Currently, the routes array is empty as the todos feature is rendered
 * directly in the AppComponent without routing.
 * 
 * Future routes can be added here for navigation between different features.
 * 
 * @example
 * // Example of adding routes:
 * const routes: Routes = [
 *   { path: 'todos', component: TodosShellComponent },
 *   { path: '', redirectTo: '/todos', pathMatch: 'full' },
 *   { path: '**', component: PageNotFoundComponent }
 * ];
 */
const routes: Routes = [];

/**
 * Root routing module for the application.
 * 
 * @description
 * Configures and exports the Angular Router with root-level routes.
 * Uses RouterModule.forRoot() to register routes at the application level.
 */
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
