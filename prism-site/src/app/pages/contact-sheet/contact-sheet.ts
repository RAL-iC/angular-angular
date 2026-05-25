import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { StandardsStore } from '../../core/standards-store';
import { BadgeComponent, BadgeTone } from '../../ui/badge';
import { IconComponent } from '../../ui/icon';
import { BodyCode, Standard } from '../../core/standard.model';

const LOGO_SRC: Record<BodyCode, string> = {
  ICC: 'logos/icc.svg',
  NYC: 'logos/nyc-dob.png',
  ACI: 'logos/aci.png',
  ASTM: 'logos/astm.svg',
};

const LOGO_ALT: Record<BodyCode, string> = {
  ICC: 'International Code Council',
  NYC: 'NYC Department of Buildings',
  ACI: 'American Concrete Institute',
  ASTM: 'ASTM International',
};

@Component({
  selector: 'app-contact-sheet',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BadgeComponent, IconComponent, DatePipe],
  template: `
    <section class="page">
      <header class="page-head">
        <div>
          <h2>Standards contact sheet</h2>
          <p class="muted">
            All {{ store.all().length }} standards in the library — official publishing-organization
            logos used as the library icon, thumbnail and card avatar asset.
          </p>
        </div>
        <div class="legend">
          <span><app-icon name="check-circle" [size]="14" /> Active</span>
          <span><app-icon name="clock" [size]="14" /> Pending</span>
          <span><app-icon name="alert-circle" [size]="14" /> High risk</span>
        </div>
      </header>

      <ul class="grid">
        @for (s of store.all(); track s.id) {
          <li class="tile">
            <div class="thumb" [attr.data-body]="s.body">
              <img
                class="thumb-logo"
                [src]="logoSrc(s.body)"
                [alt]="logoAlt(s.body)"
                loading="lazy"
              />
            </div>
            <div class="body">
              <div class="row">
                <strong>{{ s.body }}</strong>
                <span class="sep">·</span>
                <span class="code">{{ s.code }}</span>
              </div>
              <h3>{{ s.title }}</h3>
              <p class="muted">{{ s.subtitle }}</p>
              <div class="tags">
                <app-badge tone="neutral">{{ s.scopeCode }}</app-badge>
                <app-badge tone="neutral">{{ s.discipline }}</app-badge>
                <app-badge [tone]="riskTone(s)">{{ s.risk }}</app-badge>
              </div>
              <div class="meta">
                <span class="status" [class.pending]="s.status === 'PENDING_UPDATE'">
                  <app-icon
                    [name]="s.status === 'ACTIVE' ? 'check-circle' : 'clock'"
                    [size]="14"
                  />
                  {{ s.status === 'ACTIVE' ? 'Active' : 'Pending update' }}
                </span>
                <small>{{ s.edition }}</small>
                <small>{{ s.lastUpdated | date: 'MMM y' }}</small>
              </div>
            </div>
          </li>
        }
      </ul>

      <footer class="sheet-foot">
        <small class="muted">
          Logos are the property of their respective owners — used here to identify each
          publishing organization in this standards directory.
        </small>
      </footer>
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
      h2 {
        font-size: 24px;
        font-weight: 800;
        letter-spacing: -0.01em;
      }
      .muted { color: var(--color-neutral); font-size: 13px; }
      .legend {
        display: flex;
        gap: var(--sp-4);
        font-size: 13px;
        color: var(--color-neutral);
      }
      .legend span {
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      .legend app-icon { color: var(--color-primary); }

      .grid {
        list-style: none;
        padding: 0;
        margin: 0;
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        gap: var(--sp-4);
      }
      .tile {
        background: var(--color-surface);
        border: 1px solid var(--color-border);
        border-radius: var(--r-lg);
        box-shadow: var(--shadow-sm);
        overflow: hidden;
        display: flex;
        flex-direction: column;
        transition: box-shadow 160ms ease, transform 160ms ease;
      }
      .tile:hover {
        box-shadow: var(--shadow-md);
        transform: translateY(-1px);
      }
      .thumb {
        height: 132px;
        display: grid;
        place-items: center;
        background: var(--color-bg);
        border-bottom: 1px solid var(--color-border);
        padding: var(--sp-4);
      }
      .thumb-logo {
        max-width: 100%;
        max-height: 100%;
        width: auto;
        height: auto;
        object-fit: contain;
      }
      .thumb[data-body='NYC'] .thumb-logo { max-height: 92px; }
      .thumb[data-body='ICC'] .thumb-logo,
      .thumb[data-body='ASTM'] .thumb-logo { max-width: 80%; }
      .thumb[data-body='ACI'] .thumb-logo { max-width: 70%; }
      .body {
        padding: var(--sp-4);
        display: flex;
        flex-direction: column;
        gap: 6px;
        flex: 1;
      }
      .row {
        display: flex;
        gap: 6px;
        align-items: baseline;
        font-size: 13px;
        font-weight: 700;
      }
      .row .code { font-family: var(--font-mono); }
      .row .sep { color: var(--color-neutral); }
      h3 {
        font-size: 16px;
        font-weight: 700;
        margin-top: 2px;
      }
      .tags {
        display: flex;
        gap: 4px;
        flex-wrap: wrap;
        margin-top: var(--sp-1);
      }
      .meta {
        display: flex;
        gap: var(--sp-3);
        align-items: center;
        margin-top: auto;
        padding-top: var(--sp-3);
        border-top: 1px dashed var(--color-border);
      }
      .status {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        color: var(--color-success);
        font-size: 12px;
        font-weight: 700;
      }
      .status.pending { color: var(--color-warning); }
      .meta small {
        color: var(--color-neutral);
        font-size: 11px;
        font-family: var(--font-mono);
      }

      .sheet-foot {
        padding: var(--sp-3) 0;
        border-top: 1px solid var(--color-border);
      }
    `,
  ],
})
export class ContactSheetPage {
  protected readonly store = inject(StandardsStore);

  protected logoSrc(b: BodyCode): string {
    return LOGO_SRC[b];
  }

  protected logoAlt(b: BodyCode): string {
    return LOGO_ALT[b];
  }

  protected riskTone(s: Standard): BadgeTone {
    switch (s.risk) {
      case 'HIGH':
        return 'danger';
      case 'MEDIUM':
        return 'warning';
      default:
        return 'success';
    }
  }
}
