import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Standard } from '../../core/standard.model';
import { BadgeComponent } from '../../ui/badge';
import { IconComponent } from '../../ui/icon';
import { LogoComponent } from '../../ui/logo';

@Component({
  selector: 'app-simple-list-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BadgeComponent, IconComponent, LogoComponent],
  template: `
    <article class="row">
      <header class="head">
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
          <div class="tags">
            <app-badge tone="neutral">{{ s().scopeCode }}</app-badge>
            <app-badge tone="neutral">{{ s().discipline }}</app-badge>
            <app-badge [tone]="s().risk === 'HIGH' ? 'danger' : 'warning'">{{ s().risk }}</app-badge>
          </div>
        </div>
        <div class="action-col">
          <a class="open" [href]="s().upcodesUrl" target="_blank" rel="noopener">
            <app-icon name="external" [size]="14" /> Open in UpCodes
          </a>
          <a class="verified" [href]="s().upcodesUrl" target="_blank" rel="noopener">
            <app-logo name="UPCODES" />
            <small>Verified Source <app-icon name="check-circle" [size]="11" /></small>
          </a>
        </div>
      </header>

      <section class="panel">
        <div class="panel-left">
          <app-logo name="UPCODES" />
          <small>Official source</small>
        </div>
        <div class="panel-mid">
          <strong>{{ panelTitle() }}</strong>
          <small class="muted">{{ s().title }}</small>
          <a class="view-link" [href]="s().upcodesUrl" target="_blank" rel="noopener">
            <app-icon name="external" [size]="12" /> View in UpCodes
          </a>
        </div>
        <div class="panel-cols">
          <div>
            <small class="cell-label">Access</small>
            <ul>
              @for (a of s().access; track a) {
                <li><app-icon name="check-circle" [size]="12" /> {{ a }}</li>
              }
            </ul>
          </div>
          <div>
            <small class="cell-label">Features</small>
            <ul>
              @for (f of s().features; track f) {
                <li><app-icon name="check-circle" [size]="12" /> {{ f }}</li>
              }
            </ul>
          </div>
        </div>
      </section>
    </article>
  `,
  styles: [
    `
      .row {
        background: var(--color-surface);
        border: 1px solid var(--color-border);
        border-radius: var(--r-lg);
        box-shadow: var(--shadow-sm);
        overflow: hidden;
      }
      .head {
        display: grid;
        grid-template-columns: 110px 1fr 200px;
        gap: var(--sp-4);
        padding: var(--sp-4) var(--sp-6);
      }
      .logo-col { display: flex; flex-direction: column; align-items: center; gap: 4px; }
      .logo-col small { font-size: 11px; color: var(--color-neutral); font-weight: 600; }
      .title-col h3 { font-size: 18px; font-weight: 700; margin-top: 2px; }
      .title-line { display: flex; gap: 6px; font-weight: 700; }
      .title-line .code { font-family: var(--font-mono); }
      .sep { color: var(--color-neutral); }
      .muted { color: var(--color-neutral); font-size: 13px; }
      .tags { display: flex; gap: 4px; margin-top: var(--sp-3); flex-wrap: wrap; }

      .action-col {
        display: flex;
        flex-direction: column;
        gap: 6px;
        align-items: flex-end;
      }
      .open {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 8px 14px;
        border: 1px solid var(--color-border);
        border-radius: var(--r-md);
        color: var(--color-primary);
        font-weight: 600;
        font-size: 13px;
      }
      .open:hover { background: var(--color-primary); color: white; border-color: var(--color-primary); text-decoration: none; }
      .verified { display: inline-flex; flex-direction: column; align-items: flex-end; gap: 2px; }
      .verified small { color: var(--color-success); font-weight: 600; font-size: 11px; display: inline-flex; gap: 4px; align-items: center; }

      .panel {
        display: grid;
        grid-template-columns: 160px 1fr 1fr;
        gap: var(--sp-4);
        background: color-mix(in srgb, var(--color-bg) 60%, white);
        padding: var(--sp-4) var(--sp-6);
        border-top: 1px solid var(--color-border);
      }
      .panel-left {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 4px;
        background: var(--color-surface);
        border-radius: var(--r-md);
        border: 1px solid var(--color-border);
        padding: var(--sp-3);
      }
      .panel-left small { font-size: 11px; color: var(--color-neutral); font-weight: 600; }
      .panel-mid { display: flex; flex-direction: column; gap: 4px; }
      .panel-mid strong { font-size: 14px; }
      .view-link {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        color: var(--color-primary);
        font-weight: 600;
        font-size: 13px;
      }
      .panel-cols { display: grid; grid-template-columns: 1fr 1fr; gap: var(--sp-4); }
      .cell-label {
        display: block;
        font-size: 11px;
        font-weight: 700;
        color: var(--color-neutral);
        text-transform: uppercase;
        letter-spacing: 0.06em;
      }
      .panel-cols ul {
        list-style: none;
        padding: 0;
        margin: 6px 0 0 0;
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .panel-cols li {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 13px;
      }
      .panel-cols app-icon { color: var(--color-success); }

      @media (max-width: 900px) {
        .head { grid-template-columns: 80px 1fr; }
        .action-col { grid-column: 1 / -1; align-items: flex-start; }
        .panel { grid-template-columns: 1fr; }
        .panel-cols { grid-template-columns: 1fr 1fr; }
      }
    `,
  ],
})
export class SimpleListCard {
  readonly s = input.required<Standard>();

  panelTitle(): string {
    return `${this.s().edition}, ${this.s().code}`;
  }
}
