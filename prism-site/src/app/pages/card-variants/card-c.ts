import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Standard } from '../../core/standard.model';
import { BadgeComponent } from '../../ui/badge';
import { IconComponent } from '../../ui/icon';
import { LogoComponent } from '../../ui/logo';

@Component({
  selector: 'app-card-c',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BadgeComponent, IconComponent, LogoComponent, DatePipe],
  template: `
    <article class="cc">
      <header class="head">
        <span class="tab">C · CONTENT-RICH / EXPANDED INFO</span>
      </header>
      <div class="row">
        <div class="logo-col">
          <app-logo [name]="s().body" />
          <small>{{ s().body }}</small>
        </div>
        <div class="title-col">
          <app-badge tone="primary">REFERENCE STANDARD</app-badge>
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

      <section class="block">
        <strong class="block-title">Key details</strong>
        <div class="grid-2">
          <div>
            <small class="cell-label"><app-icon name="book" [size]="12" /> Authority</small>
            <span>{{ s().authority }}</span>
          </div>
          <div>
            <small class="cell-label"><app-icon name="target" [size]="12" /> Applicable scope</small>
            <span>{{ s().scope }}</span>
          </div>
          <div>
            <small class="cell-label"><app-icon name="sitemap" [size]="12" /> Classification</small>
            <span>{{ s().classification }}</span>
          </div>
          <div>
            <small class="cell-label"><app-icon name="calendar" [size]="12" /> Last updated</small>
            <span>{{ s().lastUpdated | date: 'mediumDate' }}</span>
          </div>
        </div>
      </section>

      <section class="block chain">
        <strong class="block-title">Authority chain</strong>
        <div class="chain-row">
          <span class="chain-node"><app-icon name="book" [size]="12" /> IBC Ch. 17</span>
          <app-icon name="arrow-right" [size]="12" />
          <span class="chain-node"><app-icon name="document" [size]="12" /> ACI 318-19</span>
          <app-icon name="arrow-right" [size]="12" />
          <span class="chain-node"><app-icon name="document" [size]="12" /> ASTM C31/C39</span>
        </div>
      </section>

      <section class="block">
        <strong class="block-title">Provides</strong>
        <div class="grid-4">
          <span class="pill">Design requirements</span>
          <span class="pill">Material requirements</span>
          <span class="pill">Construction requirements</span>
          <span class="pill">Acceptance criteria</span>
        </div>
      </section>

      <div class="actions">
        <a class="primary" [href]="s().upcodesUrl" target="_blank" rel="noopener">
          <app-icon name="external" [size]="14" /> Open Standard
        </a>
        <button type="button"><app-icon name="list" [size]="14" /> Key sections</button>
        <button type="button"><app-icon name="link" [size]="14" /> Referenced by (35)</button>
      </div>

      <div class="best-for purple">
        <app-icon name="sparkle" [size]="14" />
        <div>
          <strong>Best for:</strong>
          <span> Users who need more context and quick access to relationships.</span>
        </div>
      </div>
    </article>
  `,
  styles: [
    `
      .cc {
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
        grid-template-columns: 96px 1fr 100px;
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

      .block {
        border-top: 1px solid var(--color-border);
        padding: var(--sp-3) var(--sp-4);
      }
      .block-title {
        display: block;
        font-size: 11px;
        font-weight: 700;
        color: var(--color-neutral);
        text-transform: uppercase;
        letter-spacing: 0.08em;
        margin-bottom: var(--sp-2);
      }
      .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: var(--sp-3); }
      .grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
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
      .pill {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 4px;
        padding: 6px 10px;
        font-size: 12px;
        font-weight: 600;
        background: var(--color-neutral-soft);
        border: 1px solid var(--color-border);
        border-radius: var(--r-md);
      }

      .chain-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
      .chain-node {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 6px 10px;
        font-family: var(--font-mono);
        font-size: 12px;
        font-weight: 600;
        background: var(--color-surface);
        border: 1px solid var(--color-border);
        border-radius: var(--r-md);
      }
      .chain-node app-icon { color: var(--color-primary); }

      .actions {
        display: flex;
        gap: 6px;
        padding: var(--sp-3) var(--sp-4);
        border-top: 1px solid var(--color-border);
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
        background: var(--color-primary);
        color: white;
        border-color: var(--color-primary);
      }
      .actions .primary:hover { background: var(--color-primary-hover); }
      .actions button:hover, .actions a:hover { background: var(--color-neutral-soft); text-decoration: none; }

      .best-for {
        display: flex;
        gap: var(--sp-2);
        align-items: flex-start;
        padding: var(--sp-3) var(--sp-4);
        background: var(--color-primary-soft);
        border-top: 1px solid var(--color-border);
        font-size: 13px;
        color: var(--color-neutral-strong);
      }
      .best-for app-icon { color: var(--color-primary); margin-top: 2px; }
      .best-for strong { color: var(--color-primary); font-weight: 700; }
    `,
  ],
})
export class CardC {
  readonly s = input.required<Standard>();
}
