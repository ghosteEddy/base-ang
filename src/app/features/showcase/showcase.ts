import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-showcase',
  templateUrl: './showcase.html',
  styleUrl: './showcase.css',
  imports: [ButtonModule, CardModule]
})
export class Showcase {
  components = [
    { name: 'Menubar', description: 'Horizontal navigation menu', module: 'primeng/menubar' },
    { name: 'ConfirmDialog', description: 'Confirmation dialog overlay', module: 'primeng/confirmdialog' },
    { name: 'Button', description: 'Standard button component', module: 'primeng/button' },
    { name: 'Card', description: 'Container with header and content', module: 'primeng/card' }
  ];
}
