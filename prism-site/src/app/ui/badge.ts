import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type BadgeTone =
  | 'neutral'
  | 'primary'
  | 'success'
  | 'danger'
  | 'warning';

@Component({
  selector: 'app-badge',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<span class="badge" [attr.data-tone]="tone()">
    <ng-content />
  </span>`,
  styles: [
    `
      .badge {
        display: inline-flex;
        align-items: center;
        gap: var(--sp-1);
        padding: 2px 8px;
        border-radius: var(--r-sm);
        font-size: var(--fs-caption);
        font-weight: 600;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        white-space: nowrap;
        font-family: var(--font-mono);
      }
      .badge[data-tone='neutral'] {
        background: var(--color-neutral-soft);
        color: var(--color-neutral-strong);
        border: 1px solid var(--color-border);
      }
      .badge[data-tone='primary'] {
        background: var(--color-primary-soft);
        color: var(--color-primary);
        border: 1px solid color-mix(in srgb, var(--color-primary) 25%, white);
      }
      .badge[data-tone='success'] {
        background: var(--color-success-soft);
        color: var(--color-success);
        border: 1px solid color-mix(in srgb, var(--color-success) 25%, white);
      }
      .badge[data-tone='danger'] {
        background: var(--color-high-risk-soft);
        color: var(--color-high-risk);
        border: 1px solid color-mix(in srgb, var(--color-high-risk) 25%, white);
      }
      .badge[data-tone='warning'] {
        background: var(--color-warning-soft);
        color: var(--color-warning);
        border: 1px solid color-mix(in srgb, var(--color-warning) 25%, white);
      }
    `,
  ],
})
export class BadgeComponent {
  readonly tone = input<BadgeTone>('neutral');
}
