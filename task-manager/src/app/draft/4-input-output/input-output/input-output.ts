import { Component, computed, signal } from '@angular/core';
import { Task, TaskStatus, TaskPriority } from '../../../shared/task.model';
import { TaskCard } from '../task-card/task-card';

@Component({
  selector: 'app-input-output',
  imports: [TaskCard],
  templateUrl: './input-output.html',
  styleUrl: './input-output.css',
})
export class InputOutput {
   // ── State ──
  tasks = signal<Task[]>([
    { id: 1, title: 'Setup Angular project', description: 'ng new + Tailwind', status: 'DONE', priority: 'HIGH' },
    { id: 2, title: 'Create TaskService', description: 'HttpClient + signals', status: 'IN_PROGRESS', priority: 'HIGH' },
    { id: 3, title: 'Build task form', description: 'Reactive Forms', status: 'TODO', priority: 'MEDIUM' },
    { id: 4, title: 'Write tests', description: '', status: 'TODO', priority: 'LOW' },
  ]);

  eventLogs = signal<string[]>([]);

  // ── computed() ──
  total       = computed(() => this.tasks().length);
  inProgress  = computed(() => this.tasks().filter(t => t.status === 'IN_PROGRESS').length);
  done        = computed(() => this.tasks().filter(t => t.status === 'DONE').length);
  highPriority = computed(() => this.tasks().filter(t => t.priority === 'HIGH').length);

  // ── Handlers des outputs de TaskCard ──
  deleteTask(id: number) {
    this.tasks.update(list => list.filter(t => t.id !== id));
    this.log(`🗑 onDelete émis → id: ${id}`);
  }

  toggleTask(id: number) {
    const order: TaskStatus[] = ['TODO', 'IN_PROGRESS', 'DONE'];
    this.tasks.update(list =>
      list.map(t => {
        if (t.id !== id) return t;
        const next = order[(order.indexOf(t.status) + 1) % order.length];
        return { ...t, status: next };
      })
    );
    this.log(`🔄 onToggle émis → id: ${id}`);
  }

  addTask() {
    const id = Date.now();
    const statuses: TaskStatus[] = ['TODO', 'IN_PROGRESS', 'DONE'];
    const priorities: TaskPriority[] = ['LOW', 'MEDIUM', 'HIGH'];
    this.tasks.update(list => [...list, {
      id,
      title: `Tâche #${this.total() + 1}`,
      description: 'Générée automatiquement',
      status: statuses[Math.floor(Math.random() * statuses.length)],
      priority: priorities[Math.floor(Math.random() * priorities.length)],
    }]);
  }

  private log(msg: string) {
    const time = new Date().toLocaleTimeString();
    this.eventLogs.update(logs => [`[${time}] ${msg}`, ...logs].slice(0, 10));
  }
}
