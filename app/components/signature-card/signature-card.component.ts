import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-signature-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="stats-card">
      <div class="stats-icon-wrapper">
        <img src="/assets/images/I6189_42265_715_26402.svg" alt="Signature">
      </div>
      <div class="stats-content">
        <div class="stats-header">
          <h3>Firmas realizadas</h3>
          <img src="/assets/images/I6189_42269_1415_128543.svg" alt="Info" class="info-icon">
        </div>
        <div class="stats-value">{{ completed }}/{{ total }}</div>
      </div>
      <div class="stats-desc">
        {{ pendingCount }} firma pendiente. {{ pendingDocName }}
      </div>
    </section>
  `,
  styles: [`
    .stats-card {
      background: #fcfcfc;
      border: 1px solid #f2f3f8;
      border-radius: 4px;
      padding: 12px 16px;
      display: flex;
      align-items: center;
      gap: 16px;
      margin-bottom: 20px;
      max-width: 456px;
    }

    .stats-icon-wrapper {
      width: 40px;
      height: 40px;
      background-color: rgba(179, 98, 241, 0.2);
      border: 0.5px solid var(--color-purple);
      border-radius: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .stats-icon-wrapper img {
      width: 20px;
      height: 20px;
    }

    .stats-content {
      display: flex;
      flex-direction: column;
    }

    .stats-header {
      display: flex;
      align-items: center;
      gap: 4px;
      color: var(--color-text-secondary);
      font-size: 12px;
    }

    .stats-header .info-icon {
      width: 14px;
      height: 14px;
    }

    .stats-value {
      font-size: 16px;
      font-weight: 600;
      color: var(--color-purple);
    }

    .stats-desc {
      margin-left: auto;
      font-size: 14px;
      color: var(--color-text-primary);
    }
  `]
})
export class SignatureCardComponent {
  @Input() completed = 0;
  @Input() total = 0;
  @Input() pendingDocName = '';

  get pendingCount(): number {
    return this.total - this.completed;
  }
}
