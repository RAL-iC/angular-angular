import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { IconComponent, IconName } from '../ui/icon';

interface NavItem {
  label: string;
  icon: IconName;
  route?: string;
  inert?: boolean;
}

@Component({
  selector: 'app-sidebar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive, IconComponent],
  template: `
    <aside class="sidebar" aria-label="Primary navigation">
      <div class="brand">
        <div class="brand-mark"><span>P</span></div>
        <div class="brand-text">
          <strong>PRISM</strong>
          <small>Standards Intelligence</small>
        </div>
      </div>

      <nav>
        <ul>
          @for (item of items; track item.label) {
            <li>
              @if (item.route) {
                <a
                  [routerLink]="item.route"
                  routerLinkActive="active"
                  [routerLinkActiveOptions]="{ exact: false }"
                >
                  <app-icon [name]="item.icon" [size]="18" />
                  <span>{{ item.label }}</span>
                </a>
              } @else {
                <button type="button" class="inert" [attr.aria-disabled]="true">
                  <app-icon [name]="item.icon" [size]="18" />
                  <span>{{ item.label }}</span>
                </button>
              }
            </li>
          }
        </ul>
      </nav>

      <div class="footer">
        <small>v1.0 · May 2026</small>
      </div>
    </aside>
  `,
  styles: [
    `
      :host {
        display: block;
      }
      .sidebar {
        position: sticky;
        top: 0;
        height: 100vh;
        width: 220px;
        background: var(--color-sidebar);
        color: var(--color-sidebar-text);
        display: flex;
        flex-direction: column;
        padding: var(--sp-6) var(--sp-3);
        gap: var(--sp-6);
      }
      .brand {
        display: flex;
        align-items: center;
        gap: var(--sp-3);
        padding: 0 var(--sp-2);
      }
      .brand-mark {
        width: 36px;
        height: 36px;
        border-radius: 8px;
        background: linear-gradient(135deg, #7C3AED, #3B0F7E);
        display: grid;
        place-items: center;
        color: white;
        font-weight: 800;
        font-size: 18px;
        box-shadow: var(--shadow-sm);
      }
      .brand-text {
        display: flex;
        flex-direction: column;
        line-height: 1.1;
      }
      .brand-text strong {
        color: white;
        font-size: 15px;
        letter-spacing: 0.04em;
      }
      .brand-text small {
        font-size: 11px;
        color: var(--color-sidebar-text);
      }

      nav { flex: 1; overflow-y: auto; }
      ul {
        list-style: none;
        padding: 0;
        margin: 0;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      a, button.inert {
        display: flex;
        align-items: center;
        gap: var(--sp-3);
        padding: 10px 12px;
        border-radius: var(--r-md);
        color: var(--color-sidebar-text);
        font-size: var(--fs-body);
        font-weight: 500;
        background: transparent;
        border: none;
        width: 100%;
        text-align: left;
        text-decoration: none;
        transition: background 120ms ease, color 120ms ease;
      }
      a:hover {
        background: rgba(255, 255, 255, 0.05);
        color: white;
        text-decoration: none;
      }
      a.active {
        background: var(--color-sidebar-active);
        color: var(--color-sidebar-text-active);
        box-shadow: inset 3px 0 0 var(--color-primary);
      }
      button.inert {
        cursor: not-allowed;
        opacity: 0.55;
      }

      .footer small {
        color: rgba(148, 163, 184, 0.6);
        font-size: 11px;
        padding: 0 var(--sp-2);
      }
    `,
  ],
})
export class SidebarComponent {
  readonly items: NavItem[] = [
    { label: 'Home', icon: 'home', inert: true },
    { label: 'All Standards', icon: 'grid', route: '/library' },
    { label: 'Card Variants', icon: 'sitemap', route: '/card-variants' },
    { label: 'Simple List', icon: 'list', route: '/simple-list' },
    { label: 'Contact Sheet', icon: 'grid', route: '/contact-sheet' },
    { label: 'My Scope', icon: 'target', inert: true },
    { label: 'Watchlist', icon: 'eye', inert: true },
    { label: 'Projects', icon: 'folder', inert: true },
    { label: 'Submittals', icon: 'document', inert: true },
    { label: 'Reports', icon: 'chart', inert: true },
    { label: 'Settings', icon: 'gear', inert: true },
  ];
}
