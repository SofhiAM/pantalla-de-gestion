import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-breadcrumb',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="breadcrumb-wrapper">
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
    </div>
  `,
  styles: [`
    .breadcrumb-wrapper {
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
    .breadcrumb-icon { width: 16px; height: 16px; }
  `]
})
export class BreadcrumbComponent {}
