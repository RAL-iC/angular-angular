import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { BodyCode } from '../core/standard.model';

export type LogoName = BodyCode | 'PRISM' | 'UPCODES';

@Component({
  selector: 'app-logo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<span class="logo" [attr.data-name]="name()" [attr.data-size]="size()">
    @switch (name()) {
      @case ('PRISM') {
        <svg viewBox="0 0 32 32" aria-hidden="true">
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
      }
      @case ('ICC') {
        <svg viewBox="0 0 96 96" aria-hidden="true">
          <rect width="96" height="96" rx="6" fill="#0F5132" />
          <g fill="white">
            <circle cx="48" cy="48" r="28" fill="none" stroke="white" stroke-width="3" />
            <path d="M20 48h56M48 20v56M28 28l40 40M68 28L28 68" stroke="white" stroke-width="2" fill="none" />
            <text x="48" y="86" font-family="Inter, sans-serif" font-size="9" font-weight="700" text-anchor="middle" fill="white" letter-spacing="0.5">ICC</text>
            <text x="48" y="62" font-family="Inter, sans-serif" font-size="7" font-weight="700" text-anchor="middle" fill="white" letter-spacing="0.4">INTERNATIONAL</text>
            <text x="48" y="70" font-family="Inter, sans-serif" font-size="7" font-weight="700" text-anchor="middle" fill="white" letter-spacing="0.4">CODE COUNCIL</text>
          </g>
        </svg>
      }
      @case ('NYC') {
        <svg viewBox="0 0 96 96" aria-hidden="true">
          <rect width="96" height="96" rx="6" fill="white" stroke="#CBD5E1" />
          <rect x="4" y="36" width="88" height="24" fill="#1D3F8B" />
          <text x="48" y="54" font-family="Inter, sans-serif" font-size="18" font-weight="800" text-anchor="middle" fill="white" letter-spacing="-0.5">NYC</text>
          <text x="48" y="74" font-family="Inter, sans-serif" font-size="9" font-weight="700" text-anchor="middle" fill="#1D3F8B" letter-spacing="0.4">Buildings</text>
        </svg>
      }
      @case ('ACI') {
        <svg viewBox="0 0 96 96" aria-hidden="true">
          <rect width="96" height="96" rx="6" fill="white" stroke="#CBD5E1" />
          <g transform="translate(48 48)">
            <circle r="22" fill="none" stroke="#DC2626" stroke-width="6" />
            <circle r="22" fill="none" stroke="#0EA5E9" stroke-width="6" stroke-dasharray="35 200" transform="rotate(120)" />
            <circle r="22" fill="none" stroke="#16A34A" stroke-width="6" stroke-dasharray="35 200" transform="rotate(240)" />
          </g>
          <text x="48" y="86" font-family="Inter, sans-serif" font-size="11" font-weight="800" text-anchor="middle" fill="#0F172A" letter-spacing="2">aci</text>
        </svg>
      }
      @case ('ASTM') {
        <svg viewBox="0 0 96 96" aria-hidden="true">
          <rect width="96" height="96" rx="6" fill="white" stroke="#CBD5E1" />
          <path d="M20 24h56v18H20zM20 54h56v18H20z" fill="#0F172A" />
          <text x="48" y="38" font-family="Inter, sans-serif" font-size="11" font-weight="800" text-anchor="middle" fill="white" letter-spacing="2">ASTM</text>
          <text x="48" y="68" font-family="Inter, sans-serif" font-size="9" font-weight="700" text-anchor="middle" fill="white" letter-spacing="1">INTL</text>
        </svg>
      }
      @case ('UPCODES') {
        <svg viewBox="0 0 120 32" aria-hidden="true">
          <g transform="translate(2 4)">
            <polygon points="0,12 12,0 24,12 24,24 12,32 0,24" fill="#5B21B6" transform="scale(0.75)" />
            <polygon points="0,12 12,0 24,12 12,12" fill="#7C3AED" transform="scale(0.75)" opacity="0.6" />
          </g>
          <text x="30" y="22" font-family="Inter, sans-serif" font-size="16" font-weight="800" fill="#5B21B6" letter-spacing="-0.4">upcodes</text>
        </svg>
      }
    }
  </span>`,
  styles: [
    `
      .logo {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        line-height: 0;
      }
      .logo svg {
        width: var(--logo-w, 64px);
        height: var(--logo-h, 64px);
      }
      .logo[data-name='UPCODES'] svg {
        width: var(--logo-w, 120px);
        height: var(--logo-h, 32px);
      }
      .logo[data-name='PRISM'] svg {
        width: var(--logo-w, 32px);
        height: var(--logo-h, 32px);
      }
    `,
  ],
})
export class LogoComponent {
  readonly name = input.required<LogoName>();
  readonly size = input<'sm' | 'md' | 'lg'>('md');
}
