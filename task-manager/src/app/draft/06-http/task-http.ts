import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { CreateTaskDto, Task, UpdateTaskDto } from '../../shared/task.model';
import { catchError, tap, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TaskHttp {
  private http = inject(HttpClient);
  private readonly API = 'http://localhost:8080/api/tasks';

  // ── State ──────────────────────────────────────────
  private _tasks    = signal<Task[]>([]);
  private _loading  = signal<boolean>(false);
  private _error    = signal<string | null>(null);

  // ── API publique ───────────────────────────────────
  readonly tasks   = this._tasks.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly error   = this._error.asReadonly();

  // ── computed() ────────────────────────────────────
  readonly total      = computed(() => this._tasks().length);
  readonly todoCount  = computed(() => this._tasks().filter(t => t.status === 'TODO').length);
  readonly doneCount  = computed(() => this._tasks().filter(t => t.status === 'DONE').length);
  readonly inProgress = computed(() => this._tasks().filter(t => t.status === 'IN_PROGRESS').length);
  readonly isEmpty    = computed(() => this._tasks().length === 0 && !this._loading());

  // ─ GET ALL 
  loadTasks() {
    this._loading.set(true);
    this._error.set(null);

    this.http.get<Task[]>(this.API)
      .pipe(
        tap(tasks => {
          this._tasks.set(tasks);
          this._loading.set(false);
        }),
        catchError((err: HttpErrorResponse) => {
          this._error.set(`Erreur ${err.status} : ${err.message}`);
          this._loading.set(false);
          return throwError(() => err);
        })
      )
      .subscribe();
  }

  // ─ POST 
  createTask(dto: CreateTaskDto) {
    this._loading.set(true);

    this.http.post<Task>(this.API, dto)
      .pipe(
        tap(newTask => {
          // Optimistic update — on ajoute localement sans recharger
          this._tasks.update(list => [...list, newTask]);
          this._loading.set(false);
        }),
        catchError((err: HttpErrorResponse) => {
          this._error.set(`Erreur création : ${err.message}`);
          this._loading.set(false);
          return throwError(() => err);
        })
      )
      .subscribe();
  }

  // ─ PUT 
  updateTask(id: number, dto: UpdateTaskDto) {
    this.http.put<Task>(`${this.API}/${id}`, dto)
      .pipe(
        tap(updated => {
          this._tasks.update(list =>
            list.map(t => t.id === id ? updated : t)
          );
        }),
        catchError((err: HttpErrorResponse) => {
          this._error.set(`Erreur mise à jour : ${err.message}`);
          return throwError(() => err);
        })
      )
      .subscribe();
  }

  // ─ DELETE 
  deleteTask(id: number) {
    // Optimistic update — on supprime localement immédiatement
    this._tasks.update(list => list.filter(t => t.id !== id));

    this.http.delete(`${this.API}/${id}`)
      .pipe(
        catchError((err: HttpErrorResponse) => {
          // Si erreur — on recharge pour resynchroniser
          this.loadTasks();
          this._error.set(`Erreur suppression : ${err.message}`);
          return throwError(() => err);
        })
      )
      .subscribe();
  }

  clearError() {
    this._error.set(null);
  }
}
