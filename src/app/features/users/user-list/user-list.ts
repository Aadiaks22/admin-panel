import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { Subject, takeUntil, debounceTime, distinctUntilChanged, Observable } from 'rxjs';

import { UserService } from '../../../core/services/user';
import { User, UserListParams, EastmanSolarDashboardV2Data} from '../../../shared/models/user';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, ReactiveFormsModule],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css'
})


export class UserList implements OnInit, OnDestroy {
  users: User[] = [];
  userStats: any = null;
  filterForm: FormGroup;
  selectedUsers: number[] = [];
  errorMessage = '';
  successMessage = '';


  //loading$ = this.userService.loading$;
  loading$: Observable<boolean>;

  private destroy$ = new Subject<void>();
  UserHttpService: any;
  cdr: any;
  constructor(
    private userService: UserService,
    private fb: FormBuilder
  ) {
    this.loading$ = this.userService.loading$;

    this.filterForm = this.fb.group({
      search: [''],
      role: [''],
      status: ['']
    });
  }

  ngOnInit(): void {
    this.loadUsers();
    this.loadUserStats();
    this.setupFilterSubscription();
    this.loadSolarDashboardData();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private setupFilterSubscription(): void {
    this.filterForm.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        takeUntil(this.destroy$)
      )
      .subscribe(() => {
        this.loadUsers();
      });
  }

  loadSolarDashboardData(): void {
    const sub = this.userService.getSolarDashboardData$().subscribe({
      next: (data) => {
        console.log(data);
      },
      error: (err) => {
        console.error('Error loading solar dashboard:', err);
      },
    });
  }

  loadUsers(): void {
    const filters: UserListParams = this.filterForm.value;

    this.userService.getAllUsers(filters)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          if (response.success && Array.isArray(response.data)) {
            this.users = response.data;
          }
        },
        error: (error) => {
          this.setError('Failed to load users');
        }
      });
  }

  loadUserStats(): void {
    this.userService.getUserStats()
      .pipe(takeUntil(this.destroy$))
      .subscribe(stats => {
        this.userStats = stats;
      });
  }

  clearFilters(): void {
    this.filterForm.reset();
  }

  // Selection methods
  toggleSelection(userId: number): void {
    const index = this.selectedUsers.indexOf(userId);
    if (index > -1) {
      this.selectedUsers.splice(index, 1);
    } else {
      this.selectedUsers.push(userId);
    }
  }

  toggleSelectAll(): void {
    if (this.isAllSelected()) {
      this.selectedUsers = [];
    } else {
      this.selectedUsers = this.users.map(user => user.id);
    }
  }

  isSelected(userId: number): boolean {
    return this.selectedUsers.includes(userId);
  }

  isAllSelected(): boolean {
    return this.users.length > 0 && this.selectedUsers.length === this.users.length;
  }

  isIndeterminate(): boolean {
    return this.selectedUsers.length > 0 && !this.isAllSelected();
  }

  // User operations
  deleteUser(userId: number): void {
    if (confirm('Are you sure you want to delete this user?')) {
      this.userService.deleteUser(userId)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: (response) => {
            if (response.success) {
              this.setSuccess(response.message);
              this.loadUsers();
              this.loadUserStats();
            }
          },
          error: (error) => {
            this.setError(error.message || 'Failed to delete user');
          }
        });
    }
  }

  // deleteSelectedUsers(): void {
  //   if (this.selectedUsers.length === 0) {
  //     this.setError('No users selected for deletion');
  //     return;
  //   }
  //   if (confirm('Are you sure you want to delete selected users?')) {
  //     this.userService.deleteUsers(this.selectedUsers)
  //       .pipe(takeUntil(this.destroy$))
  //       .subscribe({
  //         next: (response) => {
  //           if (response.success) {
  //             this.setSuccess(response.message);
  //             this.loadUsers();
  //             this.loadUserStats();
  //             this.selectedUsers = [];
  //           }
  //         },
  //         error: (error) => {
  //           this.setError(error.message || 'Failed to delete selected users');
  //         }
  //       });
  //   }
  // }
  private setError(message: string): void {
    this.errorMessage = message;
    this.successMessage = '';
  }
  private setSuccess(message: string): void {
    this.successMessage = message;
    this.errorMessage = '';
  }
  getRoleLabel(role: string): string {
    switch (role) {
      case 'Super Admin':
        return 'Super Admin';
      case 'Service Engineer':
        return 'Service Engineer';
      default:
        return 'Unknown Role';
    }
  }
  getStatusLabel(status: string): string {
    switch (status) {
      case 'Active':
        return 'Active';
      case 'Inactive':
        return 'Inactive';
      default:
        return 'Unknown Status';
    }
  }
  clearSuccess() {
    throw new Error('Method not implemented.');
  }
  clearError() {
    throw new Error('Method not implemented.');
  }
}

