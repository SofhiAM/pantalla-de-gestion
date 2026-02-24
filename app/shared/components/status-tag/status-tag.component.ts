import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type StatusType = 'active' | 'signed' | 'pending' | 'in-progress' | 'completed';

@Component({
  selector: 'app-status-tag',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="status-badge" [ngClass]="badgeClass">
      <span>{{ label }}</span>
    </div>
  `,
  styles: [`
    .status-badge {
      padding: 2px 8px;
      border-radius: 4px;
      font-size: 12px;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
    }

    .status-badge.active {
      background-color: rgba(189, 245, 207, 0.2);
      color: var(--color-success);
      border: 0.5px solid var(--color-success);
    }

    .status-badge.signed {
      background-color: rgba(189, 245, 207, 0.2);
      color: var(--color-success);
      border: 0.5px solid var(--color-success);
    }

    .status-badge.pending {
      background-color: rgba(246, 236, 230, 0.2);
      color: var(--color-pending);
      border: 0.5px solid var(--color-pending);
    }

    .status-badge.progress {
      background-color: rgba(20, 125, 255, 0.05);
      color: var(--color-accent-blue);
      border: 0.5px solid var(--color-accent-blue);
    }

    .status-badge.completed {
      background-color: rgba(189, 245, 207, 0.2);
      color: var(--color-success);
      border: 0.5px solid var(--color-success);
    }
  `]
})
export class StatusTagComponent {
  @Input() status: StatusType = 'active';
  @Input() label = '';

  get badgeClass(): string {
    return this.status === 'in-progress' ? 'progress' : this.status;
  }
}
