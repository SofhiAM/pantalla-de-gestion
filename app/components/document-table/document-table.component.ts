import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StatusTagComponent, StatusType } from '../../shared/components/status-tag/status-tag.component';

export interface DocumentUser {
  name: string;
  userType: string;
  email: string;
  status: StatusType;
  statusLabel: string;
  authentication: string[];
  signDate: string;
}

@Component({
  selector: 'app-document-table',
  standalone: true,
  imports: [CommonModule, StatusTagComponent],
  template: `
    <div class="doc-table-container">
      <table class="doc-table">
        <thead>
          <tr>
            <th>Usuario</th>
            <th>Tipo De Usuario</th>
            <th>Correo</th>
            <th>Estado</th>
            <th>Autenticación</th>
            <th>Fecha Firma</th>
            <th>Detalle Del Usuario</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let user of users">
            <td>
              <div class="user-cell">
                <span class="user-name">{{ user.name }}</span>
              </div>
            </td>
            <td>{{ user.userType }}</td>
            <td>{{ user.email }}</td>
            <td>
              <app-status-tag
                [status]="user.status"
                [label]="user.statusLabel">
              </app-status-tag>
            </td>
            <td>
              <div class="auth-tags" *ngIf="user.authentication.length > 0">
                <div class="auth-tag" *ngFor="let auth of user.authentication">
                  {{ auth }}
                </div>
              </div>
              <span *ngIf="user.authentication.length === 0">-</span>
            </td>
            <td>{{ user.signDate || '-' }}</td>
            <td>
              <img src="/assets/images/I5956_78357_42_42620_47_47457_242_18098.svg" alt="Details" class="detail-icon">
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
  styles: [`
    .doc-table-container {
      overflow-x: auto;
    }

    .doc-table {
      width: 100%;
      border-collapse: collapse;
      min-width: 900px;
    }

    .doc-table th {
      text-align: left;
      font-weight: 600;
      color: var(--color-text-primary);
      padding: 10px;
      font-size: 12px;
    }

    .doc-table td {
      padding: 10px;
      border-top: 1px solid #e3f1f9;
      vertical-align: middle;
      font-size: 13px;
      color: var(--color-text-primary);
    }

    .user-cell {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .user-name {
      font-weight: 600;
    }

    .auth-tags {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
    }

    .auth-tag {
      background: #e6eaf6;
      border-radius: 100px;
      padding: 2px 8px;
      font-size: 12px;
      color: var(--color-primary);
    }

    .detail-icon {
      width: 24px;
      height: 24px;
      cursor: pointer;
    }
  `]
})
export class DocumentTableComponent {
  @Input() users: DocumentUser[] = [];
}
