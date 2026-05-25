import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type IconName =
  | 'home'
  | 'grid'
  | 'target'
  | 'eye'
  | 'folder'
  | 'document'
  | 'chart'
  | 'gear'
  | 'search'
  | 'chevron-down'
  | 'chevron-right'
  | 'external'
  | 'check-circle'
  | 'alert-circle'
  | 'clock'
  | 'link'
  | 'book'
  | 'shield'
  | 'building'
  | 'people'
  | 'list'
  | 'calendar'
  | 'download'
  | 'filter'
  | 'arrow-right'
  | 'sitemap'
  | 'sparkle';

const PATHS: Record<IconName, string> = {
  home: 'M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1Z',
  grid: 'M4 4h7v7H4Zm9 0h7v7h-7ZM4 13h7v7H4Zm9 0h7v7h-7Z',
  target: 'M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18Zm0-4a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0-3a2 2 0 1 1 0-4 2 2 0 0 1 0 4Z',
  eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  folder: 'M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z',
  document: 'M6 3h8l5 5v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm8 0v5h5',
  chart: 'M4 20V10m6 10V4m6 16v-7m6 7H4',
  gear: 'M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8Zm9 4-2 .5-.4 1.4 1.1 1.6-1.4 1.4-1.6-1.1-1.4.4L15 19l-2 .5L11 19l-.7-1.8-1.4-.4-1.6 1.1-1.4-1.4 1.1-1.6-.4-1.4L4 13v-2l1.8-.7.4-1.4-1.1-1.6 1.4-1.4 1.6 1.1 1.4-.4L11 5l2-.5L15 5l.7 1.8 1.4.4 1.6-1.1 1.4 1.4-1.1 1.6.4 1.4L21 11Z',
  search: 'M21 21l-4.3-4.3M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z',
  'chevron-down': 'm6 9 6 6 6-6',
  'chevron-right': 'm9 6 6 6-6 6',
  external: 'M14 4h6v6m0-6L10 14M6 6h4M6 6v12h12v-4',
  'check-circle': 'M22 11.07V12a10 10 0 1 1-5.93-9.14M22 4 12 14.01l-3-3',
  'alert-circle': 'M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20Zm0 6v5m0 3.5h.01',
  clock: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 6v4l3 2',
  link: 'M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1m-3 9a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1',
  book: 'M4 5a2 2 0 0 1 2-2h12v18H6a2 2 0 0 1-2-2Zm0 0v14',
  shield: 'M12 2 4 5v6c0 5 3.4 9.5 8 11 4.6-1.5 8-6 8-11V5l-8-3Z',
  building: 'M4 21V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16M9 9h.01M9 13h.01M9 17h.01M15 9h.01M15 13h.01M15 17h.01M3 21h18',
  people: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z',
  list: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
  calendar: 'M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Zm0 4h18M8 3v4m8-4v4',
  download: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4m4-5 5 5 5-5m-5 5V3',
  filter: 'M3 4h18l-7 8v6l-4 2v-8L3 4Z',
  'arrow-right': 'M5 12h14m-6-7 7 7-7 7',
  sitemap: 'M12 3v4M5 17v4m14-4v4M5 7h14M5 17h14M5 7v10m14-10v10M12 7v10',
  sparkle: 'm12 2 2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4Z',
};

@Component({
  selector: 'app-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<svg
    xmlns="http://www.w3.org/2000/svg"
    [attr.width]="size()"
    [attr.height]="size()"
    viewBox="0 0 24 24"
    fill="none"
    [attr.stroke]="filled() ? 'none' : 'currentColor'"
    [attr.fill]="filled() ? 'currentColor' : 'none'"
    stroke-width="1.75"
    stroke-linecap="round"
    stroke-linejoin="round"
    [attr.aria-hidden]="true"
  >
    <path [attr.d]="d()" />
  </svg>`,
  styles: [
    `
      :host {
        display: inline-flex;
        line-height: 0;
      }
    `,
  ],
})
export class IconComponent {
  readonly name = input.required<IconName>();
  readonly size = input<number>(16);
  readonly filled = input<boolean>(false);

  readonly d = computed(() => PATHS[this.name()]);
}
