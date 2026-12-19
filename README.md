# Checklist CCXP — Monte o seu roteiro 🌌

Checklist **gratuito e não oficial** para montar o roteiro de um dia de CCXP:
escolha o dia, diga se já tem a credencial e como vai chegar — a página monta
o seu checklist com **mapa oficial, brindes, painéis e o passo a passo de cada
item**, salvando tudo **só no seu aparelho**.

🔗 **Site publicado:** https://feb4rbosa.github.io/checklist-ccxp/
📦 **Repositório:** https://github.com/feb4rbosa/checklist-ccxp
📸 **Autor:** Felipe Barbosa Franceliano — [@feb4rbosa](https://www.instagram.com/feb4rbosa/)

> Projeto de portfólio, feito para ajudar quem vai ao evento. Não é um produto
> oficial da CCXP; horários e atrações podem mudar — confira sempre no app
> oficial da edição.

## ✨ O que o site faz

- **🌌 Navegar entre mundos** — o site abre sempre na **edição do ano atual**
  (em 2026, a CCXP26 completa; a partir de 01/01/2027, a CCXP27). Um botão
  minimalista no topo, **"Navegar entre mundos · CCXP26 ▾"**, abre a lista de
  edições (da mais recente para a mais antiga, com rolagem própria) para rever
  os anos passados. Edição futura ainda sem informações oficiais aparece em
  modo **"Carregando o próximo mundo…"**, sem inventar datas ou atrações.
  O checklist salvo é **separado por ano**, sem misturar os roteiros.
- **Roteiro em 3 passos** — dia → credencial → transporte (opcional). O
  checklist, o mapa do dia, os brindes e os painéis abrem na hora.
- **Mapa oficial da edição** com os pontos do evento, busca de estandes e
  atalhos (Jeep, Harry Potter, Nintendo, Panini, One Piece, Prime Video,
  Free Fire…), além de como chegar (metrô, transfer oficial, carro).
- **Brindes** — o que dá para ganhar em cada estande, se é agendamento,
  QR Code ou fila, com localização exata e botão "Ver no mapa".
- **Progresso salvo no aparelho** — dia, credencial, transporte, endereço de
  saída e itens marcados ficam no `localStorage` do navegador; feche e volte
  depois que continua de onde parou. Botão **Recomeçar** apaga o roteiro
  salvo (o registro de leitura do aviso de cookies permanece até a limpeza
  dos dados do navegador).
- **Offline** — baixar o roteiro em `.txt`, baixar a foto do mapa e adicionar
  o dia ao calendário (`.ics`).
- **Compartilhar** — WhatsApp, botão de compartilhar do aparelho e QR Code do
  próprio site na aba Contatos.

## 📱 App instalável (PWA)

- `manifest.json` com nome, nome curto, ícones `192×192`, `512×512` e
  maskable, `display: "standalone"` e cores do tema.
- **Service Worker** (`sw.js`): navegação network-first (sempre tenta a
  versão nova) com fallback offline; arquivos do site em cache.
- Botão **"Instalar App"** em destaque no topo da página (amarelo sólido, um
  só, nas duas edições): no Android/Chrome/Edge dispara o prompt nativo
  (`beforeinstallprompt`); no iPhone/iPad (Safari) mostra a dica
  *"Compartilhar → Adicionar à Tela de Início"*. Instalado, o checklist
  reabre mesmo sem internet — e o botão some quando já está instalado.

## 🔒 Privacidade e LGPD

Sem login, sem banco de dados, sem analytics e sem rastreamento de visitas.
Nada do que o visitante preenche sai do aparelho dele.

- **Banner discreto de cookies** (máximo 3 linhas), com link para a Política
  de Privacidade e botão **"Ok, entendi"** — a leitura fica salva no
  `localStorage`.
- **Modais responsivos** de **Política de Privacidade**, **Termos de Uso** e
  **Cookies** (links discretos no rodapé): altura máxima de `85dvh`,
  cabeçalho com título e `X` fixos, rolagem interna e botão **"Fechar"**
  fixo no rodapé — funcionam perfeitamente no celular.
- A Política (última atualização: **18/12/2026**) descreve exatamente o que é
  processado localmente, lista as chaves salvas, menciona o registro técnico
  de logs da hospedagem, os **direitos do titular (Art. 18 da LGPD)** e o
  canal oficial de contato por e-mail.
- Chaves exatas do `localStorage` (nenhuma outra é criada):
  - `ccxp26-checklist-v1` — roteiro de 2026 (outros anos:
    `checklist-ccxp-ANO-v1`, ex.: `checklist-ccxp-2027-v1`);
  - `ccxp26-cookies-ok-v1` — data/hora do "Ok, entendi" no aviso de cookies.

## 🔎 SEO e Google Search Console

- `<title>` e meta description descritivos, canonical, Open Graph completo
  (`og:site_name`, `og:title`, `og:description`, `og:image`…), Twitter Card
  e dados estruturados **JSON-LD `WebSite`** apontando para a URL oficial.
- Favicon `96×96` e `apple-touch-icon` `180×180` declarados no `<head>`.
- `sitemap.xml` e `robots.txt` na raiz do repositório.
  Sitemap público: https://feb4rbosa.github.io/checklist-ccxp/sitemap.xml
  (enviado manualmente no Google Search Console; o `robots.txt` em subpasta
  de projeto tem efeito limitado, pois buscadores leem o da raiz do domínio).
- Meta de verificação do Google Search Console já inserida no `<head>` do
  `index.html` — **não remover**, ou a propriedade perde a verificação.

## 🛡️ Segurança

Site 100% estático (HTML/CSS/JS em um único `index.html`, sem build e sem
dependências): nenhuma chave de API, token ou senha no código; entradas do
visitante escapadas contra XSS; links externos protegidos. Como o GitHub
Pages não permite cabeçalhos HTTP personalizados, as proteções possíveis vão
via meta tags (CSP, referrer policy) — limitação documentada no próprio
código.

## 🗂️ Estrutura de arquivos (repositório)

```text
checklist-ccxp/
├── index.html                  ← página inteira (HTML + CSS + JS)
├── sw.js                       ← Service Worker (PWA) — NA RAIZ, ao lado do index.html
├── sitemap.xml                 ← NA RAIZ
├── robots.txt                  ← NA RAIZ
├── README.md                   ← este arquivo — NA RAIZ
├── LICENSE                     ← licença restrita — NA RAIZ
└── assets/
    ├── manifest.json           ← manifesto do PWA
    ├── icon-192.png            ← ícone do app 192×192
    ├── icon-512.png            ← ícone do app 512×512
    ├── icon-maskable-512.png   ← ícone maskable 512×512
    ├── favicon-96x96.png       ← favicon 96×96
    ├── apple-touch-icon.png    ← ícone iOS 180×180
    ├── mapa-oficial-ccxp26.jpg ← mapa oficial da CCXP26
    └── qr-compartilhar.png     ← QR Code do site
```

⚠️ **Detalhes que quebram o site se errarem de pasta:**

- `sw.js`, `sitemap.xml` e `robots.txt` vão na **raiz** do repositório
  (mesma pasta do `index.html`) — **nunca dentro de `assets/`**. O Service
  Worker só controla a página inteira se estiver na raiz.
- `manifest.json` e todos os ícones/imagens vão dentro de **`assets/`**.
- Os caminhos no código são **relativos** (o site vive na subpasta
  `/checklist-ccxp/` do GitHub Pages) — não trocar `start_url`/`scope` por
  `/`, que quebraria a instalação do app.

## 🚀 Como atualizar o site (GitHub Pages)

### Inventário da atualização de 18/12/2026

Arquivos **alterados/novos** nesta atualização (LGPD, PWA, Navegar entre
mundos, SEO e meta do Search Console) — todos precisam subir:

| Arquivo | Vai para | O que mudou |
|---|---|---|
| `index.html` | **raiz** | banner/modais LGPD, mundos por ano, SEO/OG/JSON-LD, meta de verificação |
| `sw.js` | **raiz** | Service Worker do PWA |
| `sitemap.xml` | **raiz** | novo (SEO/Search Console) |
| `robots.txt` | **raiz** | novo (SEO) |
| `README.md` | **raiz** | este arquivo, atualizado |
| `LICENSE` | **raiz** | licença restrita (conferir; nunca apagar) |
| `manifest.json` | `assets/` | manifesto do PWA |
| `icon-192.png` / `icon-512.png` / `icon-maskable-512.png` | `assets/` | ícones do app |
| `favicon-96x96.png` / `apple-touch-icon.png` | `assets/` | favicon e ícone iOS |

Arquivos **sem alteração** (não precisa reenviar): `assets/mapa-oficial-ccxp26.jpg`
e `assets/qr-compartilhar.png`.

### Passo a passo

1. No PC, abra o repositório e confirme a branch publicada pelo GitHub Pages
   (geralmente `main`): **Settings → Pages**. Suba tudo nessa branch.
2. Para arquivos da **raiz**: na página inicial do repositório, clique em
   **Add file → Upload files**, arraste os arquivos novos e confirme — o
   GitHub substitui os de mesmo nome automaticamente.
3. Para arquivos de **`assets/`**: primeiro **entre na pasta `assets`** no
   GitHub, e só então **Add file → Upload files**. (Se subir da raiz, eles
   caem fora da pasta e o site quebra.)
4. Escreva a mensagem do commit (ex.: `LGPD + PWA + Navegar entre mundos + SEO/Search Console + README/LICENSE`)
   e clique em **Commit changes**. Pode subir tudo em um commit só ou em
   vários — o importante é não esquecer nenhum arquivo alterado.
5. Aguarde o GitHub Pages publicar (geralmente 1–2 minutos; acompanhe em
   **Actions** ou em **Settings → Pages**).
6. Abra https://feb4rbosa.github.io/checklist-ccxp/ e confira. Se vier a
   versão antiga, force a atualização: **Ctrl+F5** no PC; no celular, feche
   e reabra (o Service Worker busca a versão nova na navegação).
7. Confira no site: botão **"Navegar entre mundos · CCXP26 ▾"** no topo
   (lista com a CCXP27 carregando e volta à CCXP26 completa), banner de
   cookies (em janela anônima, se já aceitou antes), modais do rodapé
   (Política/Termos/Cookies) e o botão **Instalar App**.
8. Abra https://feb4rbosa.github.io/checklist-ccxp/sitemap.xml — tem que
   mostrar o XML, não erro 404. Confira também o `robots.txt` no mesmo
   endereço.
9. No site, aperte **Ctrl+U** (código-fonte) e procure por
   `google-site-verification` — a meta de verificação tem que estar lá.
10. Na página inicial do repositório, confira o **README** novo renderizado
    abaixo da lista de arquivos e a **LICENSE** na raiz.
11. **Google Search Console** (só depois que o Pages publicar): clique em
    **Verificar** e, verificado, envie o sitemap em **Sitemaps**:
    `https://feb4rbosa.github.io/checklist-ccxp/sitemap.xml`.

### O que NÃO fazer

- ❌ `sw.js`, `sitemap.xml`, `robots.txt`, `README.md` e `LICENSE` dentro de
  `assets/` — todos vão na **raiz**.
- ❌ `manifest.json` e ícones na raiz — vão em **`assets/`** (entre na pasta
  antes do upload).
- ❌ Apagar `LICENSE` ou `README.md`, renomear arquivos ou trocar
  `start_url`/`scope` do manifesto por `/` (quebra a instalação na subpasta
  do GitHub Pages).
- ❌ Remover a meta `google-site-verification` do `index.html` em
  atualizações futuras (a propriedade perde a verificação).

### Rodar localmente (opcional)

```bash
python -m http.server 8000
# abra http://localhost:8000
```

Servir por HTTP local (em vez de abrir o arquivo direto) é o que permite
testar o Service Worker e a instalação do PWA.

## 🧰 Tecnologias

HTML5, CSS e JavaScript puro (sem frameworks e sem etapa de build) ·
PWA (Web App Manifest + Service Worker) · GitHub Pages · SEO técnico
(Open Graph, JSON-LD, sitemap) · conformidade LGPD.

## 📄 Licença e direitos autorais

© 2026 Felipe Barbosa Franceliano (@feb4rbosa). Todos os direitos reservados.

Este projeto é publicado apenas para **visualização e auditoria** com fins de
**avaliação técnica, recrutamento ou estudo individual**. É proibido copiar,
clonar, redistribuir, usar comercialmente ou remover os créditos. Veja o
arquivo [`LICENSE`](LICENSE) para os termos completos.
