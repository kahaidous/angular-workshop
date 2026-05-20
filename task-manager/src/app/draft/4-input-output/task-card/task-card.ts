import { Component, input, output } from '@angular/core';

import { Task } from '../../../shared/task.model';


@Component({
  selector: 'app-task-card',
  imports: [],
  templateUrl: './task-card.html',
  styleUrl: './task-card.css',
})
export class TaskCard {

  //TaskCard est "L'enfant", il attend une "tâche" de son parent pour pouvoir l'afficher.
  task = input.required<Task>();

  // input avec valeur par défaut — optionnel
  showActions = input<boolean>(true);


  // TaskCard doit notifier son parent quand l'utilisateur clique sur "delete" ou "toggle status".
  onDelete = output<number>();
  onToggle = output<number>();

}
