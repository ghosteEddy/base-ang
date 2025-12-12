import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card',
  templateUrl: './card.html',
  styleUrl: './card.css',
  standalone: true,
  imports: [CommonModule]
})
export class Card {
  title = input<string>();
  subtitle = input<string>();
  imageUrl = input<string>();
  imageAlt = input<string>('');
}
