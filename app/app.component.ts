import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SideMenuComponent } from './layout/side-menu/side-menu.component';
import { TopBarComponent } from './layout/top-bar/top-bar.component';
import { ProcessHeaderComponent } from './components/process-header/process-header.component';
import { SignatureCardComponent } from './components/signature-card/signature-card.component';
import { DocumentCardComponent } from './components/document-card/document-card.component';
import { TimelineComponent } from './components/timeline/timeline.component';
import { DocumentUser } from './components/document-table/document-table.component';
import { TimelineEvent } from './components/timeline-item/timeline-item.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    SideMenuComponent,
    TopBarComponent,
    ProcessHeaderComponent,
    SignatureCardComponent,
    DocumentCardComponent,
    TimelineComponent,
  ],
  template: `
    <div class="app-container">
      <app-side-menu></app-side-menu>

      <main class="main-content">
        <app-top-bar></app-top-bar>

        <div class="content-body">
          <app-process-header
            [title]="'Acuerdo de unión libre 2025/12/05'"
            [expirationDays]="2">
          </app-process-header>

          <app-signature-card
            [completed]="3"
            [total]="4"
            [pendingDocName]="'Acuerdo unión libre'">
          </app-signature-card>

          <section class="documents-section">
            <h2>Documentos del proceso</h2>

            <app-document-card
              [fileName]="'Acuerdo unión libre.pdf'"
              [fileSize]="'200 KB'"
              [fileDate]="'1/2/2026'"
              [progress]="50"
              [status]="'in-progress'"
              [statusLabel]="'EN PROGRESO'"
              [firmantes]="2"
              [visualizadores]="1"
              [copias]="1"
              [authMethod]="'Biométrica +1'"
              [adjuntos]="4"
              [users]="documentUsers"
              [isExpanded]="true">
            </app-document-card>

            <app-document-card
              [fileName]="'Testamento.pdf'"
              [fileSize]="'200 KB'"
              [fileDate]="'1/2/2026'"
              [progress]="100"
              [status]="'completed'"
              [statusLabel]="'COMPLETADO'"
              [firmantes]="2"
              [visualizadores]="2"
              [copias]="1"
              [authMethod]="'Biométrica +1'"
              [adjuntos]="4"
              [users]="[]"
              [isExpanded]="false">
            </app-document-card>
          </section>

          <app-timeline
            [events]="timelineEvents"
            [showReminder]="true"
            [reminderMessage]="'La fecha límite se acerca por ende es necesario generar un recordatorio para que todos los firmantes gestionen correctamente.'">
          </app-timeline>
        </div>

        <footer class="app-footer">
          <div class="footer-content">
            <span>Tiempo de inactividad de la cuenta</span>
            <div class="timer">
              <img src="/assets/images/I5956_78024_210_24760.svg" alt="Clock">
              <span>0 mins</span>
              <img src="/assets/images/I5956_78025_209_23463.svg" alt="Lock">
            </div>
          </div>
        </footer>
      </main>
    </div>
  `,
  styles: [`
    .app-container {
      display: flex;
      min-height: 100vh;
      max-width: 1440px;
      margin: 0 auto;
      background-color: var(--color-bg-main);
    }

    .main-content {
      flex: 1;
      display: flex;
      flex-direction: column;
      padding: 20px 40px;
      overflow-x: hidden;
      margin-left: 64px;
    }

    .content-body {
      flex: 1;
    }

    .documents-section h2 {
      font-size: 20px;
      font-weight: 600;
      margin-bottom: 20px;
      color: var(--color-text-primary);
    }

    .app-footer {
      margin-top: auto;
      padding-top: 20px;
      display: flex;
      justify-content: flex-end;
    }

    .footer-content {
      display: flex;
      align-items: center;
      gap: 10px;
      color: var(--color-text-secondary);
      font-size: 12px;
    }

    .timer {
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .timer img {
      width: 14px;
      height: 14px;
    }
  `]
})
export class AppComponent {
  documentUsers: DocumentUser[] = [
    {
      name: 'Camilo Cifuentes',
      userType: 'Firmante',
      email: 'ccifuentes@gmail.com',
      status: 'signed',
      statusLabel: 'FIRMADO',
      authentication: ['Biometría facial', 'Validación facial'],
      signDate: '05/02/2026, 6:07 pm'
    },
    {
      name: 'Camila Cortez',
      userType: 'Firmante',
      email: 'ccortez@gmail.com',
      status: 'pending',
      statusLabel: 'PENDIENTE',
      authentication: ['Biometría facial', 'Validación facial'],
      signDate: ''
    },
    {
      name: 'Lorena Cifuentes',
      userType: 'Visualizador',
      email: 'Lcifuentes@gmail.com',
      status: 'active',
      statusLabel: 'ACTIVO',
      authentication: [],
      signDate: ''
    },
    {
      name: 'Patricia Gutiérrez',
      userType: 'Copia',
      email: 'Pgutierrez@gmail.com',
      status: 'active',
      statusLabel: 'ACTIVO',
      authentication: [],
      signDate: ''
    }
  ];

  timelineEvents: TimelineEvent[] = [
    {
      dateShort: 'Dic 13',
      type: 'firma',
      typeLabel: 'Firma',
      title: 'Firma acuerdo - Camilo Cifuentes',
      reference: 'AC - 2025-12-05 - Iglesia Cata',
      dateDetail: '13 Dic 2025 (7 días)'
    },
    {
      dateShort: 'Dic 13',
      type: 'fecha-limite',
      typeLabel: 'Fecha límite',
      title: 'Entrega de acuerdo firmado por ambas partes 20/12/2025',
      reference: 'AC - 2025-12-05 - Iglesia Cata',
      dateDetail: '13 Dic 2025 (7 días)'
    },
    {
      dateShort: 'Dic 12',
      type: 'revision',
      typeLabel: 'Revisión',
      title: 'Recepción del documento - Camilo Cifuentes',
      reference: 'AC - 2025-12-05 - Iglesia Cata',
      dateDetail: '12 Dic 2025 (8 días)'
    }
  ];
}
