import { Component, inject } from '@angular/core';
import { TaskDraft } from '../task-draft';
import { TaskPriority } from '../../../shared/task.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-services',
  imports: [FormsModule],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services {
  
  taskService = inject(TaskDraft);

  // ── State local du composant (formulaire) ──
  newTitle = '';
  selectedPriority: TaskPriority = 'MEDIUM';

  // ── Données statiques pour l'UI ──
  stats = [
    { label: 'Total',       value: this.taskService.total,        color: 'text-gray-800' },
    { label: 'Todo',        value: this.taskService.todoCount,     color: 'text-gray-500' },
    { label: 'In Progress', value: this.taskService.inProgress,    color: 'text-blue-500' },
    { label: 'Done',        value: this.taskService.doneCount,     color: 'text-green-500' },
    { label: '🔥 High',     value: this.taskService.highPriority,  color: 'text-red-500' },
  ];

  filters = [
    { label: 'Tous',        value: 'ALL' as const,         count: this.taskService.total },
    { label: '📋 Todo',     value: 'TODO' as const,        count: this.taskService.todoCount },
    { label: '⚙️ En cours', value: 'IN_PROGRESS' as const, count: this.taskService.inProgress },
    { label: '✅ Done',     value: 'DONE' as const,        count: this.taskService.doneCount },
  ];

  priorities = [
    { label: '🌱 Low',    value: 'LOW' as TaskPriority },
    { label: '⚡ Medium', value: 'MEDIUM' as TaskPriority },
    { label: '🔥 High',   value: 'HIGH' as TaskPriority },
  ];

  addTask() {
    if (!this.newTitle.trim()) return;
    this.taskService.addTask({
      title: this.newTitle.trim(),
      description: '',
      priority: this.selectedPriority,
    });
    this.newTitle = '';
    this.selectedPriority = 'MEDIUM';
  }

}
