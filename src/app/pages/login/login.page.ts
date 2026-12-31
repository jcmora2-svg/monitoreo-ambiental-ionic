import { Component, CUSTOM_ELEMENTS_SCHEMA, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  standalone: true,
  imports: [CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class LoginPage {
  private authService = inject(AuthService);
  private router = inject(Router);

  username = '';
  password = '';
  errorMessage = '';

  onLoginDirect(
    usuario: string | number | null | undefined,
    clave: string | number | null | undefined
  ): void {
    this.username = String(usuario ?? '').trim();
    this.password = String(clave ?? '').trim();
    this.onLogin();
  }

  onLogin(): void {
    this.errorMessage = '';

    const cleanUser = this.username.trim();
    const cleanPass = this.password.trim();

    if (!cleanUser || !cleanPass) {
      this.errorMessage = 'Ingresa usuario y contraseña para continuar.';
      return;
    }

    const ok = this.authService.login(cleanUser, cleanPass);
    if (ok) {
      this.password = '';
      this.router.navigateByUrl('/home', { replaceUrl: true });
    } else {
      this.errorMessage = 'Credenciales inválidas. Verifica tu usuario y clave.';
    }
  }
}