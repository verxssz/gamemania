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
  produtos = [
    { nome: 'PC Gamer', descricao: 'Desempenho máximo pra rodar seus jogos favoritos.', preco: 'R$ 4.999,90', imagem: 'produto-pc-gamer.jpg' },
    { nome: 'Acessórios Gamer', descricao: 'Teclados, mouses e headsets pra completar seu setup.', preco: 'A partir de R$ 99,90', imagem: 'categoria-acessorios.jpg' },
  ];
}