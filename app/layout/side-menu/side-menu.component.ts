import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-side-menu',
  standalone: true,
  imports: [CommonModule],
  template: `
    <aside class="sidebar">
      <div class="sidebar-top">
        <div class="logo-area">
          <img src="/assets/images/I5956_78032_20_17255.svg" alt="Menu" class="icon-menu">
        </div>
        <nav class="sidebar-nav">
          <div class="nav-item active">
            <img src="/assets/images/I5956_78034_195_28530_193_24279.svg" alt="Home">
            <div class="active-indicator"></div>
          </div>
          <div class="nav-item">
            <img src="/assets/images/I5956_78035_195_28581_193_24293.svg" alt="Inbox">
          </div>
          <div class="nav-item">
            <img src="/assets/images/I5956_78036_195_28530_695_24027.svg" alt="Documents">
          </div>
          <div class="nav-item">
            <img src="/assets/images/I5956_78037_195_28530_5943_3437.svg" alt="Network">
          </div>
          <div class="nav-item">
            <img src="/assets/images/I5956_78038_195_28530_194_25643.svg" alt="Work">
          </div>
          <div class="nav-item">
            <img src="/assets/images/I5956_78039_195_28530_193_24307.svg" alt="Settings">
          </div>
        </nav>
      </div>
    </aside>
  `,
  styles: [`
    .sidebar {
      width: 64px;
      background-color: #fcfcfc;
      border-right: 1px solid var(--color-border);
      display: flex;
      flex-direction: column;
      align-items: center;
      padding-top: 20px;
      flex-shrink: 0;
      position: fixed;
      left: 0;
      top: 0;
      height: 100vh;
      z-index: 100;
    }

    .sidebar-nav {
      display: flex;
      flex-direction: column;
      gap: 9px;
      margin-top: 40px;
    }

    .nav-item {
      width: 48px;
      height: 48px;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      cursor: pointer;
    }

    .nav-item img {
      width: 24px;
      height: 24px;
    }

    .nav-item.active {
      background-color: #e3f1f9;
      border-radius: 16px;
    }

    .active-indicator {
      position: absolute;
      right: -8px;
      top: 50%;
      transform: translateY(-50%);
      width: 4px;
      height: 32px;
      background-color: var(--color-warning);
      display: none;
    }
  `]
})
export class SideMenuComponent {}
