import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InterviewService } from '../../services/interview.service';
import { Interview } from '../../models/interview.model';

@Component({
  selector: 'app-interview-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './interview-list.component.html',
  styles: [
    `
      .table {
        border-radius: 10px;
        overflow: hidden;
        background: rgba(255, 255, 255, 0.1);
      }
      .table-dark th {
        background: rgba(0, 0, 0, 0.5);
        border: none;
      }
      .status-badge {
        font-size: 0.8rem;
        padding: 6px 10px;
        border-radius: 20px;
      }
      .btn-outline-warning {
        border-color: #ffc107;
        color: #ffc107;
      }
      .btn-outline-warning:hover {
        background-color: #ffc107;
        color: #000;
      }
      .btn-outline-danger {
        border-color: #dc3545;
        color: #dc3545;
      }
      .btn-outline-danger:hover {
        background-color: #dc3545;
        color: #fff;
      }
      .edit-form {
        width: 100%;
      }
      .fade-in {
        animation: fade 0.5s ease-in;
      }
      @keyframes fade {
        from {
          opacity: 0;
          transform: translateY(5px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
    `,
  ],
})
export class InterviewListComponent implements OnInit {
  interviews: Interview[] = [];
  filteredInterviews: Interview[] = [];
  paginatedInterviews: Interview[] = [];
  search = '';
  filterStatus = '';
  currentPage = 1;
  itemsPerPage = 5;
  totalPages = 1;

  constructor(private service: InterviewService) {}

  ngOnInit() {
    this.load();
    this.service.getStatsObservable().subscribe(() => this.load());
  }

  load() {
    this.interviews = this.service.getAll();
    this.applyFilters();
  }

  applyFilters() {
    this.filteredInterviews = this.interviews.filter(
      (i) =>
        (this.search === '' ||
          i.company.toLowerCase().includes(this.search.toLowerCase()) ||
          i.role.toLowerCase().includes(this.search.toLowerCase())) &&
        (this.filterStatus === '' || i.status === this.filterStatus)
    );
    this.currentPage = 1;
    this.paginate();
  }

  paginate() {
    this.totalPages = Math.ceil(
      this.filteredInterviews.length / this.itemsPerPage
    );
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    this.paginatedInterviews = this.filteredInterviews.slice(start, end);
  }

  prevPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.paginate();
    }
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.paginate();
    }
  }

  startEdit(interview: Interview) {
    interview.backup = { ...interview }; // clone
    interview.editing = true;
  }

  saveEdit(interview: Interview) {
    delete interview.backup;
    interview.editing = false;
    this.service.update(interview);
    this.load();
  }

  cancelEdit(interview: Interview) {
    Object.assign(interview, interview.backup); // restore
    delete interview.backup;
    interview.editing = false;
  }

  delete(id: number) {
    if (confirm('Are you sure you want to delete this interview?')) {
      this.service.delete(id);
      this.load();
    }
  }

  clearAll() {
    if (confirm('Are you sure you want to clear all interviews?')) {
      this.service.clearAll();
      this.load();
    }
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'Applied':
        return 'bg-secondary';
      case 'Interview':
        return 'bg-info';
      case 'Selected':
        return 'bg-success';
      case 'Rejected':
        return 'bg-danger';
      default:
        return 'bg-light';
    }
  }

  trackById(index: number, item: Interview): number {
    return item.id;
  }
}
