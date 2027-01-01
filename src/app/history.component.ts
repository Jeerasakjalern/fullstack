import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-history',
  standalone: true,
  template: `
    <h3>History</h3>
    <ul>
      @for (item of items; track $index) {
        <li>{{ item }}</li>
      } @empty {
        <li>No results yet.</li>
      }
    </ul>
  `
})
export class HistoryComponent {
  @Input() items: string[] = [];
}
