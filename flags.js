/* Chaves de recursos do Rota 100%. Um lugar só.
   save: importação de save ("Analisar meu save") — ESCONDIDA por decisão do Diego (15/12/2026) até o anúncio próprio.
         Código e testes continuam no repo. Para reativar para todo mundo: trocar para true.
         (Os testes ligam só no navegador deles com localStorage r100_save=1.)
   O progresso já marcado pelo save (selo 📥) continua valendo com a chave desligada. */
window.R100_FLAGS=Object.freeze({
  /* cortesia: acesso sem compra para aparelhos que já usavam o app. DESLIGADA por decisão do Diego
     (15/12/2026: "só comprador"). O mecanismo fica no servidor (vendas_cortesia), sem uso. */
  cortesia:false,
  save:(()=>{try{return localStorage.getItem("r100_save")==="1"}catch(e){return false}})()
});
