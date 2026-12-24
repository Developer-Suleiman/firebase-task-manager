import { Routes } from '@angular/router';
import { TaskListComponent } from './task-list/task-list.component';
import { TaskDetailComponent } from './task-detail/task-detail.component';
import { LoginComponent } from './login/login.component';
import { SignupComponent } from './signup/signup.component';

export const routes: Routes = [
  { path: '', redirectTo: '/tasks', pathMatch: 'full' }, // Default route
  { path: 'tasks', component: TaskListComponent }, // Task list page
  { path: 'task/:id', component: TaskDetailComponent }, // Task detail page
  { path: 'login', component: LoginComponent }, // Login page
  { path: 'signup', component: SignupComponent }, // Signup page
];