import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { Standard } from '../../core/standard.model';
import { BadgeComponent, BadgeTone } from '../../ui/badge';
import { IconComponent } from '../../ui/icon';
import { LogoComponent } from '../../ui/logo';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-standard-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BadgeComponent, IconComponent, LogoComponent, DatePipe],
  template: `
    <article class="card" [class.expanded]="expanded()">
      <header class="card-head">
        <div class="logo-col">
          <app-logo [name]="s().body" />
          <small>{{ s().body }}</small>
        </div>

        <div class="title-col">
          <div class="title-line">
            <strong>{{ s().body }}</strong>
            <span class="sep">·</span>
            <span class="code">{{ s().code }}</span>
          </div>
          <h3>{{ s().title }}</h3>
          <p class="muted">{{ s().subtitle }}</p>

          <div class="tag-row">
            <a class="code-link" [href]="s().upcodesUrl" target="_blank" rel="noopener">
              {{ s().code }}
              <app-icon name="external" [size]="12" />
            </a>
            <app-badge tone="neutral">{{ s().discipline }}</app-badge>
            <app-badge [tone]="riskTone()">{{ s().risk }}</app-badge>
          </div>
        </div>

        <div class="status-col">
          <div class="status">
            <app-icon
              [name]="s().status === 'ACTIVE' ? 'check-circle' : 'clock'"
              [size]="16"
            />
            <strong>{{ s().status === 'ACTIVE' ? 'ACTIVE' : 'PENDING UPDATE' }}</strong>
          </div>
          <small>{{ s().edition }}</small>
          <a class="btn" [href]="s().upcodesUrl" target="_blank" rel="noopener">
            <app-logo name="UPCODES" />
            <small>Verified Source</small>
          </a>
          <a class="link-btn" [href]="s().upcodesUrl" target="_blank" rel="noopener">
            View in UpCodes
            <app-icon name="external" [size]="12" />
          </a>
        </div>
      </header>

      <footer class="card-foot">
        <div class="meta">
          <div class="meta-cell">
            <span class="cell-label"><app-icon name="building" [size]="12" /> Authority</span>
            <span>{{ s().authority }}</span>
          </div>
          <div class="meta-cell">
            <span class="cell-label"><app-icon name="target" [size]="12" /> Scope</span>
            <span>{{ s().scopeCode }}<br /><small class="muted">{{ s().scope }}</small></span>
          </div>
          <div class="meta-cell">
            <span class="cell-label"><app-icon name="sitemap" [size]="12" /> Classification</span>
            <span>{{ s().classification }}</span>
          </div>
          <div class="meta-cell">
            <span class="cell-label"><app-icon name="calendar" [size]="12" /> Last updated</span>
            <span>{{ s().lastUpdated | date: 'mediumDate' }}</span>
          </div>
          <button
            type="button"
            class="chev"
            (click)="toggle()"
            [attr.aria-expanded]="expanded()"
            aria-label="Toggle details"
          >
            <app-icon [name]="expanded() ? 'chevron-down' : 'chevron-right'" [size]="16" />
          </button>
        </div>

        @if (expanded()) {
          <div class="expanded-panel">
            <div class="panel-col">
              <span class="cell-label">Access</span>
              <ul>
                @for (a of s().access; track a) {
                  <li><app-icon name="check-circle" [size]="12" /> {{ a }}</li>
                }
              </ul>
            </div>
            <div class="panel-col">
              <span class="cell-label">Features</span>
              <ul>
                @for (f of s().features; track f) {
                  <li><app-icon name="check-circle" [size]="12" /> {{ f }}</li>
                }
              </ul>
            </div>
            <div class="panel-col">
              <span class="cell-label">Tags</span>
              <div class="tag-row">
                @for (t of s().tags; track t) {
                  <app-badge tone="neutral">{{ t }}</app-badge>
                }
              </div>
            </div>
          </div>
        }
      </footer>
    </article>
  `,
  styles: [
    `
      .card {
        background: var(--color-surface);
        border: 1px solid var(--color-border);
        border-radius: var(--r-lg);
        box-shadow: var(--shadow-sm);
        overflow: hidden;
        transition: box-shadow 160ms ease, transform 160ms ease;
      }
      .card:hover { box-shadow: var(--shadow-md); }

      .card-head {
        display: grid;
        grid-template-columns: 110px 1fr 200px;
        gap: var(--sp-6);
        padding: var(--sp-4) var(--sp-6);
      }
      .logo-col {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
      }
      .logo-col small {
        font-size: 11px;
        color: var(--color-neutral);
        font-weight: 600;
      }
      .title-col { min-width: 0; }
      .title-line {
        display: flex;
        gap: 6px;
        align-items: baseline;
        color: var(--color-neutral-strong);
        font-size: 14px;
        font-weight: 700;
      }
      .title-line .code { font-family: var(--font-mono); }
      .title-line .sep { color: var(--color-neutral); }
      h3 {
        font-size: 18px;
        margin-top: 2px;
        font-weight: 700;
      }
      .muted { color: var(--color-neutral); font-size: 13px; margin-top: 2px; }
      .tag-row {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-top: var(--sp-3);
        align-items: center;
      }
      .code-link {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 2px 8px;
        font-family: var(--font-mono);
        font-size: 12px;
        font-weight: 600;
        border: 1px solid var(--color-primary);
        color: var(--color-primary);
        border-radius: var(--r-sm);
        background: var(--color-primary-soft);
        text-decoration: none;
        transition: background 120ms ease, color 120ms ease;
      }
      .code-link:hover {
        background: var(--color-primary);
        color: white;
        text-decoration: none;
      }
      .code-link:active { background: var(--color-primary-pressed); }

      .status-col {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 6px;
        text-align: right;
      }
      .status {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        color: var(--color-success);
        font-size: 12px;
        font-weight: 700;
      }
      .status-col small {
        font-size: 11px;
        color: var(--color-neutral);
        font-family: var(--font-mono);
      }
      .btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 4px 8px;
        border-radius: var(--r-md);
        text-decoration: none;
      }
      .btn small { color: var(--color-success); font-weight: 600; }
      .btn:hover { text-decoration: none; background: var(--color-neutral-soft); }
      .link-btn {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 6px 12px;
        border-radius: var(--r-md);
        border: 1px solid var(--color-border);
        background: var(--color-surface);
        color: var(--color-primary);
        font-weight: 600;
        font-size: 13px;
        text-decoration: none;
      }
      .link-btn:hover {
        background: var(--color-primary);
        color: white;
        border-color: var(--color-primary);
        text-decoration: none;
      }
      .link-btn:active { background: var(--color-primary-pressed); border-color: var(--color-primary-pressed); }

      .card-foot {
        border-top: 1px solid var(--color-border);
        background: color-mix(in srgb, var(--color-bg) 60%, white);
      }
      .meta {
        display: grid;
        grid-template-columns: 1.4fr 1.2fr 1.4fr 1fr 32px;
        gap: var(--sp-4);
        padding: var(--sp-3) var(--sp-6);
        align-items: center;
      }
      .meta-cell {
        display: flex;
        flex-direction: column;
        gap: 2px;
        font-size: 13px;
      }
      .cell-label {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        font-size: 11px;
        font-weight: 700;
        color: var(--color-neutral);
        text-transform: uppercase;
        letter-spacing: 0.06em;
      }
      .chev {
        background: transparent;
        border: 1px solid var(--color-border);
        border-radius: var(--r-md);
        width: 32px;
        height: 32px;
        display: grid;
        place-items: center;
        color: var(--color-neutral);
      }
      .chev:hover { background: var(--color-neutral-soft); }

      .expanded-panel {
        border-top: 1px dashed var(--color-border);
        padding: var(--sp-4) var(--sp-6);
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: var(--sp-6);
        background: var(--color-surface);
      }
      .panel-col { display: flex; flex-direction: column; gap: 6px; }
      .panel-col ul {
        list-style: none;
        padding: 0;
        margin: 0;
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .panel-col li {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 13px;
      }
      .panel-col app-icon { color: var(--color-success); }

      @media (max-width: 900px) {
        .card-head { grid-template-columns: 80px 1fr; }
        .status-col { grid-column: 1 / -1; align-items: flex-start; text-align: left; }
        .meta { grid-template-columns: 1fr 1fr; }
        .expanded-panel { grid-template-columns: 1fr; }
      }
    `,
  ],
})
export class StandardCardComponent {
  readonly s = input.required<Standard>();
  protected readonly expanded = signal(false);

  protected readonly riskTone = computed<BadgeTone>(() => {
    switch (this.s().risk) {
      case 'HIGH':
        return 'danger';
      case 'MEDIUM':
        return 'warning';
      default:
        return 'success';
    }
  });

  toggle(): void {
    this.expanded.update((v) => !v);
  }
}
