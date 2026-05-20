import { Component, signal, computed } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Interpolation } from './draft/1-interpolation/interpolation';
import { Binding } from './draft/2-binding/binding';
import { Signals } from './draft/3-signals/signals';
import { Task, TaskPriority, TaskStatus } from './shared/task.model';
import { TaskCard } from "./draft/4-input-output/task-card/task-card";
import { InputOutput } from "./draft/4-input-output/input-output/input-output";
import { Services } from "./draft/5-services/services/services";
import { Tasks } from "./draft/06-http/tasks/tasks";



@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Interpolation, Binding, Signals, TaskCard, InputOutput, Services, Tasks],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

 
}

