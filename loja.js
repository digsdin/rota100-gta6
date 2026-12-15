/* Preço e link de compra do Rota 100%. ÚNICO lugar para trocar.
   preco: R$ 20, valor PROVISÓRIO decidido pelo Diego em 15/12/2026 ("depois avaliamos o mercado").
   ATENÇÃO: o valor cobrado de verdade é o da oferta na Cakto (oferta j5syaw5). Trocar aqui E lá.
   reembolsoDias: 7 (CDC, decisão do Diego). */
window.R100_LOJA=Object.freeze({
  preco:20,
  moeda:"BRL",
  checkout:"https://pay.cakto.com.br/j5syaw5",
  reembolsoDias:7,
  precoTexto(){return "R$ "+this.preco.toFixed(2).replace(".",",")}
});
