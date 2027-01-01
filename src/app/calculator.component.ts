import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HistoryComponent } from './history.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, HistoryComponent],
  template: `
    <h2>Calculator</h2>

    <input [(ngModel)]="variable1" placeholder="Variable 1" aria-label="Variable 1" inputmode="decimal">
    <input [(ngModel)]="operator" placeholder="Operator (+ - * /)" aria-label="Operator">
    <input [(ngModel)]="variable2" placeholder="Variable 2" aria-label="Variable 2" inputmode="decimal">
    <button (click)="calculate()">Calculate</button>

    <p class="error" role="alert">{{ error }}</p>

    <app-history [items]="history"></app-history>
  `,
  styles: [`
    :host { display: block; max-width: 420px; margin: 2rem auto; font-family: sans-serif; }
    input, button { display: block; box-sizing: border-box; width: 100%; margin-bottom: 8px; padding: 8px; font-size: 1rem; }
    .error { color: #b00020; }
  `]
})
export class CalculatorComponent {
  variable1 = '';
  operator = '';
  variable2 = '';
  error = '';
  history: string[] = [];

  calculate(): void {
    this.error = '';
    const a = Number(this.variable1);
    const b = Number(this.variable2);
    const op = this.operator.trim();

    if (!this.variable1.trim() || !this.variable2.trim() || !Number.isFinite(a) || !Number.isFinite(b)) {
      this.error = 'Enter a number in both variable boxes.';
      return;
    }

    let result: number;
    switch (op) {
      case '+': result = a + b; break;
      case '-': result = a - b; break;
      case '*': result = a * b; break;
      case '/':
        if (b === 0) {
          this.error = 'Cannot divide by zero.';
          return;
        }
        result = a / b;
        break;
      default:
        this.error = 'Operator must be +, -, * or /.';
        return;
    }

    const shown = Number(result.toPrecision(12));

    this.history = [`${a} ${op} ${b} = ${shown}`, ...this.history];
  }
}
