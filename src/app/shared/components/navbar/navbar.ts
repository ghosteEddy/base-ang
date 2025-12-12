import { Component, OnInit } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { Menubar } from 'primeng/menubar';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
  imports: [Menubar]
})
export class Navbar implements OnInit {
  items: MenuItem[] = [];

  ngOnInit() {
    this.items = [
      {
        label: 'Home',
        icon: 'pi pi-home',
        routerLink: '/'
      },
      {
        label: 'Demo',
        icon: 'pi pi-flask',
        routerLink: '/demo'
      },
      {
        label: 'Translation',
        icon: 'pi pi-language',
        routerLink: '/demo-translation'
      },
      {
        label: 'Showcase',
        icon: 'pi pi-th-large',
        routerLink: '/showcase'
      }
    ];
  }
}
