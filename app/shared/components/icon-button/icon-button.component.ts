import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-icon-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button
      class="icon-btn"
      [ngClass]="'variant-' + variant"
      [attr.title]="title"
      type="button">
      <i [class]="icon"></i>
    </button>
  `,
  styles: [`
    .icon-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      border-radius: var(--radius-md);
      border: 1px solid var(--color-border);
      background: var(--color-card-bg);
      color: var(--color-text-secondary);
      transition: all 0.15s ease;
      cursor: pointer;

      &:hover {
        background: #F1F5F9;
        color: var(--color-text-primary);
      }

      i {
        font-size: 16px;
      }
    }

    .variant-ghost {
      border: none;
      background: transparent;
    }

    .variant-primary {
      background: var(--color-primary);
      border-color: var(--color-primary);
      color: white;

      &:hover {
        background: var(--color-primary-dark);
        color: white;
      }
    }
  `]
})
export class IconButtonComponent {
  @Input() icon = 'fa-solid fa-circle';
  @Input() variant: 'default' | 'ghost' | 'primary' = 'default';
  @Input() title = '';
}
