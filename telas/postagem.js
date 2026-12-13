// Figma: Postagem e comentários ("Frame 7") · 872:8023 · barra de envio 874:8907
// Tela de referência (painel de apresentação). Na simulação, o ícone de comentários das postagens
// da Erika abre o mesmo painel por cima da tela atual (telas/_comentarios.js).
import { comunidade as t } from '../dados/conteudo.js';
import { cabecalho, postagem } from '../componentes/index.js';
import { status, corpo } from './_base.js';
import { dadosPostagem } from './_postagens.js';
import { blocoComentario, barraEnvioComentario, ligarComentarios } from './_comentarios.js';

export default {
  id: 'postagem', nome: 'Postagem e comentários', fluxo: 7, figma: '872:8023',
  render: () => `${status}${cabecalho(t.feedPessoa.cabecalho)}
    ${corpo(postagem(dadosPostagem(t.feedPessoa.posts[0]), { abrirComentarios: '' }), 'postagem__fundo')}
    <div class="camada camada--comentarios">
      <div class="sobreposicao" data-voltar></div>
      <section class="painel-inferior comentarios">
        <div class="painel-inferior__topo"></div>
        <div class="painel-inferior__conteudo"><div class="comentarios__lista" data-lista>${t.comentarios.map(blocoComentario).join('')}</div></div>
        <div class="painel-inferior__rodape">${barraEnvioComentario()}</div>
      </section>
    </div>`,
  ligar: (el, ctx) => ligarComentarios(el.querySelector('.comentarios'), ctx, el.querySelector('.comentarios .painel-inferior__conteudo')),
};
