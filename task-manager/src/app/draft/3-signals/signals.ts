import { Component, computed, effect, signal } from '@angular/core';

@Component({
  selector: 'app-signals',
  imports: [],
  templateUrl: './signals.html',
  styleUrl: './signals.css',
})
export class Signals {
  // ── 1. signal() basique ──
  count = signal(0);

  increment() { this.count.update(v => v + 1); }
  decrement() { this.count.update(v => v - 1); }
  reset()     { this.count.set(0); }

  // ── 2. computed() ──
  doubled    = computed(() => this.count() * 2);
  squared    = computed(() => this.count() ** 2);
  isPositive = computed(() => this.count() > 0);
  label      = computed(() =>
    this.count() > 10 ? '🔥 Haut'   :
    this.count() > 0  ? '👍 Normal'  : '❄️ Bas'
  );

  // ── 3. effect() ──
  effectLogs = signal<string[]>([]);

  constructor() {
    effect(() => {
      const val = this.count();
      const status =
        val > 0 ? 'positif' :
        val < 0 ? 'négatif' : 'zéro';

      const log = `→ count = ${val} (${status}) [${new Date().toLocaleTimeString()}]`;

      // On ajoute le log sans muter le tableau
      this.effectLogs.update(logs => [...logs.slice(-6), log]);

      // Aussi dans la vraie console
      console.log('count changed:', val);
    });
  }

  // ── 4. signal<T[]>() — tableaux ──
  newItem = '';
  private nextId = 1;

  items = signal<{ id: number; label: string; done: boolean }[]>([
    { id: 1, label: 'Apprendre les signals', done: true },
    { id: 2, label: 'Comprendre computed()', done: false },
    { id: 3, label: 'Maîtriser effect()', done: false },
    { id: 4, label: 'Utiliser signal<T[]>()', done: false }

  ]);

  evenCount = computed(() => this.items().filter((_, i) => i % 2 === 0).length);
  oddCount  = computed(() => this.items().filter((_, i) => i % 2 !== 0).length);

  addItem() {
    //if (!this.newItem.trim()) return;
    this.items.update(list => [
      ...list,
      { id: ++this.nextId, label: this.newItem.trim(), done: false }
    ]);
    this.newItem = '';
  }

  toggleItem(id: number) {
    this.items.update(list =>
      list.map(item =>
        item.id === id ? { ...item, done: !item.done } : item
      )
    );
  }

  removeItem(id: number) {
    this.items.update(list => list.filter(item => item.id !== id));
  }
}
