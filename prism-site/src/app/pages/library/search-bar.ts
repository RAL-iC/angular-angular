import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IconComponent } from '../../ui/icon';
import { BODY_OPTIONS } from '../../core/standard.model';
import { StandardsStore } from '../../core/standards-store';

@Component({
  selector: 'app-search-bar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, IconComponent],
  template: `
    <div class="bar">
      <div class="field search">
        <label class="section-label" for="search">Search all standards</label>
        <div class="input">
          <app-icon name="search" [size]="16" />
          <input
            id="search"
            type="search"
            placeholder="Search by body, code, title, scope, RC, discipline…"
            [ngModel]="store.query()"
            (ngModelChange)="store.setQuery($event)"
            autocomplete="off"
          />
        </div>
      </div>
      <div class="field body">
        <label class="section-label" for="body">Standards body</label>
        <div class="input select">
          <select
            id="body"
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
  `,
  styles: [
    `
      .bar {
        display: grid;
        grid-template-columns: 1fr 220px;
        gap: var(--sp-4);
        align-items: end;
        background: var(--color-surface);
        padding: var(--sp-4) var(--sp-4);
        border: 1px solid var(--color-border);
        border-radius: var(--r-lg);
        box-shadow: var(--shadow-sm);
      }
      .field { display: flex; flex-direction: column; gap: 6px; }
      .input {
        display: flex;
        align-items: center;
        gap: var(--sp-2);
        padding: 8px 12px;
        background: var(--color-bg);
        border: 1px solid var(--color-border);
        border-radius: var(--r-md);
        transition: border-color 120ms ease, box-shadow 120ms ease;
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
        color: var(--color-neutral-strong);
        outline: none;
      }
      .select {
        cursor: pointer;
        position: relative;
      }
      select {
        appearance: none;
        cursor: pointer;
        padding-right: var(--sp-4);
      }
      @media (max-width: 720px) {
        .bar { grid-template-columns: 1fr; }
      }
    `,
  ],
})
export class SearchBarComponent {
  protected readonly store = inject(StandardsStore);
  protected readonly bodies = BODY_OPTIONS;
}
