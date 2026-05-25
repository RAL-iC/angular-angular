import { Injectable, computed, signal } from '@angular/core';
import { Standard, BodyCode } from './standard.model';
import { STANDARDS } from './standards.data';

export type BodyFilter = 'ALL' | BodyCode;

@Injectable({ providedIn: 'root' })
export class StandardsStore {
  readonly all = signal<Standard[]>(STANDARDS);
  readonly query = signal<string>('');
  readonly body = signal<BodyFilter>('ALL');
  readonly activeScope = signal<string>('RC1008 • CONCRETE • PRECAST');

  readonly filtered = computed<Standard[]>(() => {
    const q = this.query().trim().toLowerCase();
    const b = this.body();
    return this.all().filter((s) => {
      if (b !== 'ALL' && s.body !== b) return false;
      if (!q) return true;
      return [
        s.body,
        s.code,
        s.title,
        s.subtitle,
        s.scope,
        s.scopeCode,
        s.discipline,
        s.classification,
        s.bodyLabel,
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  });

  readonly totalCrosswalk = 552;

  setQuery(value: string): void {
    this.query.set(value);
  }

  setBody(value: BodyFilter): void {
    this.body.set(value);
  }
}
