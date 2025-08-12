import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../core/services/auth';
import { User } from '../../shared/models/user';

interface MenuItem {
  label: string;
  route: string;
  icon: string;
  roles?: string[];
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'
})
export class Sidebar implements OnInit{
  currentUser: User | null = null;

  menuItems: MenuItem[] = [
    {
      label: 'Dashboard',
      route: '/dashboard',
      icon: 'fas fa-tachometer-alt'
    },
    {
      label: 'Users',
      route: '/users',
      icon: 'fas fa-users',
      roles: ['Super Admin']
    },
    {
      label: 'Products',
      route: '/products',
      icon: 'fas fa-box',
      roles: ['Super Admin']
    },
    {
      label: 'Orders',
      route: '/orders',
      icon: 'fas fa-shopping-cart'
    }
  ];

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
  }

  get visibleMenuItems(): MenuItem[] {
    if (!this.currentUser) return [];

    return this.menuItems.filter(item => {
      if (!item.roles) return true;
      return item.roles.includes(this.currentUser!.role);
    });
  }

}
