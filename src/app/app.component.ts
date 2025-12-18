import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,   // REQUIRED for @if, @for, bindings
    RouterOutlet
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {

  title = 'my-app';

  // Table headers
  columns = [
    'Employee ID',
    'Employee Name',
    'Leave Type',
    'Opening Balance',
    'Balance',
    'Used'
  ];

  // Mock leave data (for UI & mentor demo)
  leaveData = [
    {
      employeeId: 'EMP001',
      employeeName: 'Sarah Johnson',
      leaveType: 'Annual Leave',
      openingBalance: 20,
      balance: 15,
      used: 5
    },
    {
      employeeId: 'EMP002',
      employeeName: 'Michael Chen',
      leaveType: 'Sick Leave',
      openingBalance: 12,
      balance: 9,
      used: 3
    },
    {
      employeeId: 'EMP003',
      employeeName: 'Emily Rodriguez',
      leaveType: 'Annual Leave',
      openingBalance: 20,
      balance: 13,
      used: 7
    },
    {
      employeeId: 'EMP004',
      employeeName: 'James Wilson',
      leaveType: 'Personal Leave',
      openingBalance: 5,
      balance: 4,
      used: 1
    },
    {
      employeeId: 'EMP005',
      employeeName: 'Aisha Khan',
      leaveType: 'Annual Leave',
      openingBalance: 18,
      balance: 10,
      used: 8
    },
    {
      employeeId: 'EMP006',
      employeeName: 'Daniel Park',
      leaveType: 'Sick Leave',
      openingBalance: 10,
      balance: 6,
      used: 4
    },
    {
      employeeId: 'EMP007',
      employeeName: 'Olivia Brown',
      leaveType: 'Maternity Leave',
      openingBalance: 90,
      balance: 60,
      used: 30
    },
    {
      employeeId: 'EMP008',
      employeeName: 'Rahul Mehta',
      leaveType: 'Casual Leave',
      openingBalance: 8,
      balance: 5,
      used: 3
    }
  ];

  // Pagination data
  totalItems = 12;
  currentPage = 1;
  totalPages = 2;
  pages = [1, 2];

  // Pagination handler
  setCurrentPage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }
}

