import { Component } from '@angular/core';

@Component({
  selector: 'app-interpolation',
  imports: [],
  templateUrl: './interpolation.html',
  styleUrl: './interpolation.css',
})
export class Interpolation {
  // ── Variables simples ──
  title = 'Task Manager';
  author = 'Angular 21';
  version = 21;
  isProduction = false;
  taskCount = 3;

  // ── Objet ──
  user = {
    name: 'Student Doe',
    email: 'student@school.com',
    role: 'Admin',
  };

  // ── Tableau ──
  tasks = [
    'Créer le projet Angular',
    'Configurer Tailwind',
    'Connecter Spring Boot',
  ];

  // ── Méthodes ──
  getGreeting(): string {
    const hour = new Date().getHours();
    if (hour < 12) return '🌅 Bonjour !';
    if (hour < 18) return '☀️ Bon après-midi !';
    return '🌙 Bonsoir !';
  }

  getStatus(): string {
    return this.taskCount > 0
      ? `📋 ${this.taskCount} tâche(s) en cours`
      : '✅ Tout est terminé !';
  }

  getCurrentDate(): string {
    return new Date().toLocaleDateString('fr-FR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }
}
