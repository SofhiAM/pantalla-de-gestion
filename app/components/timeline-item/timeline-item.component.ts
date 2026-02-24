import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface TimelineEvent {
  dateShort: string;
  type: 'firma' | 'fecha-limite' | 'revision';
  typeLabel: string;
  title: string;
  reference: string;
  dateDetail: string;
}

@Component({
  selector: 'app-timeline-item',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="timeline-item">
      <div class="timeline-date">
        <span class="date-main">{{ event.dateShort }}</span>
      </div>
      <div class="timeline-marker">
        <div class="line"></div>
        <div class="icon-circle">
          <img [src]="typeIconSrc" [alt]="event.typeLabel">
        </div>
      </div>
      <div class="timeline-details">
        <span class="timeline-type">{{ event.typeLabel }}</span>
        <h4>{{ event.title }}</h4>
        <span class="timeline-ref">{{ event.reference }}</span>
        <span class="date-detail">{{ event.dateDetail }}</span>
      </div>
    </div>
  `,
  styles: [`
    .timeline-item {
      display: flex;
      gap: 20px;
      position: relative;
      padding-bottom: 20px;
    }

    .timeline-date {
      width: 64px;
      text-align: right;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      flex-shrink: 0;
    }

    .date-main {
      font-weight: 600;
      color: var(--color-text-secondary);
      font-size: 13px;
    }

    .timeline-marker {
      display: flex;
      flex-direction: column;
      align-items: center;
      width: 24px;
      position: relative;
      flex-shrink: 0;
    }

    .icon-circle {
      width: 16px;
      height: 16px;
      background: #fff;
      z-index: 2;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .icon-circle img {
      width: 16px;
      height: 16px;
    }

    .line {
      position: absolute;
      top: 24px;
      bottom: 0;
      left: 50%;
      margin-left: -1px;
      width: 2px;
      background: #e6eaf6;
      z-index: 1;
    }

    .timeline-details {
      flex: 1;
      padding-bottom: 20px;
    }

    .timeline-type {
      font-size: 12px;
      color: var(--color-accent-blue);
      font-weight: 600;
    }

    .timeline-details h4 {
      font-size: 14px;
      font-weight: 500;
      color: var(--color-text-secondary);
      margin: 4px 0;
    }

    .timeline-ref {
      font-size: 12px;
      color: var(--color-accent-blue);
      display: block;
    }

    .date-detail {
      font-size: 12px;
      color: var(--color-text-secondary);
      display: block;
      margin-top: 4px;
    }
  `]
})
export class TimelineItemComponent {
  @Input() event!: TimelineEvent;

  get typeIconSrc(): string {
    const icons: Record<string, string> = {
      'firma': '/assets/images/I5956_79079_715_26397.svg',
      'fecha-limite': '/assets/images/I5956_79112_743_27649.svg',
      'revision': '/assets/images/I5956_79143_387_21036.svg',
    };
    return icons[this.event.type] || '/assets/images/I5956_79079_715_26397.svg';
  }
}
