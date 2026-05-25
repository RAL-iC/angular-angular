import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { StandardsStore } from '../../core/standards-store';
import { BODY_OPTIONS } from '../../core/standard.model';
import { IconComponent } from '../../ui/icon';
import { SimpleListCard } from './simple-list-card';

@Component({
  selector: 'app-simple-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, IconComponent, SimpleListCard],
  template: `
    <section class="page">
      <header>
        <h2>ALL APPLICABLE STANDARDS LIBRARY</h2>
      </header>

      <div class="filters">
        <div class="field">
          <label class="section-label" for="ss">Search all standards</label>
          <div class="input">
            <app-icon name="search" [size]="16" />
            <input
              id="ss"
              type="search"
              placeholder="Search body, code, title, scope, RC, discipline…"
              [ngModel]="store.query()"
              (ngModelChange)="store.setQuery($event)"
            />
          </div>
        </div>
        <div class="field body">
          <label class="section-label" for="sb">Standards body</label>
          <div class="input select">
            <select
              id="sb"
              [ngModel]="store.body()"
              (ngModelChange)="store.setBody($event)"
            >
              @for (opt of bodies; track opt.value) {
                <option [value]="opt.value">{{ opt.label }}</option>
              }
            </select>
            <app-icon name="chevron-down" [size]="14" />
          </div>
        </div>
      </div>

      <p class="meta">
        Showing
        <strong>{{ store.filtered().length }}</strong>
        of {{ store.all().length }} standards for the active scope
        <strong>{{ store.activeScope() }}</strong>.
        <a href="#">Show full crosswalk ({{ store.totalCrosswalk }} standards) →</a>
      </p>

      @if (store.filtered().length === 0) {
        <div class="empty">
          <app-icon name="alert-circle" [size]="18" />
          <strong>No standards match the current filter.</strong>
        </div>
      } @else {
        <ul class="grid">
          @for (s of store.filtered(); track s.id) {
            <li><app-simple-list-card [s]="s" /></li>
          }
        </ul>
      }
    </section>
  `,
  styles: [
    `
      .page {
        display: flex;
        flex-direction: column;
        gap: var(--sp-4);
      }
      h2 {
        font-size: 28px;
        font-weight: 800;
        letter-spacing: -0.01em;
        border-bottom: 1px solid var(--color-border);
        padding-bottom: var(--sp-3);
      }
      .filters {
        display: grid;
        grid-template-columns: 1fr 220px;
        gap: var(--sp-4);
        align-items: end;
      }
      .field { display: flex; flex-direction: column; gap: 6px; }
      .input {
        display: flex;
        align-items: center;
        gap: var(--sp-2);
        padding: 10px 12px;
        background: var(--color-surface);
        border: 1px solid var(--color-border);
        border-radius: var(--r-md);
      }
      .input:focus-within {
        border-color: var(--color-primary);
        box-shadow: 0 0 0 3px var(--color-primary-soft);
      }
      .input app-icon { color: var(--color-neutral); }
      input, select {
        flex: 1;
        border: none;
        background: transparent;
        font: inherit;
        outline: none;
      }
      .select { position: relative; }
      select { appearance: none; padding-right: var(--sp-4); cursor: pointer; }
      .meta { font-size: 13px; color: var(--color-neutral); }
      .meta strong { color: var(--color-neutral-strong); }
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
      @media (max-width: 720px) {
        .filters { grid-template-columns: 1fr; }
      }
    `,
  ],
})
export class SimpleListPage {
  protected readonly store = inject(StandardsStore);
  protected readonly bodies = BODY_OPTIONS;
}
