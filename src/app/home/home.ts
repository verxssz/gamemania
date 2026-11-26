import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-home',
  imports: [MatCardModule, MatButtonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  jogos = [
    { nome: 'Jogo 1', preco: 'R$ 199,90', imagem: 'jogo1.jpg' },
    { nome: 'Jogo 2', preco: 'R$ 149,90', imagem: 'jogo2.jpg' },
    { nome: 'Jogo 3', preco: 'R$ 249,90', imagem: 'jogo3.jpg' },
  ];
}