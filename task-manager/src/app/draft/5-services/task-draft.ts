import { computed, Injectable, signal } from '@angular/core';
import { CreateTaskDto, Task, TaskStatus } from '../../shared/task.model';

@Injectable({
  providedIn: 'root',
})
export class TaskDraft {

  // ── State privé — seul le service peut le modifier ──
  private _tasks = signal<Task[]>([
    { id: 1, title: 'Setup Angular', description: 'ng new + Tailwind', status: 'DONE', priority: 'HIGH' },
    { id: 2, title: 'Créer le service', description: 'inject() + signals', status: 'IN_PROGRESS', priority: 'HIGH' },
    { id: 3, title: 'Connecter l\'API', description: 'HttpClient', status: 'TODO', priority: 'MEDIUM' },
    { id: 4, title: 'Créer le formulaire', description: 'Reactive Forms', status: 'TODO', priority: 'LOW' },
  ]);

  // ── API publique — lecture seule pour les composants ──
  // .asReadonly() empêche les composants de modifier le signal directement
  protected readonly tasks = this._tasks.asReadonly();

  // ── computed() — stats dérivées automatiquement ──
  total       = computed(() => this._tasks().length);
  todoCount   = computed(() => this._tasks().filter(t => t.status === 'TODO').length);
  inProgress  = computed(() => this._tasks().filter(t => t.status === 'IN_PROGRESS').length);
  doneCount   = computed(() => this._tasks().filter(t => t.status === 'DONE').length);
  highPriority = computed(() => this._tasks().filter(t => t.priority === 'HIGH').length);

  // ── Filtre actif ──
  activeFilter = signal<TaskStatus | 'ALL'>('ALL');

  // ── Tâches filtrées ──
  filteredTasks = computed(() => {
    const filter = this.activeFilter();
    if (filter === 'ALL') return this._tasks();
    return this._tasks().filter(t => t.status === filter);
  });

  // ── CRUD sur les tâches ──

  addTask(dto: CreateTaskDto) {
    const newTask: Task = {
      id: Date.now(),
      ...dto,
      status: 'TODO',
    };
    this._tasks.update(list => [...list, newTask]);
  }

  deleteTask(id: number) {
    this._tasks.update(list => list.filter(t => t.id !== id));
  }

  toggleStatus(id: number) {
    const order: TaskStatus[] = ['TODO', 'IN_PROGRESS', 'DONE'];
    this._tasks.update(list =>
      list.map(t => {
        if (t.id !== id) return t;
        const next = order[(order.indexOf(t.status) + 1) % order.length];
        return { ...t, status: next };
      })
    );
  }

  setFilter(filter: TaskStatus | 'ALL') {
    this.activeFilter.set(filter);
  }
}
