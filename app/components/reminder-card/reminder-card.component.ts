import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-reminder-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="reminder-card">
      <h3>{{ title }}</h3>
      <p>{{ message }}</p>
      <button class="btn-reminder" type="button">
        {{ buttonText }}
        <img src="/assets/images/I5956_79169_29_15537_187_22081.svg" alt="Bell">
      </button>
    </div>
  `,
  styles: [`
    .reminder-card {
      width: 557px;
      max-width: 100%;
      background: #fcfcfc;
      border: 1px solid rgba(0,0,0,0.05);
      border-radius: 12px;
      padding: 36px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .reminder-card h3 {
      font-size: 16px;
      color: var(--color-text-secondary);
      margin: 0;
      font-weight: 600;
    }

    .reminder-card p {
      color: var(--color-text-primary);
      line-height: 1.5;
      margin: 0;
      font-size: 14px;
    }

    .btn-reminder {
      display: flex;
      align-items: center;
      gap: 8px;
      color: var(--color-primary);
      border: 2px solid var(--color-primary);
      border-radius: 4px;
      padding: 8px 12px;
      width: fit-content;
      font-weight: 600;
      font-size: 14px;
      cursor: pointer;
      background: transparent;
    }

    .btn-reminder img {
      width: 18px;
      height: 18px;
    }
  `]
})
export class ReminderCardComponent {
  @Input() title = 'Recordatorio';
  @Input() message = '';
  @Input() buttonText = 'Enviar recordatorio';
}
