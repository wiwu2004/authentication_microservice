import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { LoginRequest, LoginResponse, RegisterRequest, User } from '../models/auth.model';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private readonly ACCESS_TOKEN_KEY = 'access_token';
  private readonly REFRESH_TOKEN_KEY = 'refresh_token';

  private loggedIn$ = new BehaviorSubject<boolean>(this.hasToken());

  get isLoggedIn$(): Observable<boolean> {
    return this.loggedIn$.asObservable();
  }

  // POST /auth/register
  register(request: RegisterRequest): Observable<User> {
    return this.http.post<User>(`${environment.apiUrl}/auth/register`, request);
  }

  // POST /auth/login
  login(request: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${environment.apiUrl}/auth/login`, request).pipe(
      tap(response => this.saveTokens(response))
    );
  }

  // POST /auth/refresh?refreshToken=...
  refresh(): Observable<LoginResponse> {
    const refreshToken = this.getRefreshToken();
    const params = new HttpParams().set('refreshToken', refreshToken ?? '');

    return this.http.post<LoginResponse>(`${environment.apiUrl}/auth/refresh`, null, { params }).pipe(
      tap(response => this.saveTokens(response))
    );
  }

  // POST /auth/logout?refreshToken=...
  logout(): void {
    const refreshToken = this.getRefreshToken();
    const params = new HttpParams().set('refreshToken', refreshToken ?? '');

    this.http.post(`${environment.apiUrl}/auth/logout`, null, { params, responseType: 'text' })
      .subscribe({ complete: () => this.clearSession() });
  }

  getAccessToken(): string | null {
    return localStorage.getItem(this.ACCESS_TOKEN_KEY);
  }

  getRefreshToken(): string | null {
    return localStorage.getItem(this.REFRESH_TOKEN_KEY);
  }

  private saveTokens(response: LoginResponse): void {
    localStorage.setItem(this.ACCESS_TOKEN_KEY, response.accessToken);
    localStorage.setItem(this.REFRESH_TOKEN_KEY, response.refreshToken);
    this.loggedIn$.next(true);
  }

  private clearSession(): void {
    localStorage.removeItem(this.ACCESS_TOKEN_KEY);
    localStorage.removeItem(this.REFRESH_TOKEN_KEY);
    this.loggedIn$.next(false);
    this.router.navigate(['/auth/login']);
  }

  private hasToken(): boolean {
    return !!localStorage.getItem(this.ACCESS_TOKEN_KEY);
  }
}
