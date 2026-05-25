import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IconComponent, IconName } from '../ui/icon';
import { LogoComponent } from '../ui/logo';

interface Consideration {
  label: string;
  icon: IconName;
}

@Component({
  selector: 'app-top-bar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent, LogoComponent],
  template: `
    <header class="top">
      <div class="row tagline-row">
        <div class="title-block">
          <app-logo name="PRISM" />
          <div class="brand-copy">
            <h1>ALL APPLICABLE STANDARDS LIBRARY</h1>
            <small>Intelligent. Connected. Authoritative.</small>
          </div>
        </div>
        <div class="tagline">
          <strong>Intelligent. Connected. Authoritative.</strong>
          <small>Unified standards. Real-time intelligence. Verified sources.</small>
        </div>
      </div>

      <div class="row considerations" aria-label="Key considerations">
        <span class="row-label">Key Considerations</span>
        @for (c of items; track c.label) {
          <span class="chip">
            <app-icon [name]="c.icon" [size]="14" />
            {{ c.label }}
          </span>
        }
      </div>
    </header>
  `,
  styles: [
    `
      .top {
        background: var(--color-surface);
        border-bottom: 1px solid var(--color-border);
        padding: var(--sp-6) var(--sp-8) var(--sp-4);
        display: flex;
        flex-direction: column;
        gap: var(--sp-4);
      }
      .row {
        display: flex;
        align-items: center;
        gap: var(--sp-4);
      }
      .tagline-row {
        justify-content: space-between;
        flex-wrap: wrap;
        gap: var(--sp-6);
      }
      .title-block {
        display: flex;
        align-items: center;
        gap: var(--sp-3);
      }
      .brand-copy h1 {
        font-size: 26px;
        font-weight: 800;
        letter-spacing: -0.01em;
      }
      .brand-copy small {
        font-size: 12px;
        color: var(--color-neutral);
        font-weight: 500;
      }
      .tagline {
        text-align: right;
        display: flex;
        flex-direction: column;
      }
      .tagline strong {
        color: var(--color-primary);
        font-size: 13px;
        font-weight: 700;
      }
      .tagline small {
        font-size: 12px;
        color: var(--color-neutral);
      }
      .considerations {
        flex-wrap: wrap;
        padding-top: var(--sp-2);
        border-top: 1px solid var(--color-border);
      }
      .row-label {
        font-size: 13px;
        font-weight: 700;
        color: var(--color-neutral-strong);
        margin-right: var(--sp-2);
      }
      .chip {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 4px 10px;
        border-radius: 999px;
        font-size: 12px;
        font-weight: 500;
        color: var(--color-neutral);
        background: var(--color-neutral-soft);
        border: 1px solid var(--color-border);
      }
      .chip app-icon {
        color: var(--color-primary);
      }
    `,
  ],
})
export class TopBarComponent {
  readonly items: Consideration[] = [
    { label: 'Findability', icon: 'search' },
    { label: 'Credibility', icon: 'shield' },
    { label: 'Clarity', icon: 'clock' },
    { label: 'Efficiency', icon: 'people' },
    { label: 'Responsiveness', icon: 'sparkle' },
    { label: 'Actionability', icon: 'target' },
    { label: 'Accessibility', icon: 'eye' },
  ];
}
