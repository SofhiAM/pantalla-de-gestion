import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-top-bar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="top-header">
      <div class="breadcrumbs">
        <div class="breadcrumb-item">
          <span class="link-text">Bandeja de entrada</span>
          <img src="/assets/images/I5956_78046_695_24578_695_24519_193_24293.svg" alt="Inbox" class="breadcrumb-icon">
        </div>
        <img src="/assets/images/I5956_78089_113_20324_6_10724_187_21992.svg" alt="Arrow" class="breadcrumb-arrow">
        <div class="breadcrumb-item active">
          <span class="active-text">Acuerdo unión libre 2025...</span>
        </div>
      </div>

      <div class="header-actions">
        <div class="credits-pill">
          <div class="credits-info">
            <span class="credits-val">50/50</span>
            <span class="credits-label">Créditos disponibles</span>
          </div>
          <div class="credits-chart">
            <img src="/assets/images/5956_78066.svg" alt="Chart" class="chart-img">
          </div>
        </div>
        <div class="user-profile">
          <span class="company-name">Xoftix SAS</span>
          <div class="icon-btn">
            <img src="/assets/images/I5956_78083_47_47457_187_22081.svg" alt="Bell">
          </div>
          <div class="user-avatar-group">
            <div class="icon-btn">
              <img src="/assets/images/I5956_78085_47_47457_264_52302.svg" alt="More">
            </div>
            <div class="avatar-circle">
              <span>J</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  `,
  styles: [`
    .top-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
    }

    .breadcrumbs {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .breadcrumb-item {
      display: flex;
      align-items: center;
      gap: 4px;
      padding: 8px;
      background-color: #e3f1f9;
      border-radius: 4px;
    }

    .link-text { color: var(--color-primary); font-weight: 500; }
    .active-text { color: var(--color-primary); font-weight: 600; }
    .breadcrumb-arrow { opacity: 0.5; width: 16px; height: 16px; }

    .header-actions {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .credits-pill {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .credits-info {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
    }

    .credits-val { font-weight: 700; color: var(--color-text-primary); }
    .credits-label { font-size: 12px; color: var(--color-text-primary); }

    .user-profile {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .company-name { color: var(--color-text-secondary); font-weight: 500; }

    .icon-btn {
      width: 28px;
      height: 28px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #fff;
      border-radius: 4px;
      cursor: pointer;
      border: 1px solid var(--color-border);
    }

    .icon-btn img {
      width: 16px;
      height: 16px;
    }

    .user-avatar-group {
      display: flex;
      align-items: center;
      gap: 4px;
      background: #fff;
      padding: 4px;
      border-radius: 4px;
      border: 1px solid var(--color-border);
    }

    .avatar-circle {
      width: 16px;
      height: 16px;
      background-color: #6c0eb6;
      color: white;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 10px;
    }

    .chart-img {
      width: 24px;
      height: 24px;
    }
  `]
})
export class TopBarComponent {}
