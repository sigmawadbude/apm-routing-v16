import { Component } from '@angular/core';

/**
 * Root component of the application.
 * 
 * @description
 * This is the main application component that serves as the entry point for the UI.
 * It provides the application shell with a header and renders the todos feature.
 * 
 * The component uses an inline template and styles for simplicity, displaying:
 * - Application title
 * - Todos shell component (smart container for the todos feature)
 * 
 * @selector pm-root
 * 
 * @example
 * // Used in index.html:
 * <pm-root></pm-root>
 */
@Component({
  selector: 'pm-root',
  template: `
    <main class="app-shell">
      <h1>Todos (Angular 16 + NgRx)</h1>
      <app-todos-shell></app-todos-shell>
    </main>
  `,
  styles: [
    `
      .app-shell {
        padding: 1rem;
        font-family: Roboto, Arial;
      }
    `,
  ],
})
export class AppComponent {}
