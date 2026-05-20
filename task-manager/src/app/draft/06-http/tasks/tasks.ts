import { Component, inject } from '@angular/core';
import { TaskPriority, TaskStatus } from '../../../shared/task.model';
import { TaskHttp } from '../task-http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-tasks',
  imports: [FormsModule],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks {
   svc = inject(TaskHttp);

  // ── State local ──
  newTitle = '';
  newDescription = '';
  selectedPriority: TaskPriority = 'MEDIUM';

  // ── Stats ──
  stats = [
    { label: 'Total',       value: this.svc.total,      color: 'text-gray-800' },
    { label: 'Todo',        value: this.svc.todoCount,   color: 'text-gray-500' },
    { label: 'In Progress', value: this.svc.inProgress,  color: 'text-blue-500' },
    { label: 'Done',        value: this.svc.doneCount,   color: 'text-green-500' },
  ];

  priorities = [
    { label: '🌱 Low',    value: 'LOW' as TaskPriority },
    { label: '⚡ Medium', value: 'MEDIUM' as TaskPriority },
    { label: '🔥 High',   value: 'HIGH' as TaskPriority },
  ];

  // ── Lifecycle ──
  ngOnInit() {
    // Charge les tâches au démarrage du composant
    this.svc.loadTasks();
  }

  // ── Actions ──
  createTask() {
    if (!this.newTitle.trim()) return;
    this.svc.createTask({
      title: this.newTitle.trim(),
      description: this.newDescription.trim(),
      priority: this.selectedPriority,
    });
    this.newTitle = '';
    this.newDescription = '';
    this.selectedPriority = 'MEDIUM';
  }

  toggleStatus(id: number, current: TaskStatus) {
    const order: TaskStatus[] = ['TODO', 'IN_PROGRESS', 'DONE'];
    const next = order[(order.indexOf(current) + 1) % order.length];
    this.svc.updateTask(id, { status: next });
  }
}
