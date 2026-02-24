import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TimelineItemComponent, TimelineEvent } from '../timeline-item/timeline-item.component';
import { ReminderCardComponent } from '../reminder-card/reminder-card.component';

@Component({
  selector: 'app-timeline',
  standalone: true,
  imports: [CommonModule, TimelineItemComponent, ReminderCardComponent],
  template: `
    <section class="timeline-section">
      <div class="timeline-header">
        <h2>Línea de tiempo</h2>
        <p>Visualiza toda la trazabilidad de la gestión del documento.</p>
      </div>

      <div class="timeline-content">
        <div class="timeline-list">
          <app-timeline-item
            *ngFor="let event of events"
            [event]="event">
          </app-timeline-item>
        </div>

        <div class="timeline-aside" *ngIf="showReminder">
          <app-reminder-card
            [title]="'Recordatorio'"
            [message]="reminderMessage"
            [buttonText]="'Enviar recordatorio'">
          </app-reminder-card>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .timeline-section {
      margin-top: 40px;
    }

    .timeline-header {
      margin-bottom: 20px;
    }

    .timeline-header h2 {
      font-size: 20px;
      font-weight: 600;
      margin-bottom: 8px;
      color: var(--color-text-primary);
    }

    .timeline-header p {
      color: var(--color-text-primary);
      margin: 0;
      font-size: 14px;
    }

    .timeline-content {
      display: flex;
      gap: 20px;
    }

    .timeline-list {
      flex: 1;
      display: flex;
      flex-direction: column;
    }

    .timeline-aside {
      flex-shrink: 0;
      padding-top: 0;
    }
  `]
})
export class TimelineComponent {
  @Input() events: TimelineEvent[] = [];
  @Input() showReminder = true;
  @Input() reminderMessage = '';
}
