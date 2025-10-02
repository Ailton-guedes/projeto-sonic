function Bola(context) {
    this.context = context;
    this.x = 0;
    this.y = 0;
    this.velocidadeX = 0;
    this.velocidadeY = 0;
    this.raio = 10;
    this.cor = 'red';
    this.ativa = false;
}

Bola.prototype = {
    atualizar: function() {
        if (this.ativa) {
            this.x += this.velocidadeX;
            this.y += this.velocidadeY;

            // Desativar bola se sair da tela
            if (this.x > 500) {
                this.ativa = false;
            }
        }
    },
    desenhar: function() {
        if (this.ativa) {
            var ctx = this.context;
            ctx.save();
            ctx.fillStyle = this.cor;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.raio, 0, 2 * Math.PI, false);
            ctx.fill();
            ctx.restore();
        }
    }
}
