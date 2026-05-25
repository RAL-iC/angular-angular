import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Standard } from '../../core/standard.model';
import { BadgeComponent } from '../../ui/badge';
import { IconComponent } from '../../ui/icon';
import { LogoComponent } from '../../ui/logo';

@Component({
  selector: 'app-card-b',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BadgeComponent, IconComponent, LogoComponent, DatePipe],
  template: `
    <article class="cb">
      <header class="head">
        <span class="tab">B · COMPACT HORIZONTAL</span>
      </header>

      <div class="row">
        <div class="logo-col">
          <app-logo [name]="s().body" />
          <small>{{ s().body }}</small>
        </div>
        <div class="title-col">
          <app-badge tone="primary">MODEL CODE</app-badge>
          <h3>{{ s().body }} · {{ s().code }}</h3>
          <p class="title">{{ s().title }}</p>
          <small class="muted">{{ s().subtitle }}</small>
          <div class="tags">
            <app-badge tone="neutral">{{ s().scopeCode }}</app-badge>
            <app-badge tone="neutral">{{ s().discipline }}</app-badge>
            <app-badge tone="danger">
              <app-icon name="alert-circle" [size]="12" /> HIGH RISK
            </app-badge>
          </div>
        </div>
        <div class="status-col">
          <span class="status"><app-icon name="check-circle" [size]="14" /> ACTIVE</span>
          <small class="muted">{{ s().edition }}</small>
        </div>
      </div>

      <div class="meta">
        <div>
          <app-icon name="building" [size]="14" />
          <div>
            <small class="cell-label">Authority</small>
            <span>{{ s().authority }}</span>
          </div>
        </div>
        <div>
          <app-icon name="target" [size]="14" />
          <div>
            <small class="cell-label">Scope</small>
            <span>{{ s().scope }}</span>
          </div>
        </div>
        <div>
          <app-icon name="sitemap" [size]="14" />
          <div>
            <small class="cell-label">Classification</small>
            <span>{{ s().classification }}</span>
          </div>
        </div>
        <div>
          <app-icon name="calendar" [size]="14" />
          <div>
            <small class="cell-label">Last updated</small>
            <span>{{ s().lastUpdated | date: 'mediumDate' }}</span>
          </div>
        </div>
      </div>

      <div class="actions">
        <a class="primary" [href]="s().upcodesUrl" target="_blank" rel="noopener">
          <app-icon name="external" [size]="14" /> Open Standard
        </a>
        <button type="button"><app-icon name="target" [size]="14" /> View Scope</button>
        <button type="button"><app-icon name="sitemap" [size]="14" /> Authority Chain</button>
        <button type="button" class="ghost">More …</button>
      </div>

      <div class="best-for">
        <app-icon name="sparkle" [size]="14" />
        <div>
          <strong>Best for:</strong>
          <span> Dense lists, dashboards and mobile screens where space is limited.</span>
        </div>
      </div>
    </article>
  `,
  styles: [
    `
      .cb {
        background: var(--color-surface);
        border: 1px solid var(--color-border);
        border-radius: var(--r-lg);
        box-shadow: var(--shadow-sm);
        overflow: hidden;
        display: flex;
        flex-direction: column;
      }
      .head { background: var(--color-neutral-strong); color: white; padding: 6px var(--sp-4); }
      .tab { font-size: 12px; font-weight: 700; letter-spacing: 0.06em; }

      .row {
        display: grid;
        grid-template-columns: 96px 1fr 90px;
        gap: var(--sp-4);
        padding: var(--sp-4);
      }
      .logo-col { display: flex; flex-direction: column; align-items: center; gap: 4px; }
      .logo-col small { font-size: 11px; color: var(--color-neutral); font-weight: 600; }
      .title-col h3 { margin-top: 6px; font-size: 16px; font-weight: 700; }
      .title { font-weight: 600; font-size: 14px; margin-top: 4px; }
      .muted { color: var(--color-neutral); }
      .tags { margin-top: var(--sp-2); display: flex; gap: 4px; flex-wrap: wrap; }
      .status-col { display: flex; flex-direction: column; align-items: flex-end; gap: 2px; }
      .status { color: var(--color-success); font-weight: 700; font-size: 12px; display: inline-flex; gap: 4px; align-items: center; }

      .meta {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: var(--sp-3);
        border-top: 1px solid var(--color-border);
        padding: var(--sp-3) var(--sp-4);
      }
      .meta > div {
        display: flex;
        gap: 8px;
        align-items: flex-start;
      }
      .meta app-icon { color: var(--color-primary); margin-top: 2px; }
      .cell-label {
        display: block;
        font-size: 11px;
        font-weight: 700;
        color: var(--color-neutral);
        text-transform: uppercase;
        letter-spacing: 0.06em;
      }
      .meta span { font-size: 13px; }

      .actions {
        display: flex;
        gap: 6px;
        padding: var(--sp-3) var(--sp-4);
        border-top: 1px solid var(--color-border);
        align-items: center;
        flex-wrap: wrap;
      }
      .actions button, .actions a {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 13px;
        font-weight: 600;
        padding: 6px 10px;
        border: 1px solid var(--color-border);
        border-radius: var(--r-md);
        background: var(--color-surface);
        color: var(--color-neutral-strong);
        text-decoration: none;
      }
      .actions .primary {
        background: var(--color-success);
        color: white;
        border-color: var(--color-success);
      }
      .actions .primary:hover { background: color-mix(in srgb, var(--color-success) 88%, black); }
      .actions .ghost { background: transparent; }
      .actions button:hover, .actions a:hover { background: var(--color-neutral-soft); text-decoration: none; }

      .best-for {
        display: flex;
        gap: var(--sp-2);
        align-items: flex-start;
        padding: var(--sp-3) var(--sp-4);
        background: var(--color-success-soft);
        border-top: 1px solid var(--color-border);
        font-size: 13px;
        color: var(--color-neutral-strong);
      }
      .best-for app-icon { color: var(--color-success); margin-top: 2px; }
      .best-for strong { color: var(--color-success); font-weight: 700; }
    `,
  ],
})
export class CardB {
  readonly s = input.required<Standard>();
}
