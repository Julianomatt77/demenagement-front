import { ChangeDetectionStrategy, Component, computed, inject, signal, DOCUMENT } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Meta } from '@angular/platform-browser';
import { ThemeService } from './services/theme.service';
import { SidebarComponent } from './components/ui/sidebar/sidebar.component';
import { FooterComponent } from './components/ui/footer/footer.component';

const MOBILE_BREAKPOINT = 768;

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SidebarComponent, FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(window:scroll)': 'onScroll()',
    '(window:resize)': 'updateIsMobile()',
  },
})
export class AppComponent {
  private readonly themeService = inject(ThemeService);
  private readonly metaService = inject(Meta);
  private readonly document = inject(DOCUMENT);

  readonly isMenuOpen = signal(false);
  readonly isMobile = signal(false);
  readonly showScrollTop = signal(false);
  readonly showScrollBottom = signal(false);

  readonly contentClass = computed(() =>
    !this.isMobile() && this.isMenuOpen() ? 'w-full sm:w-11/12 md:w-10/12' : 'w-full'
  );

  constructor() {
    this.document.documentElement.lang = 'fr';
    this.metaService.addTags([
      // ... same tags as before
    ]);
    this.updateIsMobile();
  }

  toggleMenu(): void {
    this.isMenuOpen.update(open => !open);
  }

  onMenuUpdate(isOpen: boolean): void {
    this.isMenuOpen.set(isOpen);
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  updateIsMobile(): void {
    const mobile = window.innerWidth < MOBILE_BREAKPOINT;
    this.isMobile.set(mobile);
    this.isMenuOpen.set(!mobile);
  }

  onScroll(): void {
    this.showScrollTop.set(window.scrollY > 200);

    const pageHeight = Math.max(
      document.body.scrollHeight,
      document.documentElement.scrollHeight,
      document.body.offsetHeight,
      document.documentElement.offsetHeight,
    );
    this.showScrollBottom.set(window.innerHeight + window.scrollY < pageHeight - 50);
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  scrollToBottom(): void {
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  }
}
