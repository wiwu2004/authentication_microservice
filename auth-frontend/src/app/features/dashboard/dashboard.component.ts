import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  private readonly authService = inject(AuthService);

  accessToken = '';
  refreshToken = '';
  refreshing = false;
  refreshMessage = '';

  ngOnInit(): void {
    this.loadTokens();
  }

  loadTokens(): void {
    this.accessToken = this.authService.getAccessToken() ?? '';
    this.refreshToken = this.authService.getRefreshToken() ?? '';
  }

  doRefresh(): void {
    this.refreshing = true;
    this.refreshMessage = '';

    this.authService.refresh().subscribe({
      next: () => {
        this.loadTokens();
        this.refreshMessage = 'Access token renovado com sucesso!';
        this.refreshing = false;
      },
      error: () => {
        this.refreshMessage = 'Falha ao renovar token.';
        this.refreshing = false;
      }
    });
  }

  logout(): void {
    this.authService.logout();
  }

  truncate(token: string): string {
    if (!token) return '—';
    return token.length > 40 ? `${token.substring(0, 40)}…` : token;
  }
}
