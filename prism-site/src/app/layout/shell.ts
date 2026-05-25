import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './sidebar';
import { TopBarComponent } from './top-bar';

@Component({
  selector: 'app-shell',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, SidebarComponent, TopBarComponent],
  template: `
    <div class="shell">
      <app-sidebar />
      <div class="shell-main">
        <app-top-bar />
        <main class="content">
          <router-outlet />
        </main>
      </div>
    </div>
  `,
  styles: [
    `
      .shell {
        display: grid;
        grid-template-columns: 220px 1fr;
        min-height: 100vh;
        background: var(--color-bg);
      }
      .shell-main {
        display: flex;
        flex-direction: column;
        min-width: 0;
      }
      .content {
        padding: var(--sp-6) var(--sp-8) var(--sp-10);
        flex: 1;
      }
      @media (max-width: 880px) {
        .shell {
          grid-template-columns: 1fr;
        }
        app-sidebar { display: none; }
      }
    `,
  ],
})
export class ShellComponent {}
