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
        label: 'Features',
        icon: 'pi pi-star',
        items: [
          {
            label: 'Dashboard',
            icon: 'pi pi-chart-bar',
            routerLink: '/dashboard'
          },
          {
            label: 'Settings',
            icon: 'pi pi-cog',
            routerLink: '/settings'
          }
        ]
      },
      {
        label: 'Test',
        icon: 'pi pi-flask',
        routerLink: '/test'
      }
    ];
  }
}
