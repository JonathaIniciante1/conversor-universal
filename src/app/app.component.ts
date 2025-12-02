import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  abaAtual: string = 'comprimento';

  valorEntrada: number = 1;
  unidadeOrigem: string = '';
  unidadeDestino: string = '';
  resultado: number = 0;

  // --- DIVERSÃO ---
  nomeGeek: string = '';
  nivelEnergia: number = 50;
  unidadeGeek: string = 'Dragon Ball (Ki)';
  resultadoGeek: string = '---';
  comparacaoGeek: string = '';
  corResultado: string = '#333';

  listaGeek = ['Dragon Ball (Ki)', 'One Piece (Bounty)', 'Naruto (Chakra)', 'Star Wars (Force)'];

  // ... (Essa dai eu deixei assim mesmo, depois nos organiza) ...
  fatoresComprimento: any = { 'Metro': 1, 'Quilômetro': 1000, 'Centímetro': 0.01, 'Milímetro': 0.001, 'Milha': 1609.34, 'Jarda': 0.9144, 'Pé': 0.3048, 'Polegada': 0.0254 };
  fatoresPeso: any = { 'Grama': 1, 'Quilograma': 1000, 'Tonelada': 1000000, 'Libra (lb)': 453.592, 'Onça (oz)': 28.3495 };
  fatoresTempo: any = { 'Segundo': 1, 'Minuto': 60, 'Hora': 3600, 'Dia': 86400, 'Semana': 604800, 'Milissegundo': 0.001 };
  fatoresVelocidade: any = { 'm/s': 1, 'km/h': 0.277778, 'Milhas/h (mph)': 0.44704, 'Nó (náutico)': 0.514444 };
  fatoresCulinaria: any = { 'Mililitro (ml)': 1, 'Litro': 1000, 'Xícara (Chá)': 240, 'Colher de Sopa': 15, 'Colher de Chá': 5, 'Xícara Americana': 236.588 };
  fatoresCombustivel: any = { 'Km/L': 1, 'Milhas por Galão (MPG)': 0.425144 };
  fatoresArmazenamento: any = { 'Byte (B)': 1, 'Kilobyte (KB)': 1024, 'Megabyte (MB)': 1048576, 'Gigabyte (GB)': 1073741824, 'Terabyte (TB)': 1099511627776, 'Bit (b)': 0.125 };
  fatoresArea: any = { 'Metro Quadrado (m²)': 1, 'Centímetro Quadrado (cm²)': 0.0001, 'Hectare (ha)': 10000, 'Quilômetro Quadrado (km²)': 1000000, 'Acre': 4046.86, 'Pé Quadrado (ft²)': 0.092903 };

  listaComprimento = Object.keys(this.fatoresComprimento);
  listaPeso = Object.keys(this.fatoresPeso);
  listaTempo = Object.keys(this.fatoresTempo);
  listaVelocidade = Object.keys(this.fatoresVelocidade);
  listaCulinaria = Object.keys(this.fatoresCulinaria);
  listaCombustivel = Object.keys(this.fatoresCombustivel);
  listaArmazenamento = Object.keys(this.fatoresArmazenamento);
  listaArea = Object.keys(this.fatoresArea);
  listaTemperatura = ['Celsius', 'Fahrenheit', 'Kelvin'];

  ngOnInit() { this.resetarValores('comprimento'); }

  trocarAba(novaAba: string) {
    this.abaAtual = novaAba;
    if (novaAba !== 'diversao') this.resetarValores(novaAba);
  }

  resetarValores(categoria: string) {
    if (categoria === 'comprimento') { this.unidadeOrigem = 'Metro'; this.unidadeDestino = 'Quilômetro'; }
    else if (categoria === 'peso') { this.unidadeOrigem = 'Quilograma'; this.unidadeDestino = 'Libra (lb)'; }
    else if (categoria === 'temperatura') { this.unidadeOrigem = 'Celsius'; this.unidadeDestino = 'Fahrenheit'; }
    else if (categoria === 'tempo') { this.unidadeOrigem = 'Minuto'; this.unidadeDestino = 'Segundo'; }
    else if (categoria === 'velocidade') { this.unidadeOrigem = 'km/h'; this.unidadeDestino = 'm/s'; }
    else if (categoria === 'culinaria') { this.unidadeOrigem = 'Xícara (Chá)'; this.unidadeDestino = 'Mililitro (ml)'; }
    else if (categoria === 'combustivel') { this.unidadeOrigem = 'Km/L'; this.unidadeDestino = 'Milhas por Galão (MPG)'; }
    else if (categoria === 'armazenamento') { this.unidadeOrigem = 'Megabyte (MB)'; this.unidadeDestino = 'Gigabyte (GB)'; }
    else if (categoria === 'area') { this.unidadeOrigem = 'Metro Quadrado (m²)'; this.unidadeDestino = 'Hectare (ha)'; }
    
    if (categoria !== 'diversao') this.converter();
  }

  converter() {
    if (this.abaAtual === 'temperatura') this.converterTemperatura();
    else this.converterGeral();
  }

  converterGeral() {
    let tabela: any = {};
    if (this.abaAtual === 'comprimento') tabela = this.fatoresComprimento;
    if (this.abaAtual === 'peso') tabela = this.fatoresPeso;
    if (this.abaAtual === 'tempo') tabela = this.fatoresTempo;
    if (this.abaAtual === 'velocidade') tabela = this.fatoresVelocidade;
    if (this.abaAtual === 'culinaria') tabela = this.fatoresCulinaria;
    if (this.abaAtual === 'combustivel') tabela = this.fatoresCombustivel;
    if (this.abaAtual === 'armazenamento') tabela = this.fatoresArmazenamento;
    if (this.abaAtual === 'area') tabela = this.fatoresArea;

    let fatorOrigem = tabela[this.unidadeOrigem];
    let fatorDestino = tabela[this.unidadeDestino];
    let valorNaBase = this.valorEntrada * fatorOrigem;
    this.resultado = valorNaBase / fatorDestino;
  }

  converterTemperatura() {
    let val = this.valorEntrada;
    let res = 0;
    let emCelsius = 0;
    if (this.unidadeOrigem === 'Celsius') emCelsius = val;
    if (this.unidadeOrigem === 'Fahrenheit') emCelsius = (val - 32) * 5/9;
    if (this.unidadeOrigem === 'Kelvin') emCelsius = val - 273.15;
    if (this.unidadeDestino === 'Celsius') res = emCelsius;
    if (this.unidadeDestino === 'Fahrenheit') res = (emCelsius * 9/5) + 32;
    if (this.unidadeDestino === 'Kelvin') res = emCelsius + 273.15;
    this.resultado = res;
  }

  // --- LÓGICA DA DIVERSÃO COM EASTER EGGS ---
  calcularPoderGeek() {
    if (!this.nomeGeek) {
      this.resultadoGeek = 'Digite seu nome!';
      this.comparacaoGeek = '';
      return;
    }

    // 1. Normaliza o nome (Converte para minúsculo para facilitar a comparação)
    const nomeLimpo = this.nomeGeek.trim().toLowerCase();

    // --- ZONA DE EASTER EGGS (NOMES ESPECIAIS) ---
    // Adicione seus amigos ou personagens aqui!

    if (nomeLimpo === 'eduardo v' || nomeLimpo === 'king v') {
      this.resultadoGeek = 'Poder: amor ∞ (Infinito)';
      this.comparacaoGeek = 'Nível: O casal mais bonito do Brasil';
      this.corResultado = '#ff00bb'; // rossa kkakak
      return; // aqui so faz parar o codigo
    }

    if (nomeLimpo === 'netinho') {
      this.resultadoGeek = 'Poder: Eren ';
      this.comparacaoGeek = 'Nível: 80% kakakaka 🔰🕊️🗝️';
      this.corResultado = '#8B4513'; // sla, foi a cor mais proxima do Eren
      return;
    }

    if (nomeLimpo === 'neto') {
      this.resultadoGeek = 'Poder: Fogo no rabo'; // por causa do bagulho das pernas kakakak
      this.comparacaoGeek = 'Nível: O mlk com a risada feia do Diabo e das pernas de fogo😈🔥🦶';
      this.corResultado = '#FF0000'; // vermelho
      return;
    }

    if (nomeLimpo === 'eduardo') {
      this.resultadoGeek = 'Chakra: Infinito';
      this.comparacaoGeek = 'Nível: Sétimo Hokage (Modo Bárion) 🦊';
      this.corResultado = '#f39c12'; // Falta colocar desse lixo
      return;
    }

    if (nomeLimpo === 'vitor king') {
      this.resultadoGeek = 'Blue lock: O IMPERADOR';
      this.comparacaoGeek = 'Nível: ABSOLUTO, SE AJOELHE PERANTE A MIM ⚽👑☠️';
      this.corResultado = '#1B03A3'; // azul
      return;
    }

    // tlgd, ne pai
    if (nomeLimpo === 'jonatha' || nomeLimpo === 'yuri') {
      this.resultadoGeek = 'Poder: CRIADOR DO SISTEMA';
      this.comparacaoGeek = 'Nível: Onipotente 💻';
      this.corResultado = '#27ae60'; // Verde Matrix
      return;
    }

    // --- FIM DOS EASTER EGGS (Aqui e os calculos normais) ---

    // Gera número base (Soma das letras)
    let baseNome = 0;
    for (let i = 0; i < this.nomeGeek.length; i++) {
      baseNome += this.nomeGeek.charCodeAt(i);
    }
    
    // Multiplica pelo slider
    let poderFinal = baseNome * this.nivelEnergia;

    // --- DRAGON BALL ---
    if (this.unidadeGeek === 'Dragon Ball (Ki)') {
      let ki = Math.floor(poderFinal * 1.5);
      this.resultadoGeek = `Poder: ${ki}`;
      this.corResultado = ki > 8000 ? '#e74c3c' : '#e67e22';

      if (ki < 50) this.comparacaoGeek = "Nível: Fazendeiro com Espingarda 🚜";
      else if (ki < 150) this.comparacaoGeek = "Nível: Mestre Kame 🐢";
      else if (ki < 1500) this.comparacaoGeek = "Nível: Raditz / Saibaman 👽";
      else if (ki < 4000) this.comparacaoGeek = "Nível: Nappa 💪";
      else if (ki < 8000) this.comparacaoGeek = "Nível: Goku (Kaioken) 🥋";
      else if (ki < 18000) this.comparacaoGeek = "IT'S OVER 8000! (Vegeta) 🔥";
      else if (ki < 120000) this.comparacaoGeek = "Nível: Capitão Ginyu 😈";
      else if (ki < 500000) this.comparacaoGeek = "Nível: Freeza (1ª Forma) ❄️";
      else this.comparacaoGeek = "Nível: Super Saiyajin Lendário! 🌟";
    
    // --- ONE PIECE ---
    } else if (this.unidadeGeek === 'One Piece (Bounty)') {
      let berries = Math.floor(poderFinal * 50000);
      let formatado = new Intl.NumberFormat('pt-BR').format(berries);
      this.resultadoGeek = `฿ ${formatado}`;
      this.corResultado = '#f1c40f'; // Dourado

      if (berries < 50000) this.comparacaoGeek = "Recompensa: Chopper (Mascote) 🦌";
      else if (berries < 15000000) this.comparacaoGeek = "Recompensa: Bandido da Montanha ⛰️";
      else if (berries < 30000000) this.comparacaoGeek = "Recompensa: Luffy (East Blue) 👒";
      else if (berries < 80000000) this.comparacaoGeek = "Recompensa: Crocodile 🐊";
      else if (berries < 300000000) this.comparacaoGeek = "Recompensa: Supernova ⭐";
      else if (berries < 1000000000) this.comparacaoGeek = "Recompensa: Comandante Yonkou 🏴‍☠️";
      else this.comparacaoGeek = "Recompensa: IMPERADOR DO MAR (Yonkou) 👑";

    // --- NARUTO ---
    } else if (this.unidadeGeek === 'Naruto (Chakra)') {
      let chakra = Math.floor(poderFinal * 0.8);
      this.resultadoGeek = `Chakra: ${chakra}`;
      this.corResultado = '#3498db';

      if (chakra < 500) this.comparacaoGeek = "Nível: Estudante da Academia 🏫";
      else if (chakra < 2000) this.comparacaoGeek = "Nível: Genin (Konohamaru) 🍃";
      else if (chakra < 5000) this.comparacaoGeek = "Nível: Chunin (Iruka Sensei) 📚";
      else if (chakra < 15000) this.comparacaoGeek = "Nível: Jonin (Kakashi) ⚡";
      else if (chakra < 50000) this.comparacaoGeek = "Nível: Kage / Sannin 🐸";
      else this.comparacaoGeek = "Nível: Jinchuuriki (Bijuu) 🦊";

    // --- STAR WARS ---
    } else if (this.unidadeGeek === 'Star Wars (Force)') {
      let midi = Math.floor(poderFinal / 1.8);
      if (midi > 25000) midi = 25000; 
      this.resultadoGeek = `Midi-chlorians: ${midi}`;
      this.corResultado = '#2ecc71';

      if (midi < 2500) this.comparacaoGeek = "Sensibilidade: Stormtrooper (Nenhuma) 🔫";
      else if (midi < 5000) this.comparacaoGeek = "Sensibilidade: Padawan iniciante 🧒";
      else if (midi < 10000) this.comparacaoGeek = "Sensibilidade: Cavaleiro Jedi (Obi-Wan) ⚔️";
      else if (midi < 18000) this.comparacaoGeek = "Sensibilidade: Mestre Yoda 👽";
      else this.comparacaoGeek = "Sensibilidade: O ESCOLHIDO (Anakin) 🌌";
    }
  }
}