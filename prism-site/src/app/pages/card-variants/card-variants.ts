import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { StandardsStore } from '../../core/standards-store';
import { CardB } from './card-b';
import { CardC } from './card-c';
import { CardD } from './card-d';
import { IconComponent } from '../../ui/icon';

@Component({
  selector: 'app-card-variants',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CardB, CardC, CardD, IconComponent],
  template: `
    <section class="page">
      <header class="page-head">
        <div>
          <h2>PRISM Standards Library — Card Mockups (3 of 4)</h2>
          <p class="muted">Alternate card layouts for review.</p>
        </div>
        <div class="legend">
          <span class="legend-item"><app-icon name="check-circle" [size]="14" /> Active</span>
          <span class="legend-item"><app-icon name="clock" [size]="14" /> Pending update</span>
          <span class="legend-item"><app-icon name="alert-circle" [size]="14" /> High risk</span>
          <span class="legend-item"><app-icon name="link" [size]="14" /> Referenced</span>
        </div>
      </header>

      @if (icc(); as icc) {
        <div class="grid">
          <app-card-b [s]="icc" />
          @if (aci(); as aci) {
            <app-card-c [s]="aci" />
          }
          @if (nyc(); as nyc) {
            <app-card-d [s]="nyc" />
          }
        </div>
      }

      <section class="common">
        <h3 class="section-label">Common elements across all card variants</h3>
        <div class="common-grid">
          <div class="common-item">
            <app-icon name="building" [size]="18" />
            <div>
              <strong>Authority logo</strong>
              <small class="muted">Official SVG asset</small>
            </div>
          </div>
          <div class="common-item">
            <app-icon name="book" [size]="18" />
            <div>
              <strong>Standard title</strong>
              <small class="muted">Clear, hierarchical</small>
            </div>
          </div>
          <div class="common-item">
            <app-icon name="target" [size]="18" />
            <div>
              <strong>Scope &amp; discipline</strong>
              <small class="muted">Normalized tags</small>
            </div>
          </div>
          <div class="common-item">
            <app-icon name="alert-circle" [size]="18" />
            <div>
              <strong>Risk / status</strong>
              <small class="muted">Visual indicators</small>
            </div>
          </div>
          <div class="common-item">
            <app-icon name="sitemap" [size]="18" />
            <div>
              <strong>Authority chain</strong>
              <small class="muted">Relationship path</small>
            </div>
          </div>
          <div class="common-item">
            <app-icon name="external" [size]="18" />
            <div>
              <strong>Action bar</strong>
              <small class="muted">Contextual actions</small>
            </div>
          </div>
          <div class="common-item">
            <app-icon name="document" [size]="18" />
            <div>
              <strong>Metadata</strong>
              <small class="muted">Key attributes</small>
            </div>
          </div>
          <div class="common-item">
            <app-icon name="grid" [size]="18" />
            <div>
              <strong>Responsive</strong>
              <small class="muted">All devices supported</small>
            </div>
          </div>
        </div>
      </section>
    </section>
  `,
  styles: [
    `
      .page {
        display: flex;
        flex-direction: column;
        gap: var(--sp-6);
      }
      .page-head {
        display: flex;
        justify-content: space-between;
        align-items: flex-end;
        gap: var(--sp-4);
        flex-wrap: wrap;
      }
      h2 { font-size: 22px; font-weight: 800; }
      .muted { color: var(--color-neutral); font-size: 13px; }
      .legend {
        display: flex;
        gap: var(--sp-4);
        flex-wrap: wrap;
        font-size: 13px;
        color: var(--color-neutral);
      }
      .legend-item {
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      .legend-item app-icon { color: var(--color-primary); }

      .grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: var(--sp-4);
      }
      @media (max-width: 1100px) {
        .grid { grid-template-columns: 1fr; }
      }

      .common {
        background: var(--color-surface);
        border: 1px solid var(--color-border);
        border-radius: var(--r-lg);
        padding: var(--sp-4) var(--sp-6);
      }
      .common-grid {
        margin-top: var(--sp-3);
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: var(--sp-3);
      }
      .common-item {
        display: flex;
        gap: var(--sp-2);
        align-items: flex-start;
        padding: var(--sp-2);
      }
      .common-item app-icon { color: var(--color-primary); margin-top: 2px; }
      .common-item strong { display: block; font-size: 13px; }
      @media (max-width: 800px) {
        .common-grid { grid-template-columns: 1fr 1fr; }
      }
    `,
  ],
})
export class CardVariantsPage {
  protected readonly store = inject(StandardsStore);

  protected readonly icc = computed(() =>
    this.store.all().find((s) => s.id === 'icc-ibc-ch17'),
  );
  protected readonly aci = computed(() =>
    this.store.all().find((s) => s.id === 'aci-318-19'),
  );
  protected readonly nyc = computed(() =>
    this.store.all().find((s) => s.id === 'nyc-dob-1rcny-101-06-appa'),
  );
}
