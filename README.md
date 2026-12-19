# Val Lanches e Salgados — ValSalgados

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Landing page de salgados artesanais com cardápio e carrinho, em HTML/CSS/JavaScript
sem framework. **Versão demonstrativa:** não é uma loja ativa.

## Estado honesto

- Os preços apresentados são apenas os que já estavam registados neste repositório
  (R$ 5,00 por salgado; Kit Festa 1 Cento a R$ 50,00) e estão **por confirmar**
  antes de qualquer venda. Nenhum preço novo foi inventado.
- Endereço, horário e contactos antigos foram **retirados** da versão pública por
  estarem por confirmar. Não há WhatsApp, e-mail ou mapa publicados.
- O carrinho guarda os itens só no navegador (`localStorage`) e o botão final
  **copia um resumo do pedido** — nenhum pedido é enviado, guardado em servidor
  ou dado como recebido.
- Fotos locais existentes: coxinha, risole e bolinha de queijo. Quibe, pastel de
  camarão e enroladinho mostram um marcador «foto por confirmar» (antes vinham de
  hotlinks/base64 de terceiros, removidos).
- É um projeto distinto do repositório `Salgados` (site multipágina sem preços nem
  carrinho): aqui a peça reutilizável é a landing com carrinho local.

## Funcionalidades

- Cardápio com 6 salgados + Kit Festa, quantidades ajustáveis e total em R$ (pt-BR).
- Carrinho persistente no aparelho, robusto a dados corrompidos no `localStorage`.
- Lógica do carrinho isolada e testável em `js/utils.js`; DOM em `js/app.js`.
- PWA instalável: `manifest.webmanifest`, service worker offline (`sw.js`) e
  ícones gerados por código (`scripts/generate-icons.py`, só biblioteca padrão).
- Sem dependência de CDN para funcionar: fontes/ícones externos são decorativos;
  a animação AOS (versão não fixada) foi removida.

## Como correr

```bash
python3 -m http.server 8000
# abrir http://localhost:8000
```

Para gerar os ícones PWA localmente: `python3 scripts/generate-icons.py`
(os PNG não são versionados; o build da Vercel gera-os — ver `vercel.json`).

## Testes

```bash
node --test tests/utils.test.mjs
node --check js/app.js && node --check js/utils.js && node --check sw.js
```

## Estrutura

```
index.html            # página única (cardápio, kit, informações, carrinho)
styles.css            # estilos e responsividade
js/utils.js           # lógica pura do carrinho (testada)
js/app.js             # ligação ao DOM, copiar resumo, service worker
images/               # fotos locais dos produtos
icon.svg              # ícone/marcador de foto por confirmar
manifest.webmanifest  # PWA
sw.js                 # cache offline do esqueleto
scripts/generate-icons.py
tests/utils.test.mjs
vercel.json           # deploy estático gratuito
```

## Pendente antes de uso comercial

1. Confirmar preços atuais, endereço, horário e um contacto real do negócio.
2. Decidir o destino dos pedidos (ex.: WhatsApp confirmado) e só então ligar o envio.
3. Fotos reais do quibe, pastel de camarão e enroladinho.

## Autor e licença

**Wellison Oliveira** ([@mannowell](https://github.com/mannowell)) — licença
[MIT](LICENSE).
