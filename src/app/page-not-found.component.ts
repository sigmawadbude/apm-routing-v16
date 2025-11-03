import { Component } from '@angular/core';

/**
 * Page Not Found (404) component.
 * 
 * @description
 * This component displays a user-friendly message when a user navigates
 * to a route that doesn't exist in the application.
 * 
 * Typically used as a wildcard route handler in the routing configuration:
 * { path: '**', component: PageNotFoundComponent }
 * 
 * @example
 * // In routing module:
 * const routes: Routes = [
 *   { path: 'home', component: HomeComponent },
 *   { path: '**', component: PageNotFoundComponent }
 * ];
 */
@Component({
  template: `
    <h1>This is not the page you were looking for!</h1>
    `
})
export class PageNotFoundComponent { }
