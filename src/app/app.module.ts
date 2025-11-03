import { NgModule, isDevMode } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';

import { AppComponent } from './app.component';

/* Feature Modules */
import { AppRoutingModule } from './app-routing.module';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';
import { TodosModule } from './todos/todos.module';

/**
 * Root module of the Angular application.
 * 
 * @description
 * This module bootstraps the application and configures:
 * - Core Angular modules (BrowserModule, HttpClientModule)
 * - NgRx store for state management with Redux DevTools
 * - Application routing
 * - Feature modules (TodosModule)
 * 
 * The NgRx setup includes:
 * - Empty root state (feature states are registered in feature modules)
 * - Root effects array (feature effects are registered in feature modules)
 * - Redux DevTools integration for debugging (limited to 25 actions in production)
 * 
 * @example
 * // The module is bootstrapped in main.ts:
 * platformBrowserDynamic().bootstrapModule(AppModule)
 */
@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    HttpClientModule, // provide HttpClient once at app root
    AppRoutingModule,
    // If you have root reducers, put them in here: StoreModule.forRoot(rootReducers, { runtimeChecks: {...} })
    StoreModule.forRoot({}, {}),
    EffectsModule.forRoot([]),
    StoreDevtoolsModule.instrument({ maxAge: 25, logOnly: !isDevMode() }),
    TodosModule, // feature module (can be lazy-loaded instead)
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
