import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InterviewService } from '../../services/interview.service';

@Component({
  selector: 'app-add-interview',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-interview.component.html',
  styles: [
    `
      .form-control {
        border-radius: 10px;
        border: 1px solid rgba(255, 255, 255, 0.3);
        background: rgba(255, 255, 255, 0.1);
        color: #fff;
        padding: 10px;
      }
      .form-control:focus {
        background: rgba(255, 255, 255, 0.2);
        border-color: #00d4ff;
        box-shadow: 0 0 10px rgba(0, 212, 255, 0.5);
      }
      .form-control.is-invalid {
        border-color: #ff6b6b;
      }
      .form-label {
        color: #fff;
        font-weight: 500;
      }
      .btn-primary {
        background: linear-gradient(45deg, #00d4ff, #0099cc);
        border: none;
        border-radius: 10px;
        padding: 12px;
        font-weight: 600;
        transition: all 0.3s ease;
      }
      .btn-primary:hover {
        background: linear-gradient(45deg, #0099cc, #00d4ff);
        transform: translateY(-2px);
        box-shadow: 0 8px 20px rgba(0, 212, 255, 0.4);
      }
      .pulse-btn {
        animation: pulse 2s infinite;
      }
      @keyframes pulse {
        0% {
          box-shadow: 0 0 0 0 rgba(0, 212, 255, 0.7);
        }
        70% {
          box-shadow: 0 0 0 10px rgba(0, 212, 255, 0);
        }
        100% {
          box-shadow: 0 0 0 0 rgba(0, 212, 255, 0);
        }
      }
    `,
  ],
})
export class AddInterviewComponent {
  company = '';
  role = '';
  date = '';
  status = 'Applied';
  submitted = false;

  constructor(private service: InterviewService) {}

  save() {
    this.submitted = true;
    if (!this.isFormValid()) return;

    this.service.add({
      id: Date.now(),
      company: this.company,
      role: this.role,
      date: this.date,
      status: this.status,
    });

    this.resetForm();
    alert('Interview Added Successfully!');
  }

  isFormValid(): boolean {
    return !!this.company && !!this.role && !!this.date;
  }

  private resetForm() {
    this.company = this.role = this.date = '';
    this.status = 'Applied';
    this.submitted = false;
  }
}
