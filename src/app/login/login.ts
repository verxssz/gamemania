import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-login',
  imports: [MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  mensagem: string = '';

  entrar(usuario: string, senha: string): void {
    if (usuario && senha) {
      this.mensagem = `Bem-vindo, ${usuario}!`;
    } else {
      this.mensagem = 'Preencha usuário e senha.';
    }
  }
}