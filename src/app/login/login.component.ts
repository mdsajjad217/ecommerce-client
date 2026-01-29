import { Component } from '@angular/core';
import { AuthService } from 'src/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html'
})
export class LoginComponent {

  username = '';
  password = '';
  error = '';

  constructor(private authService: AuthService) {}

  login() {
    this.authService.login(this.username, this.password)
      .subscribe({
        next: (res) => {
          console.log(res);
          this.authService.saveToken(res.access_token);
          alert('Login successful!');
        },
        error: () => {
          this.error = 'Invalid username or password';
        }
      });
  }
}
