import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-info-chip',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span class="info-chip">
      <i [class]="'fa-solid ' + icon" [style.color]="iconColor"></i>
      <span class="chip-label">{{ label }}:</span>
      <span class="chip-value">{{ value }}</span>
    </span>
  `,
  styles: [`
    .info-chip {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 12px;
      background-color: #F8FAFC;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-full);
      font-size: 12px;
      color: var(--color-text-secondary);
      white-space: nowrap;

      i {
        font-size: 12px;
      }

      .chip-label {
        font-weight: 500;
      }

      .chip-value {
        font-weight: 600;
        color: var(--color-text-primary);
      }
    }
  `]
})
export class InfoChipComponent {
  @Input() icon = 'fa-circle';
  @Input() label = '';
  @Input() value: string | number = '';
  @Input() iconColor = '#64748B';
}
