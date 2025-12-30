import { Injectable } from '@angular/core';
import { Interview } from '../models/interview.model';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class InterviewService {
  private key = 'interviews';
  private statsSubject = new BehaviorSubject<
    { label: string; value: number }[]
  >([]);
  private stats$ = this.statsSubject.asObservable();

  getAll(): Interview[] {
    return JSON.parse(localStorage.getItem(this.key) || '[]');
  }

  add(interview: Interview) {
    const data = this.getAll();
    data.push(interview);
    localStorage.setItem(this.key, JSON.stringify(data));
    this.updateStats();
  }

  update(interview: Interview) {
    const data = this.getAll().map((i) =>
      i.id === interview.id ? interview : i
    );
    localStorage.setItem(this.key, JSON.stringify(data));
    this.updateStats();
  }

  delete(id: number) {
    const data = this.getAll().filter((i) => i.id !== id);
    localStorage.setItem(this.key, JSON.stringify(data));
    this.updateStats();
  }

  clearAll() {
    localStorage.removeItem(this.key);
    this.updateStats();
  }

  getStatsObservable(): Observable<{ label: string; value: number }[]> {
    this.updateStats();
    return this.stats$;
  }

  private updateStats() {
    const data = this.getAll();
    const stats = [
      { label: 'Total', value: data.length },
      {
        label: 'Interview',
        value: data.filter((i) => i.status === 'Interview').length,
      },
      {
        label: 'Selected',
        value: data.filter((i) => i.status === 'Selected').length,
      },
      {
        label: 'Rejected',
        value: data.filter((i) => i.status === 'Rejected').length,
      },
    ];
    this.statsSubject.next(stats);
  }
}
