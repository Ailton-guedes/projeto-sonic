var SONIC_DIREITA = 1;
var SONIC_ESQUERDA = 2;
var SETA_CIMA = 38;
var SETA_BAIXO = 40;
var ESPACO = 32;  

function Sonic(context, teclado, imagem, bola) {
    this.context = context;
    this.teclado = teclado;
    this.imagem = imagem;
    this.bola = bola;

    this.x = 0;
    this.y = 100;

    this.largura = 50;
    this.altura = 50;

    this.vely = 0;
    this.gravidade = 1;
    this.forcaDoPulo = 15;
    this.pulando = false;

    this.chao = 300;

    this.velocidade = 10;

    this.sheet = new Spritesheet(context, imagem, 3, 8);
    this.sheet.intervalo = 60;

    this.andando = false;
    this.direcao = SONIC_DIREITA;

    // Atirando somente quando tecla espaço for pressionada
    var self = this;
    this.teclado.disparou(ESPACO, function() {
        self.atirar();
    });
}

Sonic.prototype = {
    atualizar: function () {
        // ======== Movimento horizontal ========
        if (this.teclado.pressionada(SETA_DIREITA)) {
            if (!this.andando || this.direcao != SONIC_DIREITA) {
                this.sheet.linha = 1;
                this.sheet.coluna = 0;
            }
            this.andando = true;
            this.direcao = SONIC_DIREITA;
            this.sheet.proximoQuadro();
            this.x += this.velocidade;
        } else if (this.teclado.pressionada(SETA_ESQUERDA)) {
            if (!this.andando || this.direcao != SONIC_ESQUERDA) {
                this.sheet.linha = 2;
                this.sheet.coluna = 0;
            }
            this.andando = true;
            this.direcao = SONIC_ESQUERDA;
            this.sheet.proximoQuadro();
            this.x -= this.velocidade;
        } else {
            if (this.direcao == SONIC_DIREITA)
                this.sheet.coluna = 0;
            else if (this.direcao == SONIC_ESQUERDA)
                this.sheet.coluna = 1;

            this.sheet.linha = 0;
            this.andando = false;
        }

        
        if (this.y >= this.chao) { 
            this.y = this.chao;
            this.vely = 0;
            this.pulando = false;
        }
        
        // MOVIMENTO VERTICAL ADICIONAL (subir/descer com setas)
        if (this.teclado.pressionada(SETA_CIMA) && !this.pulando) {
            this.y -= this.velocidade;
            if (this.y < 0) this.y = 0; // limitar topo
        }

        if (this.teclado.pressionada(SETA_BAIXO)) {
            this.y += this.velocidade;
            if (this.y > this.chao) this.y = this.chao; // limitar chão
        }
    },

    desenhar: function () {
        this.sheet.desenhar(this.x, this.y);
    },

    atirar: function() {
        if (!this.bola.ativa) {
            this.bola.x = this.x + this.largura; // sai da frente do Sonic
            this.bola.y = this.y + this.altura / 2;
            this.bola.velocidadeX = 15;
            this.bola.velocidadeY = 0;
            this.bola.ativa = true;
        }
    }
};