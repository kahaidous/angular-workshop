import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-binding',
  imports: [FormsModule],
  templateUrl: './binding.html',
  styleUrl: './binding.css',
})
export class Binding {
  // ── Property binding ──
  inputValue = 'Valeur initiale depuis TS (Class Binding)';
  isDisabled = true;
  isSelected = false;
  imageUrl = 'https://angular.dev/assets/images/press-kit/angular_icon_gradient.gif';
  imageAlt = 'Angular Logo';
  textColor = '#EC4899';
  fontSize = '18px';
  colors = ['#EC4899', '#8B5CF6', '#10B981', '#F59E0B', '#3B82F6'];

  // ── Event binding ──
  clickCount = 0;
  typedText = '';
  enterMessage = '';

  // ── Two-way binding ──
  taskName = '';

  // ── Methods ──
  onButtonClick() {
    this.clickCount++;
  }

  onInput(event: Event) {
    // $event est l'événement DOM natif
    // on cast en HTMLInputElement pour accéder à .value
    this.typedText = (event.target as HTMLInputElement).value;
  }

  onEnterPress() {
    this.enterMessage = `✅ Entrée pressée à ${new Date().toLocaleTimeString()}`;
  }

}
