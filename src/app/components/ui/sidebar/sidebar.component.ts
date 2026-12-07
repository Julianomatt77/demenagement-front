import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { StorageService } from '../../../services/storage.service';
import { CommonService } from '../../../services/common.service';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidebarComponent {
  private readonly authService = inject(AuthService);
  private readonly storageService = inject(StorageService);
  private readonly commonService = inject(CommonService);
  private readonly router = inject(Router);

  readonly isMenuOpen = input(false);
  readonly isMobile = input(false);
  readonly updateMenuOpen = output<boolean>();
  
  readonly isLoggedIn = this.commonService.isLoggedIn;

  constructor() {
    if (this.storageService.isLoggedIn()) {
      this.commonService.setIsLoggedIn(true);
    }
  }

  // Ferme le menu après un clic sur un lien, uniquement sur mobile
  closeOnMobile(): void {
    if (this.isMobile() && this.isMenuOpen()) {
      this.updateMenuOpen.emit(false);
    }
  }

  logout(): void {
    this.authService.logout().subscribe(() => {
      this.router.navigateByUrl('');
      this.storageService.clean();
    });
    this.commonService.setIsLoggedIn(false);
    this.closeOnMobile();
  }
}
