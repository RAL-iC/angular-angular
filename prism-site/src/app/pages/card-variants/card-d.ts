import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Standard } from '../../core/standard.model';
import { BadgeComponent } from '../../ui/badge';
import { IconComponent } from '../../ui/icon';
import { LogoComponent } from '../../ui/logo';

@Component({
  selector: 'app-card-d',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BadgeComponent, IconComponent, LogoComponent],
  template: `
    <article class="cd">
      <header class="head">
        <span class="tab">D · WORKFLOW / INSPECTION FOCUSED</span>
      </header>

      <div class="row">
        <div class="logo-col">
          <app-logo [name]="s().body" />
          <small>{{ s().body }}</small>
        </div>
        <div class="title-col">
          <app-badge tone="primary">NYC REGULATION</app-badge>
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

      <section class="workflow">
        <strong class="block-title">Inspection workflow impact</strong>
        <ol class="steps">
          <li>
            <span class="step-mark"><app-icon name="target" [size]="16" /></span>
            <strong>Scope mapping</strong>
            <small>Determines required SI categories</small>
          </li>
          <li>
            <span class="step-mark"><app-icon name="people" [size]="16" /></span>
            <strong>Qualification</strong>
            <small>Maps to SIA requirements</small>
          </li>
          <li>
            <span class="step-mark"><app-icon name="list" [size]="16" /></span>
            <strong>Inspection</strong>
            <small>Executes per mapped scope</small>
          </li>
          <li>
            <span class="step-mark"><app-icon name="document" [size]="16" /></span>
            <strong>Reporting</strong>
            <small>Submit per DOB requirements</small>
          </li>
        </ol>
      </section>

      <section class="two-cols">
        <div>
          <strong class="block-title">Required credentials</strong>
          <ul>
            <li><app-icon name="check-circle" [size]="12" /> NYC Special Inspection Agency (SIA)</li>
            <li><app-icon name="check-circle" [size]="12" /> ACI Concrete Field Testing Technician</li>
            <li><app-icon name="check-circle" [size]="12" /> ICC Reinforced Concrete SI</li>
            <li><a href="#">+ View all requirements</a></li>
          </ul>
        </div>
        <div>
          <strong class="block-title">Deliverables</strong>
          <ul>
            <li><app-icon name="document" [size]="12" /> SIA Daily Report</li>
            <li><app-icon name="document" [size]="12" /> Cylinder Test Report</li>
            <li><app-icon name="document" [size]="12" /> Witness / Hold Point Sign-off</li>
            <li><a href="#">+ View all templates</a></li>
          </ul>
        </div>
      </section>

      <div class="actions">
        <a class="primary" [href]="s().upcodesUrl" target="_blank" rel="noopener">
          <app-icon name="external" [size]="14" /> Open Appendix A (PDF)
        </a>
        <button type="button"><app-icon name="grid" [size]="14" /> View Matrix</button>
        <button type="button"><app-icon name="sitemap" [size]="14" /> Authority Chain</button>
      </div>

      <div class="best-for blue">
        <app-icon name="sparkle" [size]="14" />
        <div>
          <strong>Best for:</strong>
          <span> Field users focused on execution, deliverables and compliance tasks.</span>
        </div>
      </div>
    </article>
  `,
  styles: [
    `
      .cd {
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

      .block-title {
        display: block;
        font-size: 11px;
        font-weight: 700;
        color: var(--color-primary);
        text-transform: uppercase;
        letter-spacing: 0.08em;
        margin-bottom: var(--sp-3);
      }
      .workflow {
        border-top: 1px solid var(--color-border);
        padding: var(--sp-4);
        background: var(--color-primary-soft);
      }
      .steps {
        list-style: none;
        padding: 0;
        margin: 0;
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: var(--sp-2);
        position: relative;
      }
      .steps li {
        background: var(--color-surface);
        border: 1px solid color-mix(in srgb, var(--color-primary) 25%, white);
        border-radius: var(--r-md);
        padding: var(--sp-3);
        text-align: center;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
      }
      .step-mark {
        width: 32px;
        height: 32px;
        display: grid;
        place-items: center;
        background: var(--color-primary);
        color: white;
        border-radius: 999px;
        margin-bottom: 4px;
      }
      .steps strong { font-size: 13px; }
      .steps small { color: var(--color-neutral); font-size: 11px; }

      .two-cols {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: var(--sp-4);
        padding: var(--sp-4);
        border-top: 1px solid var(--color-border);
      }
      .two-cols ul {
        list-style: none;
        padding: 0;
        margin: 0;
        display: flex;
        flex-direction: column;
        gap: 6px;
        font-size: 13px;
      }
      .two-cols li {
        display: inline-flex;
        gap: 6px;
        align-items: center;
      }
      .two-cols app-icon { color: var(--color-success); }
      .two-cols a { font-size: 13px; }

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
        background: #2563EB;
        color: white;
        border-color: #2563EB;
      }
      .actions .primary:hover { background: #1D4ED8; }
      .actions button:hover, .actions a:hover { background: var(--color-neutral-soft); text-decoration: none; }

      .best-for {
        display: flex;
        gap: var(--sp-2);
        align-items: flex-start;
        padding: var(--sp-3) var(--sp-4);
        border-top: 1px solid var(--color-border);
        font-size: 13px;
        color: var(--color-neutral-strong);
      }
      .best-for.blue {
        background: #E0F2FE;
      }
      .best-for app-icon { color: #2563EB; margin-top: 2px; }
      .best-for strong { color: #2563EB; font-weight: 700; }

      @media (max-width: 720px) {
        .steps { grid-template-columns: 1fr 1fr; }
        .two-cols { grid-template-columns: 1fr; }
      }
    `,
  ],
})
export class CardD {
  readonly s = input.required<Standard>();
}
