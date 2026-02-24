import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-process-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="page-title-section">
      <div class="title-row">
        <div class="title-group">
          <h1>{{ title }}</h1>
          <div class="status-badge active">
            <span>ACTIVO</span>
          </div>
        </div>
        <div class="deadline-alert" *ngIf="expirationDays > 0">
          <img src="/assets/images/I5956_78135_31_16657_210_24760.svg" alt="Clock">
          <span>Vencimiento del proceso: {{ expirationDays }} Días</span>
        </div>
        <div class="action-buttons">
          <button class="btn-icon" title="Enviar">
            <img src="/assets/images/I5956_78138_4685_102462.svg" alt="Send">
          </button>
          <button class="btn-icon" title="Notificaciones">
            <img src="/assets/images/I5956_78140_189_22232.svg" alt="Notify">
          </button>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .page-title-section {
      margin-bottom: 20px;
    }

    .title-row {
      display: flex;
      align-items: center;
      gap: 40px;
    }

    .title-group {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    h1 {
      font-size: 20px;
      font-weight: 600;
      color: var(--color-warning);
    }

    .status-badge {
      padding: 2px 8px;
      border-radius: 4px;
      font-size: 12px;
      font-weight: 600;
      display: flex;
      align-items: center;
    }

    .status-badge.active {
      background-color: rgba(189, 245, 207, 0.2);
      color: var(--color-success);
      border: 0.5px solid var(--color-success);
    }

    .deadline-alert {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px;
      background-color: rgba(249, 196, 174, 0.2);
      border: 1px solid var(--color-warning);
      border-radius: 4px;
      color: var(--color-text-primary);
      font-weight: 500;
    }

    .deadline-alert img {
      width: 16px;
      height: 16px;
    }

    .action-buttons {
      margin-left: auto;
      display: flex;
      gap: 10px;
    }

    .btn-icon {
      width: 36px;
      height: 36px;
      background: #fcfcfc;
      border: 1px solid var(--color-border);
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }

    .btn-icon img {
      width: 20px;
      height: 20px;
    }
  `]
})
export class ProcessHeaderComponent {
  @Input() title = '';
  @Input() expirationDays = 0;
}
