// Comentários das postagens da Erika (Figma 872:8023 · barra de envio 874:8907).
// Abrem num Painel inferior que sobe por cima da tela atual (como o painel de restrições),
// sem navegar para outra tela.
import { comunidade as t } from '../dados/conteudo.js';
import { comentario, icone, esc } from '../componentes/index.js';

export const blocoComentario = (c) => `<div class="comentario-bloco">${comentario(c, t.autora)}${c.resposta ? comentario({ ...c.resposta, resposta: true, autora: true, pessoa: { midia: 'erika' } }, t.autora) : ''}</div>`;

export const barraEnvioComentario = () => `<div class="comentarios__envio barra-envio"><label class="barra-envio__campo"><input class="barra-envio__valor" type="text" placeholder="${esc(t.comentarPh)}" data-texto></label><button type="button" class="barra-envio__botao barra-envio__botao--enviar" data-enviar aria-label="Enviar">${icone('enviar')}</button></div>`;

// Liga o envio e o "Responder" dentro de um container que tenha [data-texto], [data-enviar] e [data-lista]
export function ligarComentarios(raiz, ctx, rolavel) {
  const inp = raiz.querySelector('[data-texto]'), lista = raiz.querySelector('[data-lista]');
  const rolar = rolavel || lista;
  const enviar = () => {
    const v = inp.value.trim(); if (!v) return;
    lista.insertAdjacentHTML('beforeend', blocoComentario({ iniciais: 'MC', nome: 'Mariana Costa', quando: 'Agora', texto: v, semResponder: true }));
    inp.value = ''; ctx.som('enviar'); rolar.scrollTo({ top: rolar.scrollHeight, behavior: 'smooth' });
  };
  raiz.querySelector('[data-enviar]').addEventListener('click', enviar);
  inp.addEventListener('keydown', (e) => e.key === 'Enter' && enviar());
  lista.addEventListener('click', (e) => { const r = e.target.closest('[data-responder]'); if (r) { inp.value = '@' + r.dataset.responder.split(' ')[0] + ' '; inp.focus(); } });
}

export function abrirComentarios(ctx) {
  return ctx.painel(`<div class="comentarios__lista" data-lista>${t.comentarios.map(blocoComentario).join('')}</div>`, {
    fechar: false,
    classe: 'comentarios',
    rodape: barraEnvioComentario(),
    ligar: (p) => ligarComentarios(p, ctx, p.querySelector('.painel-inferior__conteudo')),
  });
}
