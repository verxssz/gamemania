import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  nomeLoja: string;
  ano: number;

  constructor() {
    this.nomeLoja = 'Game Mania';
    this.ano = new Date().getFullYear();
  }
}