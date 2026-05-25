import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { BodyCode } from '../core/standard.model';

export type LogoName = BodyCode | 'PRISM' | 'UPCODES';

interface LogoMeta {
  src: string;
  alt: string;
  bg?: string;
  pad?: string;
}

const LOGOS: Record<LogoName, LogoMeta | null> = {
  ICC: {
    src: 'logos/icc.svg',
    alt: 'International Code Council',
    bg: '#FFFFFF',
    pad: '8px',
  },
  NYC: {
    src: 'logos/nyc-dob.png',
    alt: 'NYC Department of Buildings',
    bg: '#FFFFFF',
    pad: '6px',
  },
  ACI: {
    src: 'logos/aci.png',
    alt: 'American Concrete Institute',
    bg: '#FFFFFF',
    pad: '8px',
  },
  ASTM: {
    src: 'logos/astm.svg',
    alt: 'ASTM International',
    bg: '#FFFFFF',
    pad: '10px',
  },
  UPCODES: {
    src: 'logos/upcodes.png',
    alt: 'UpCodes',
    bg: 'transparent',
    pad: '0',
  },
  PRISM: null,
};

@Component({
  selector: 'app-logo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (name() === 'PRISM') {
      <span class="prism" aria-hidden="true">
        <svg viewBox="0 0 32 32">
          <defs>
            <linearGradient id="prismGrad" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stop-color="#7C3AED" />
              <stop offset="1" stop-color="#3B0F7E" />
            </linearGradient>
          </defs>
          <polygon points="16,2 30,9 30,23 16,30 2,23 2,9" fill="url(#prismGrad)" />
          <polygon points="16,2 30,9 16,16 2,9" fill="white" fill-opacity="0.18" />
          <polygon points="16,16 30,9 30,23 16,30" fill="black" fill-opacity="0.18" />
        </svg>
      </span>
    } @else if (meta(); as m) {
      <span
        class="logo"
        [attr.data-name]="name()"
        [style.background]="m.bg"
        [style.padding]="m.pad"
      >
        <img [src]="m.src" [alt]="m.alt" />
      </span>
    }
  `,
  styles: [
    `
      :host {
        display: inline-flex;
        line-height: 0;
      }
      .logo {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: var(--logo-size, 80px);
        height: var(--logo-size, 80px);
        border-radius: var(--r-md);
        border: 1px solid var(--color-border);
        overflow: hidden;
        box-sizing: border-box;
      }
      .logo img {
        max-width: 100%;
        max-height: 100%;
        width: auto;
        height: auto;
        object-fit: contain;
      }
      .logo[data-name='UPCODES'] {
        width: auto;
        min-width: 110px;
        height: 32px;
        padding: 0;
        border: none;
        background: transparent;
      }
      .logo[data-name='UPCODES'] img {
        height: 28px;
        width: auto;
      }
      .prism {
        display: inline-flex;
      }
      .prism svg {
        width: 32px;
        height: 32px;
      }
    `,
  ],
})
export class LogoComponent {
  readonly name = input.required<LogoName>();
  readonly size = input<'sm' | 'md' | 'lg'>('md');
  readonly meta = computed(() => LOGOS[this.name()]);
}
