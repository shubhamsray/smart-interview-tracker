import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AddInterviewComponent } from './components/add-interview/add-interview.component';
import { InterviewListComponent } from './components/interview-list/interview-list.component';
import { InterviewService } from './services/interview.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, AddInterviewComponent, InterviewListComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit {
  stats$!: Observable<{ label: string; value: number }[]>;

  constructor(private service: InterviewService) {}

  ngOnInit() {
    this.stats$ = this.service.getStatsObservable();
  }
}
