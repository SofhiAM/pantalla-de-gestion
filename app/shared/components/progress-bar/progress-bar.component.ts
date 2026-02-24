import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-progress-bar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="progress-container">
      <div class="progress-bar">
        <div
          class="progress-fill"
          [ngClass]="fillClass"
          [style.width.%]="percentage">
        </div>
      </div>
      <span class="progress-text">{{ percentage }}%</span>
    </div>
  `,
  styles: [`
    .progress-container {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .progress-bar {
      flex: 1;
      height: 8px;
      background-color: #E2E8F0;
      border-radius: var(--radius-full);
      overflow: hidden;
    }

    .progress-fill {
      height: 100%;
      border-radius: var(--radius-full);
      transition: width 0.3s ease;
    }

    .fill-blue {
      background-color: var(--color-status-in-progress);
    }

    .fill-green {
      background-color: var(--color-status-completed);
    }

    .progress-text {
      font-size: 13px;
      font-weight: 500;
      color: var(--color-text-secondary);
      min-width: 36px;
      text-align: right;
    }
  `]
})
export class ProgressBarComponent {
  @Input() value = 0;
  @Input() max = 100;

  get percentage(): number {
    return Math.round((this.value / this.max) * 100);
  }

  get fillClass(): string {
    return this.percentage >= 100 ? 'fill-green' : 'fill-blue';
  }
}
