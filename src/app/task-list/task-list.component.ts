import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  Firestore,
  collection,
  collectionData
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';

interface Task {
  id?: string;
  title: string;
}

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section>
      <h2>Tasks</h2>

      <p *ngIf="tasks$ | async as tasks">
        Total tasks: {{ tasks.length }}
      </p>

      <ul>
        <li *ngFor="let task of tasks$ | async">
          {{ task.title }}
        </li>
      </ul>
    </section>
  `
})
export class TaskListComponent {
  private readonly firestore = inject(Firestore);

  private readonly tasksCollection = collection(
    this.firestore,
    'tasks'
  );

  readonly tasks$: Observable<Task[]> = collectionData(
    this.tasksCollection,
    { idField: 'id' }
  ) as Observable<Task[]>;
}