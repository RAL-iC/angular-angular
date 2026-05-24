import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { StandardsStore } from '../../core/standards-store';
import { SearchBarComponent } from './search-bar';
import { StandardCardComponent } from './standard-card';
import { IconComponent } from '../../ui/icon';

@Component({
  selector: 'app-library',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SearchBarComponent, StandardCardComponent, IconComponent],
  template: `
    <section class="library">
      <app-search-bar />

      <div class="result-row">
        <p class="muted">
          Showing
          <strong>{{ store.filtered().length }}</strong>
          of {{ store.all().length }} standards for the active scope
          <strong>{{ store.activeScope() }}</strong>
        </p>
        <a class="crosswalk" href="#">
          Show full crosswalk ({{ store.totalCrosswalk }} standards)
          <app-icon name="arrow-right" [size]="14" />
        </a>
      </div>

      @if (store.filtered().length === 0) {
        <div class="empty">
          <app-icon name="alert-circle" [size]="20" />
          <strong>No standards match the current filter.</strong>
          <small>Try clearing the search term or selecting a different standards body.</small>
        </div>
      } @else {
        <ul class="grid">
          @for (s of store.filtered(); track s.id) {
            <li>
              <app-standard-card [s]="s" />
            </li>
          }
        </ul>
      }
    </section>
  `,
  styles: [
    `
      .library {
        display: flex;
        flex-direction: column;
        gap: var(--sp-4);
      }
      .result-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: var(--sp-3);
        padding: 0 var(--sp-1);
      }
      .result-row .muted { font-size: 13px; }
      .crosswalk {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-weight: 700;
        font-size: 13px;
        color: var(--color-primary);
        text-decoration: underline;
      }
      .grid {
        list-style: none;
        padding: 0;
        margin: 0;
        display: flex;
        flex-direction: column;
        gap: var(--sp-4);
      }
      .empty {
        background: var(--color-surface);
        border: 1px dashed var(--color-border);
        border-radius: var(--r-lg);
        padding: var(--sp-8);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
        text-align: center;
        color: var(--color-neutral);
      }
      .empty strong { color: var(--color-neutral-strong); }
    `,
  ],
})
export class LibraryPage {
  protected readonly store = inject(StandardsStore);
}
