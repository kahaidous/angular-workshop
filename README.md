# 🅰️ Angular 21 Workshop — Task Manager

> **Build modern. Ship faster. With Angular.**
> A full-stack Task Manager built with **Angular 21** + **Spring Boot 4.0.6**

---

## 📋 Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Backend — Spring Boot](#backend--spring-boot)
- [Frontend — Angular 21](#frontend--angular-21)
- [Angular Concepts Covered](#angular-concepts-covered)
- [API Reference](#api-reference)

---

## Overview

This project was built during the **Angular 21 Workshop**. It covers modern Angular concepts from the ground up, progressively building toward a fully functional full-stack Task Manager application connected to a Spring Boot REST API.

```
Angular 21 (Frontend)  ←→  Spring Boot 4 (Backend)
     localhost:4200              localhost:8080
```

---

## Tech Stack

### Frontend
| Tech | Version | Role |
|---|---|---|
| Angular | 21 | Frontend framework |
| Tailwind CSS | 4 | Styling |
| TypeScript | 5+ | Language |
| RxJS | 7+ | Async / HTTP |

### Backend
| Tech | Version | Role |
|---|---|---|
| Spring Boot | 4.x | REST API |
| Spring Data JPA | 4.x | Database access |
| H2 | In-memory | Database (dev) |

---

## Project Structure

```
task-manager/
│
├── 📁 src/app/
│   │
│   ├── 📁 draft/                         ← Workshop examples
│   │   ├── 01-interpolation/             ← {{ }} syntax
│   │   ├── 02-bindings/                  ← [], (), [()]
│   │   ├── 03-signals/                   ← signal, computed, effect
│   │   ├── 04-control-flow/              ← @if @for @switch @defer
│   │   ├── 05-input-output/              ← input() output()
│   │   ├── 06-services/                  ← inject() + services
│   │   └── 07-http/                      ← HttpClient + toSignal()
│   │
│   ├── 📁 shared/
│   │   └── models/
│   │       └── task.model.ts             ← Task, TaskStatus, TaskPriority
│   │
│   ├── 📁 features/
│   │   └── tasks/
│   │       ├── task-list/                ← Main list component
│   │       ├── task-card/                ← Single task (input/output)
│   │       ├── task-form/                ← Reactive Form
│   │       └── task.service.ts           ← HTTP + Signals
│   │
│   ├── app.component.ts                  ← Workshop navigation menu
│   └── app.routes.ts                     ← Routing config
│
└── 📁 backend/                           ← Spring Boot project
    └── src/main/java/
        ├── entity/                       ← Task, TaskStatus, TaskPriority
        ├── repository/                   ← TaskRepository
        ├── service/                      ← TaskService
        ├── controller/                   ← TaskController
        └── TaskManagerBackendApplication.java       ← Sample data on startup
```

---

## Getting Started

### Prerequisites

| Tool | Version |
|---|---|
| Node.js | 20+ |
| npm | 10+ |
| Angular CLI | 21+ |
| Java | 17+ |
| Maven | 3.8+ |

---

## Backend — Spring Boot

### Run the backend

```bash
cd backend
./mvnw spring-boot:run
```

The API will start on `http://localhost:8080`

### Database console (H2)

```
URL   : http://localhost:8080/h2-console
JDBC  : jdbc:h2:mem:taskdb
User  : sa
Pass  : (empty)
```

### Sample data

On startup, **5 sample tasks** are automatically created in `TaskManagerBackendApplication.java` :

| Title | Status | Priority |
|---|---|---|
| Setup Angular project | DONE | HIGH |
| Créer le TaskService | IN_PROGRESS | HIGH |
| Construire le formulaire | TODO | MEDIUM |
| Configurer le routing | TODO | MEDIUM |
| Ecrire les tests | TODO | LOW |

### application.properties

```properties
spring.datasource.url=jdbc:h2:mem:taskdb
spring.h2.console.enabled=true
server.port=8080
```

---

## Frontend — Angular 21

### Install dependencies

```bash
cd task-manager
npm install
```

### Run the frontend

```bash
ng serve
```

Open `http://localhost:4200`

---

## Angular Concepts Covered

### 01 — Interpolation `{{ }}`
```typescript
title = 'Task Manager';
// Template : {{ title }} {{ title.toUpperCase() }} {{ 2 + 2 }}
```

### 02 — Bindings
```html
[value]="title"           <!-- Property binding : TS → HTML -->
(click)="onClick()"       <!-- Event binding    : HTML → TS -->
[(ngModel)]="taskName"    <!-- Two-way binding  : HTML ↔ TS -->
```

### 03 — Signals
```typescript
count     = signal(0);
doubled   = computed(() => this.count() * 2);
effect(() => console.log('changed:', this.count()));

// Modify
count.set(5);
count.update(v => v + 1);
```

### 04 — Control Flow
```html
@if (tasks().length > 0) { ... } @else { ... }

@for (task of tasks(); track task.id) {
  {{ task.title }}
} @empty {
  <p>No tasks</p>
}

@switch (task.status) {
  @case ('TODO')        { <span>Todo</span>        }
  @case ('IN_PROGRESS') { <span>In Progress</span> }
  @case ('DONE')        { <span>Done</span>        }
}
```

### 05 — input() / output()
```typescript
// Child component
task       = input.required<Task>();   // receives data from parent
showActions = input<boolean>(true);    // optional with default
onDelete   = output<number>();         // emits event to parent
onToggle   = output<number>();
```

```html
<!-- Parent template -->
<app-task-card
  [task]="task"
  (onDelete)="deleteTask($event)"
  (onToggle)="toggleTask($event)"
/>
```

### 06 — Services + inject()
```typescript
@Injectable({ providedIn: 'root' })
export class TaskService {
  private _tasks = signal<Task[]>([]);
  readonly tasks = this._tasks.asReadonly();   // read-only for components
}

// In any component — no constructor needed
taskService = inject(TaskService);
```

### 07 — HttpClient + toSignal()
```typescript
private http = inject(HttpClient);

loadTasks() {
  this.http.get<Task[]>('/api/tasks')
    .pipe(
      tap(tasks => this._tasks.set(tasks)),
      catchError(err => { ... })
    )
    .subscribe();
}
```

---

## API Reference

Base URL : `http://localhost:8080/api`

| Method | Endpoint | Description | Body |
|---|---|---|---|
| `GET` | `/tasks` | Get all tasks | — |
| `GET` | `/tasks/{id}` | Get task by id | — |
| `POST` | `/tasks` | Create a task | `Task` |
| `PUT` | `/tasks/{id}` | Update a task | `Task` |
| `DELETE` | `/tasks/{id}` | Delete a task | — |

### Task object

```json
{
  "id": 1,
  "title": "Setup Angular project",
  "description": "ng new + Tailwind CSS",
  "status": "DONE",
  "priority": "HIGH",
  "createdAt": "2026-05-20T10:00:00"
}
```

### TaskStatus values
```
TODO | IN_PROGRESS | DONE
```

### TaskPriority values
```
LOW | MEDIUM | HIGH
```

### Example requests

```bash
# Get all tasks
curl http://localhost:8080/api/tasks

# Create a task
curl -X POST http://localhost:8080/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"New task","priority":"HIGH"}'

# Update a task
curl -X PUT http://localhost:8080/api/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"status":"IN_PROGRESS"}'

# Delete a task
curl -X DELETE http://localhost:8080/api/tasks/1
```

---

## CORS Configuration

The backend is configured to accept requests from `http://localhost:4200` via `@CrossOrigin` on the controller.

For a global configuration, add this to your Spring Boot app :

```java
@Configuration
public class CorsConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
            .allowedOrigins("http://localhost:4200")
            .allowedMethods("GET", "POST", "PUT", "DELETE")
            .allowedHeaders("*");
    }
}
```

---

> Built with ❤️ during the Angular 21 Workshop by Pr.AHAIDOUS
> **angular.dev** | **start.spring.io**
