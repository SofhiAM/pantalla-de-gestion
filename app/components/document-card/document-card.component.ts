import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StatusTagComponent, StatusType } from '../../shared/components/status-tag/status-tag.component';
import { DocumentTableComponent, DocumentUser } from '../document-table/document-table.component';

@Component({
  selector: 'app-document-card',
  standalone: true,
  imports: [CommonModule, StatusTagComponent, DocumentTableComponent],
  template: `
    <article class="document-card">
      <div class="doc-header">
        <div class="doc-icon-wrapper">
          <img [src]="iconPdf" alt="PDF">
        </div>
        <div class="doc-info">
          <h3>{{ fileName }}</h3>
          <div class="doc-meta">
            <span>{{ fileSize }}</span>
            <span>{{ fileDate }}</span>
          </div>
        </div>
        <div class="doc-progress-area">
          <div class="progress-bar-container">
            <div class="progress-track">
              <div class="progress-fill" [class.completed]="progress >= 100" [style.width.%]="progress"></div>
            </div>
            <span class="progress-text">{{ progress }}%</span>
          </div>
          <div class="status-badge" [ngClass]="status === 'in-progress' ? 'progress' : status">
            <span>{{ statusLabel }}</span>
          </div>
        </div>
        <div class="doc-actions">
          <button class="btn-icon-sm" title="Ver">
            <img [src]="iconView" alt="View">
          </button>
          <button class="btn-icon-sm" title="Descargar">
            <img [src]="iconDownload" alt="Download">
          </button>
        </div>
        <div class="doc-expand" (click)="toggleExpanded()">
          <span>Ver detalles</span>
          <img [src]="isExpanded ? iconChevronUp : iconChevronDown" [alt]="isExpanded ? 'Up' : 'Down'">
        </div>
      </div>

      <div class="doc-tags-row">
        <div class="tag-item">
          <img src="/assets/images/I5956_78230_31_16657_1253_121746.svg" alt="Signers">
          <span>Firmantes: {{ firmantes }}</span>
        </div>
        <div class="tag-item">
          <img src="/assets/images/I5956_78231_31_16657_2509_123725.svg" alt="Viewers">
          <span>Visualizador: {{ visualizadores }}</span>
        </div>
        <div class="tag-item">
          <img src="/assets/images/I5956_78232_31_16657_6421_23707.svg" alt="Copies">
          <span>Copia: {{ copias }}</span>
        </div>
        <div class="tag-item">
          <img src="/assets/images/I5956_78233_31_16657_242_18098.svg" alt="Auth">
          <span>Método de autenticación: {{ authMethod }}</span>
        </div>
        <div class="tag-item">
          <img src="/assets/images/I5956_78235_31_16657_609_25038.svg" alt="Attachments">
          <span>Adjuntos: {{ adjuntos }}</span>
        </div>
      </div>

      <div class="doc-table-container" *ngIf="isExpanded">
        <app-document-table [users]="users"></app-document-table>
      </div>
    </article>
  `,
  styles: [`
    .document-card {
      background: var(--color-bg-card);
      border: 1px solid var(--color-border);
      border-radius: 8px;
      padding: 24px;
      margin-bottom: 20px;
      box-shadow: 0px 2px 4px rgba(0, 0, 0, 0.08);
    }

    .doc-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 20px;
      flex-wrap: wrap;
    }

    .doc-icon-wrapper {
      width: 32px;
      height: 32px;
      background: #e6eaf6;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .doc-icon-wrapper img {
      width: 18px;
      height: 18px;
    }

    .doc-info {
      width: 280px;
      flex-shrink: 0;
    }

    .doc-info h3 {
      font-size: 16px;
      font-weight: 500;
      color: #353535;
      margin: 0 0 4px 0;
    }

    .doc-meta {
      font-size: 12px;
      color: var(--color-text-tertiary);
      display: flex;
      gap: 12px;
    }

    .doc-progress-area {
      flex: 1;
      display: flex;
      align-items: center;
      gap: 12px;
      margin: 0 20px;
      min-width: 200px;
    }

    .progress-bar-container {
      flex: 1;
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .progress-track {
      flex: 1;
      height: 6px;
      background: rgba(0,0,0,0.05);
      border-radius: 4px;
      overflow: hidden;
    }

    .progress-fill {
      height: 100%;
      background-color: var(--color-primary);
      border-radius: 4px;
      transition: width 0.3s ease;
    }

    .progress-fill.completed {
      background-color: var(--color-success);
    }

    .progress-text {
      font-weight: 600;
      font-size: 12px;
      min-width: 36px;
    }

    .status-badge {
      padding: 2px 8px;
      border-radius: 4px;
      font-size: 12px;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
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

    .doc-actions {
      display: flex;
      gap: 10px;
      flex-shrink: 0;
    }

    .btn-icon-sm {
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

    .btn-icon-sm img {
      width: 18px;
      height: 18px;
    }

    .doc-expand {
      display: flex;
      align-items: center;
      gap: 4px;
      margin-left: 20px;
      font-weight: 600;
      cursor: pointer;
      font-size: 13px;
      color: var(--color-text-primary);
    }

    .doc-expand img {
      width: 16px;
      height: 16px;
    }

    .doc-tags-row {
      display: flex;
      gap: 20px;
      margin-bottom: 20px;
      flex-wrap: wrap;
    }

    .tag-item {
      display: flex;
      align-items: center;
      gap: 8px;
      background: #f2f3f8;
      padding: 8px;
      border-radius: 4px;
      font-size: 12px;
      font-weight: 600;
      color: var(--color-text-primary);
    }

    .tag-item img {
      width: 16px;
      height: 16px;
    }
  `]
})
export class DocumentCardComponent {
  @Input() fileName = '';
  @Input() fileSize = '';
  @Input() fileDate = '';
  @Input() progress = 0;
  @Input() status: StatusType = 'active';
  @Input() statusLabel = '';
  @Input() firmantes = 0;
  @Input() visualizadores = 0;
  @Input() copias = 0;
  @Input() authMethod = '';
  @Input() adjuntos = 0;
  @Input() users: DocumentUser[] = [];
  @Input() isExpanded = false;

  iconPdf = '/assets/images/I5956_78212_47_47385_190_23947.svg';
  iconView = '/assets/images/I6198_42245_2509_123730.svg';
  iconDownload = '/assets/images/I6198_42247_8707_105813.svg';
  iconChevronUp = '/assets/images/I6198_42250_186_21849.svg';
  iconChevronDown = '/assets/images/I6212_42256_186_21848.svg';

  toggleExpanded(): void {
    this.isExpanded = !this.isExpanded;
  }
}
