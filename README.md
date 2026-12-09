# Site da Dra. Laís Junqueira

Site institucional estático em HTML, CSS e JavaScript, sem dependências de execução
ou etapa de build. O GitHub guarda o código, o histórico e a documentação.

**Domínio de produção previsto** · [dralaisjunqueira.com.br](https://dralaisjunqueira.com.br/)

**Hospedagem de destino** · Hostinger, com publicação manual pelo hPanel.

---

## Resultados (antes e depois)

A seção `#resultados` publica seis casos de pacientes diferentes. A estrutura segue o
capítulo XII do Manual de Publicidade Médica do CFM, que **não permite** antes e depois
isolado e exige quatro elementos juntos:

1. apresentação da condição tratada e de que o médico é o profissional adequado;
2. imagens de antes de pelo menos quatro pacientes diferentes;
3. imagens de depois dos mesmos pacientes;
4. descrição de possíveis resultados insatisfatórios e complicações.

Os quatro estão na seção. As imagens receberam apenas corte, redimensionamento e
compressão: sem filtro, sem retoque, sem suavização de pele e sem ajuste de iluminação,
como a norma determina.

Cada caso é um par lado a lado, antes à esquerda e depois à direita, em dois arquivos
separados (`caso-<região>-antes-*.webp` e `caso-<região>-depois-*.webp`). O material
chegou com as duas fotos empilhadas num arquivo só; o corte foi feito na metade exata da
altura, sem mexer em mais nada. Lado a lado a comparação se lê de uma vez, e o cartão
fica com menos de metade da altura que tinha empilhado.

**Condições que precisam continuar verdadeiras:**

- Autorização de uso de imagem assinada por cada paciente, revogável a qualquer tempo.
  Se alguma for retirada, apague o `<figure class="caso">` correspondente.
- Nenhuma identificação da paciente: sem nome, contato ou perfil.
- Nenhuma imagem de mama, região glútea ou íntima.
- Nada de vantagem ou desconto oferecido em troca da imagem.

As legendas descrevem a região tratada e o que se observa, sem nomear o procedimento,
porque isso é informação clínica que só a médica pode confirmar. Se ela quiser detalhar,
edite o `<span>` de cada `figcaption`.

Para tirar a seção do ar: apague o bloco `<section class="casos sec" id="resultados">` e
os dois links `href="#resultados"` do menu e do rodapé.

## SEO

O que está implementado, tudo com conteúdo visível e verificável:

- `title` de 58 caracteres e `description` de 156, ambos com a cidade e os serviços.
- JSON-LD em `@graph` com três nós: `Physician` + `MedicalBusiness` (endereço, telefone,
  `hasMap`, `areaServed`, `availableService`, `knowsAbout`), `WebSite` e `FAQPage`.
- O `FAQPage` é gerado a partir das perguntas que aparecem na página, palavra por palavra.
  O Google exige essa correspondência; ao editar o FAQ, atualize o schema junto.
- Nenhuma especialidade é declarada no schema, pelo mesmo motivo do resto do site.
- Termo local visível acima da dobra, no texto de apoio do título.
- `alt` descritivo em todas as imagens de conteúdo.

**Não há texto oculto, nem palavra-chave escondida.** Texto invisível para a pessoa e
visível para o buscador é classificado pelo Google como spam, na política de *hidden text
and links*, e sujeita o site a ação manual, com perda de posição ou remoção do índice.
Para um consultório médico, cujo ativo é a credibilidade, o risco não compensa, e o
ganho seria nulo: o buscador deixou de dar peso a esse sinal há mais de uma década.

O que de fato move a posição daqui para frente:

1. **Perfil de empresa no Google** verificado para a Clínica Bem Star. É o maior ganho
   isolado para busca local, e ainda corrige o ponto do mapa.
2. **Páginas por assunto**, uma para cada tema que ela já domina no Instagram: melasma,
   toxina botulínica, rotina de skincare. Conteúdo real ranqueia; repetição escondida não.
3. **Avaliações** de pacientes no perfil do Google, que o site não pode fabricar.

## Identidade visual

A paleta e a tipografia seguem o manual da marca entregue pela Simpple Design.

| Token | Valor | Origem |
|---|---|---|
| `--bg` | `#F3EEEB` | fundo do manual |
| `--surface` | `#FFFFFF` | oficial |
| `--nude` / `--accent` | `#C6B2AB` | oficial, cor de marca |
| `--gold` | `#EBD5AB` | oficial, só decorativo (1,3:1) |
| `--accent-ink` | `#624C35` | oficial, extremo escuro do dourado, 7,0:1 |
| `--deep` | `#4A3A28` | derivado do `#624C35` para fundos escuros |
| `--ink` / `--ink-2` | `#2C2520` / `#6B5F57` | derivados para leitura: 13,1:1 e 5,4:1 |

O dourado `#EBD5AB` tem contraste de 1,3:1 e por isso **nunca** recebe texto: aparece
só em filetes e detalhes. Onde o dourado precisa carregar palavra, usa-se o `#624C35`.

Tipografia: o manual indica **Mansory** para títulos e **Montserrat** para apoio. A
Montserrat vem do Google Fonts. A Mansory é fonte comercial sem licença web, então os
títulos usam **Cormorant Garamond**, a serifada de alto contraste mais próxima do
logotipo. Se a licença web da Mansory for adquirida, basta trocar `--serif`.

### Sobre o logotipo

O logotipo do manual traz a palavra **DERMATOLOGIA** abaixo do nome. O CRM-MG registra
a profissional como “Médico sem especialidade registrada”, então essa versão **não pode
ser publicada**. O site usa o monograma `LJ` acompanhado de “Médica · CRM-MG 97910”.
Para usar o logotipo completo, é preciso uma versão sem o termo, ou o RQE.

## Identificação profissional

A identificação exibida no site foi conferida na busca pública do CRM-MG:

| Campo | Valor |
|---|---|
| Nome | Laís Silveira Junqueira |
| Registro | CRM 97910/MG, inscrição principal, situação **regular** |
| Especialidade | **Médico sem especialidade registrada** (não há RQE) |
| Graduação | Faculdade de Ciências Médicas e da Saúde de Juiz de Fora |

Por isso o site identifica a profissional **sempre** como
**Dra. Laís Junqueira · Médica · CRM-MG 97910**, ou seja, nome, a palavra *Médica* e o número do
CRM, conforme o art. 4º, I da Resolução CFM 2.336/2023, presentes na página principal
(art. 6º), no cabeçalho, na abertura e no rodapé.

> ⚠️ **Não altere isso sem documentação.** Enquanto não houver RQE registrado no CRM, o
> site não pode usar “dermatologista”, “especialista em dermatologia”, “Dermatologia &
> Cosmetologia” ou equivalentes. Se um RQE for obtido, atualize a identificação e o
> JSON-LD juntos.

---

## Estrutura

```
/
├── index.html          Página principal
├── privacidade.html    Política de privacidade
├── styles.css          Estilos (tokens → base → seções → responsivo → a11y)
├── script.js           Comportamento + bloco CONFIG no topo
├── robots.txt
├── sitemap.xml
├── .htaccess           Redireciona www para o domínio canônico
└── assets/
    ├── images/         Derivados responsivos em WebP (+ fallback JPEG)
    └── icons/          Monograma oficial e ícones de navegador
```

## Onde editar

Tudo que muda com frequência está no objeto **`CONFIG`**, no topo do `script.js`:
nome, título, CRM, cidade, número de WhatsApp, mensagem padrão e Instagram.
Os links de WhatsApp da página inteira são montados a partir dele.

A mensagem padrão é deliberadamente neutra e **não pede sintomas, fotos nem dados de
saúde**:

> “Olá! Vim pelo site e gostaria de informações sobre agendamento de consulta.”

### Links de WhatsApp

Cada botão com `data-wa` já traz no HTML o link completo do WhatsApp, para funcionar
mesmo sem JavaScript. O `script.js` reescreve esses `href` a partir de `CONFIG` ao
carregar a página, então `CONFIG` continua sendo a fonte da verdade. Ao mudar o número
ou a mensagem, atualize os dois lugares.

## Microsoft Clarity

Projeto: `zpnz77jxky`. Integração no fim de `script.js`; GA4 e GTM continuam vazios.

- Carregamento somente após aceite explícito, em HTTPS, na home de
  `dralaisjunqueira.com.br` ou `www.dralaisjunqueira.com.br`.
- Sem carregamento no Pages, localhost, privacidade ou URLs com query string.
  Consequência: acessos com UTMs não entram na análise nesta versão.
- Consent V2: análise concedida, publicidade negada. Não há Identify,
  tags clínicas nem eventos personalizados enviados ao Clarity. O conteúdo
  da página inicial está marcado para mascaramento.
- Preferência local válida por 180 dias; botão no rodapé permite rever a escolha.
  Recusar após aceitar interrompe a coleta, apaga cookies próprios e recarrega a página.
- Não estender o script a área de pacientes, formulários clínicos ou teleconsulta.
  Mascaramento não torna dados sensíveis apropriados para envio.
- Antes de liberar, no painel Clarity habilite Consent Mode e confira o mascaramento
  (preferir Strict), domínio do projeto e ausência de integrações publicitárias.
  Essas configurações do painel não foram alteradas pelo código.
- Teste no domínio real: sem aceite/recusa não deve haver requisição a Clarity;
  após aceite deve carregar `https://www.clarity.ms/tag/zpnz77jxky` uma única vez.
  Teste retirada, recarga, preferência em outra aba e navegação por teclado.
- A confirmação de recebimento das sessões exige acesso ao painel Clarity.
- Atualize o ZIP antes do upload: o pacote anterior não contém esta integração.
  Não acrescente também o snippet no hPanel/GTM, pois isso duplicaria a carga e
  contornaria o consentimento.

Referências:
[Consent V2](https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-consent-api-v2) ·
[Mascaramento](https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-masking).

## Imagens

Os originais do ensaio têm de 10 a 20 MB cada e **não são versionados**. O que está no
repositório são derivados gerados a partir deles: recorte de enquadramento,
redimensionamento e compressão, sem filtro, sem suavização de pele e sem alteração de
cor ou proporção.

| Arquivo | Origem | Onde aparece |
|---|---|---|
| `retrato-consulta-*` | `_MG_9457` | Abertura (LCP, com `preload`) |
| `retrato-apresenta-*` | `_MG_9826` | Seção “Quem atende você” |
| `rotina-espelho-*` | `_MG_9521` | Seção Pele Lapidada |
| `ambiente-espaco-*` | `_MG_9947` | Seção “Como agendar” |
| `retrato-luz-*` | `_MG_9579` | Fechamento |
| `og-compartilhamento.jpg` | `_MG_9457` | Cartão de compartilhamento (1200×630) |

Cada imagem tem três larguras em WebP, servidas por `srcset`/`sizes`, mais um JPEG de
fallback, com exceção do cartão de compartilhamento.

Para trocar uma foto, gere os derivados nas mesmas larguras e mantenha os nomes, porque o HTML
não precisa de alteração.

O cabeçalho e os ícones de navegador usam o monograma do arquivo de marca
`icone fundo.png`. O nome profissional e o CRM continuam em texto.

Os cards usam prévias locais das publicações de `@dra.laisjunqueira`. Os arquivos
`instagram-habitos.jpg`, `instagram-melasma.jpg` e `instagram-etapas.jpg` correspondem
aos links na seção Conteúdo. A terceira prévia é um recorte da imagem da publicação.
O Instagram é acessado quando a pessoa abre o link.

### Imagens que foram removidas e não devem voltar

- Quatro fotos do pacote antigo eram **capturas de tela de celular com marca d’água
  “DS FOTOGRAFIA”**. Não podem ser usadas, e remover a marca d’água não é alternativa:
  o caminho é pedir os arquivos licenciados ao fotógrafo.
- Havia uma **foto de antes e depois de uma paciente**. O capítulo XII do Manual de
  Publicidade Médica não permite publicar resultado ou antes/depois de forma isolada:
  a divulgação educativa exige um conjunto de quatro etapas, com imagens de pelo menos
  quatro pacientes diferentes, autorização de cada um e descrição de possíveis
  complicações. A foto saiu do site.

---

## Pendências

O atendimento presencial acontece na **Clínica Bem Star, Rua José de Mattos
Junqueira, 108, Centro, Conceição do Rio Verde, MG**. O endereço aparece no cartão de
localização da seção “Como agendar”, na resposta correspondente do FAQ e no JSON-LD.

### O mapa do cartão de localização

O cartão exibe o mapa do Google embutido, por `iframe`, usando a URL de busca com o
endereço completo (`/maps?q=...&output=embed`), sem chave de API. O iframe tem
`loading="lazy"`, `title` descritivo e altura contida: cerca de 190 px no celular e
330 px ou mais ao lado do texto no desktop, para não dominar a página.

Dois pontos a considerar:

- O Google exibe o aviso “O local mostrado não é preciso” para esse endereço. O mapa
  mostra a rua certa, mas o pino pode não cair exatamente na porta. Criar um perfil de
  empresa verificado no Google resolveria isso e melhoraria a busca local.
- O `iframe` carrega scripts e cookies do Google quando o visitante rola até o cartão,
  **sem passar pelo aviso de consentimento** usado para o Clarity. Isso está declarado na
  política de privacidade. Se quiser rigor maior, troque o `iframe` por uma imagem de
  prévia com botão “carregar mapa”, de modo que nada do Google seja requisitado antes do
  clique.

Itens que dependem de confirmação da médica antes de serem adicionados:

1. **Identificação do estabelecimento.** O nome “Clínica Bem Star” é exibido a pedido da
   profissional. Para divulgação de estabelecimento, o art. 5º da Resolução CFM 2.336/2023
   pede o número de cadastro da clínica no CRM e o nome e CRM do diretor técnico-médico.
   Reúna esses dados e avalie incluí-los junto ao cartão de localização.
2. **Horários de atendimento.** Não publicados.
3. **Valores.** O FAQ informa que são passados no contato, e nenhum valor é citado.
4. **Convênios.** Nenhuma afirmação foi feita, em nenhum sentido.
5. **Formação complementar.** Só consta a graduação, que é dado oficial do CRM. Cursos e
   pós-graduações só entram com comprovação e cadastro no CRM; sem RQE, a nomenclatura
   exigida inclui a palavra “NÃO ESPECIALISTA” em caixa-alta, na mesma fonte, tamanho e
   cor do restante.

### Observação sobre o Instagram

A identificação no perfil está correta hoje (“Dra. Laís Junqueira | Médica | CRM/MG
97910”, repetida na assinatura dos posts recentes). Porém **uma publicação de agosto de
2025 está assinada “Dermatologia & Cosmetologia”**, o que não corresponde ao registro no
CRM. Vale revisar e corrigir essa postagem, que é uma pendência do perfil, não do site.

---

## Página de links (/links/)

`links/index.html` é a página da bio do Instagram, no lugar do Linktree. Fica em
`https://dralaisjunqueira.com.br/links/` e é independente: todo o CSS está embutido
no próprio arquivo, porque a página é pequena e assim abre numa requisição só, que é
o que importa em algo aberto pela bio.

Imagens, ícones e o módulo de consentimento vêm do site principal por caminho
relativo (`../assets/...`, `../consentimento.js`). Nada é duplicado. Se a pasta
mudar de lugar, esses caminhos precisam mudar junto.

Apache serve `index.html` por padrão e acrescenta a barra final sozinho, então
`/links` e `/links/` levam à mesma página.

**Foto escolhida: `retrato-luz`.** Das quatro aprovadas, duas (`retrato-apresenta`
e `retrato-consulta`) são composições horizontais, montadas em volta da mesa, do
notebook e da prateleira: num quadro estreito o cenário é cortado e o resultado fica
confuso. `retrato-sobrio` é quadrada e não tem versão vertical. `retrato-luz` é a
única feita de pé, com a janela e a cortina formando linhas verticais, fundo limpo e
sobra de enquadramento acima da cabeça, então aguenta o corte 3:4 sem perder a
pessoa. A luz quente dela também combina com `--bg` e `--gold`.

Os três botões cabem acima da dobra num celular de 375x812, com o principal
começando aos 428px.

### Clarity em /links/

Foi instalado, com uma diferença deliberada: **a página não exibe o aviso sozinha.**

O motivo é que `/links/` é página de passagem, aberta pela bio do Instagram para um
toque e pronto. Um painel de consentimento cobrindo os botões atrapalharia a única
coisa que ela faz. Então, lá:

- se já houver autorização registrada neste navegador, o Clarity carrega normalmente;
- se não houver, nada é carregado e nada é perguntado;
- o botão “Preferências de privacidade”, no rodapé, abre o mesmo painel para quem
  quiser aceitar ou recusar ali.

Vale saber o efeito: como a maioria de quem chega por `/links/` nunca passou pela home,
boa parte não terá autorização registrada, então **o volume de dados dessa página será
pequeno**. Se preferir perguntar também ali, basta acrescentar `"/links/"` à constante
`PERGUNTA` em `consentimento.js`.

O projeto Clarity é o mesmo (`zpnz77jxky`), o registro da escolha é o mesmo
(`lj-analytics-consent-v1` em `localStorage`, válido para todo o domínio) e o
mecanismo é o mesmo arquivo. Não existe segunda configuração.

### consentimento.js

O módulo saiu de `script.js` e virou arquivo próprio, carregado pelas três páginas.
Antes ele vivia no fim do `script.js`, que a página de links não tem motivo para
carregar inteiro. Duas constantes controlam onde ele age:

- `PAGINAS`: onde o Clarity pode carregar. Hoje `/`, `/index.html`, `/links/` e
  `/links/index.html`.
- `PERGUNTA`: onde o aviso aparece sozinho. Hoje `/`, `/index.html` e
  `/privacidade.html`, que é o que já valia antes.

O link da política dentro do painel virou absoluto (`/privacidade.html`). Relativo,
ele apontaria para `/links/privacidade.html` e daria 404.

## Google: o resultado que abria a política de privacidade

Investigado em 9 de dezembro de 2026. **Não há defeito no site.** O que existe é um
problema maior: o domínio não está no índice do Google.

**O que foi conferido**

| Verificação | Resultado |
| --- | --- |
| `https://dralaisjunqueira.com.br/` | 200, sem nenhum redirecionamento |
| `canonical` da home | `https://dralaisjunqueira.com.br/` |
| `canonical` da política | `https://dralaisjunqueira.com.br/privacidade.html` |
| `meta refresh` | não existe em nenhuma das páginas |
| Redirecionamento em JavaScript | nenhum. `location` não é alterado |
| `.htaccess` | só `www` para sem `www` e cabeçalhos de cache |
| Cabeçalho `Location` na home | não existe |
| `robots.txt` | `Allow: /`, com o sitemap declarado |
| `sitemap.xml` | as três URLs, com a home em prioridade 1.0 |
| Links internos na home | 1 para a política, 1 para a raiz |

**O que a busca mostra**

`site:dralaisjunqueira.com.br` não devolve nenhum documento. Procurar
`"Dra. Laís Junqueira"` devolve Instagram e Facebook, e nenhuma página do domínio.
Ou seja, não existe resultado do site no Google para ser clicado.

O Search Console confirma: a conta não tem nenhuma propriedade cadastrada. O site
nunca foi adicionado, nunca foi verificado e o sitemap nunca foi enviado.

**Explicação mais provável para o que foi visto**

Sem resultado do site no Google, o que leva direto à política é quase certamente a
sugestão do próprio navegador. `privacidade.html` foi aberta várias vezes nos testes
recentes, e o campo de busca do celular sugere endereços do histórico junto com os
resultados da pesquisa. Vale repetir o teste num navegador anônimo, onde não há
histórico, para confirmar.

**O que precisa ser feito, e só a titular da conta pode fazer**

1. Adicionar a propriedade no Search Console e verificar a posse.
2. Enviar `https://dralaisjunqueira.com.br/sitemap.xml`.
3. Inspecionar a URL da home e pedir indexação.

A atualização do que aparece na busca depende de o Google rastrear o site de novo.
Isso leva tempo, não tem prazo definido e pedir indexação não garante que a página
entre no índice nem em que posição.

**Ponto solto que atrapalha**

A versão antiga no GitHub Pages continua no ar em
`https://fflucasff.github.io/Site-Lais-Junqueira/`, servindo um build anterior com
`canonical` apontando para o próprio endereço do github.io. É conteúdo duplicado
competindo com o domínio. Ainda não está indexado, mas convém encerrar em
**Settings → Pages → Unpublish site** antes que esteja.

## Publicação na Hostinger

### Requisitos

No hPanel, confirme que a hospedagem ativa oferece **site PHP/HTML personalizado**,
Gerenciador de Arquivos, raiz pública `public_html`, suporte a `.htaccess` e SSL
para o domínio com e sem `www`. Para este site basta servir os arquivos estáticos.
O registro do domínio sozinho pode exibir a página de estacionamento da Hostinger.
[Criar site PHP/HTML](https://www.hostinger.com/support/1583214-how-to-add-a-website-in-hostinger/) ·
[Gerenciador de Arquivos](https://www.hostinger.com/support/4548688-basic-actions-in-the-file-manager-in-hostinger/).

### Preparar o ZIP

Na raiz do repositório, use um commit que já passou pelas verificações abaixo.
O comando inclui os arquivos públicos na raiz do pacote, inclusive `.htaccess`.

```powershell
git archive --format=zip --output=../site-lais-junqueira-hostinger.zip HEAD -- .htaccess index.html privacidade.html styles.css script.js consentimento.js robots.txt sitemap.xml assets links
tar -tf ../site-lais-junqueira-hostinger.zip
```

A pasta `links` entra inteira e vira `public_html/links/index.html`. `consentimento.js`
fica na raiz, ao lado de `script.js`: as três páginas o carregam.

### Publicar e verificar

1. No [hPanel](https://hpanel.hostinger.com/), acesse **Sites → Gerenciar** no
   domínio correto. Se ele ainda não tiver um site vinculado, crie um site
   PHP/HTML personalizado no plano contratado e associe o domínio.
2. Registre o commit da versão. Antes de substituir qualquer arquivo, salve uma
   cópia da raiz pública, inclusive arquivos ocultos, fora de `public_html`.
   Guarde também os valores atuais dos registros web caso precise ajustá-los.
3. No **Gerenciador de Arquivos**, suba e extraia o ZIP em uma pasta temporária.
   Mova os arquivos públicos para `public_html` do domínio de modo que
   `public_html/index.html` e `public_html/assets/` existam diretamente. Mantenha
   o ZIP e o backup fora da pasta pública. Se houver um `default.php` de
   estacionamento nessa pasta, mova-o para o backup. Caso já exista
   `.htaccess`, preserve as regras necessárias da hospedagem e incorpore a regra
   do pacote antes de regras gerais de redirecionamento ou roteamento.
   [Extração de ZIP no hPanel](https://www.hostinger.com/support/1869114-how-to-upload-backups-with-file-manager-in-hostinger/).
4. Compare os registros DNS web do domínio com o apontamento indicado
   pelo hPanel para esse site. Ajuste somente se necessário o registro de
   `@` e o de `www`, que normalmente é um CNAME para o domínio sem `www`.
   Preserve os nameservers e registros de e-mail e outros serviços, incluindo
   MX, SPF, DKIM e DMARC.
   [Apontamento do domínio](https://www.hostinger.com/support/4407303-where-to-find-the-a-record-of-your-hosting-plan-at-hostinger/) ·
   [Configuração de www](https://www.hostinger.com/support/1583410-domain-does-not-work-with-www-at-hostinger/).
5. Confira o certificado para os dois nomes em **Segurança → SSL** e confirme que
   **Forçar HTTPS** está ativo. A regra em `.htaccess` redireciona `www` com
   status 301 e preserva o caminho e a consulta.
   [Forçar HTTPS](https://www.hostinger.com/br/support/1583201-como-redirecionar-de-http-para-https-e-vice-versa-hostinger/).
6. Teste a URL principal e abra `/privacidade.html` diretamente. Confira os
   arquivos `/robots.txt` e `/sitemap.xml`, a foto de compartilhamento
   `/assets/images/og-compartilhamento.jpg` e as verificações abaixo. A opção
   `-L` do curl segue os redirecionamentos e mostra se todos os destinos convergem.

```powershell
curl.exe -fsSI https://dralaisjunqueira.com.br/
curl.exe -fsSI https://dralaisjunqueira.com.br/privacidade.html
curl.exe -fsS https://dralaisjunqueira.com.br/robots.txt
curl.exe -fsS https://dralaisjunqueira.com.br/sitemap.xml
curl.exe -fsSI https://dralaisjunqueira.com.br/assets/images/og-compartilhamento.jpg
curl.exe -fsSIL "http://www.dralaisjunqueira.com.br/privacidade.html?teste=1"
curl.exe -fsSIL "https://www.dralaisjunqueira.com.br/privacidade.html?teste=1"
curl.exe -fsSIL "http://dralaisjunqueira.com.br/privacidade.html?teste=1"
```

O HTML da abertura deve identificar a Dra. Laís Junqueira como médica, com
`CRM-MG 97910`. Os três últimos comandos devem terminar na página de privacidade
em HTTPS sem `www`, com `?teste=1`.

### Cache: por que a página já apareceu sem formatação

Em 8 de dezembro o site ficou no ar com o HTML novo e o CSS antigo do cache. O arquivo
correto estava no servidor, mas o navegador e o CDN da Hostinger continuaram entregando
a versão anterior, e sem as regras novas o `<address>` voltou ao itálico padrão e o
cartão perdeu o desenho.

Duas defesas foram adicionadas:

1. **Versão na URL do asset.** O HTML chama `styles.css?v=AAAAMMDD` e `script.js?v=...`.
   **A cada publicação, troque esse valor nos dois arquivos HTML.** É o que obriga o
   navegador a buscar o arquivo novo.
2. **`Cache-Control` no `.htaccess`.** HTML, CSS e JS vão com `no-cache, must-revalidate`,
   então o navegador sempre confere se mudou. Imagens seguem com cache de 30 dias, já que
   trocam de nome quando trocam de conteúdo.

Para conferir se a versão certa está no ar, sem ser enganado pelo cache:

```powershell
curl.exe -s "https://dralaisjunqueira.com.br/styles.css?x=1" | Select-String -Pattern "local__mapa" -SimpleMatch
```

Se não retornar nada, o CSS que subiu está desatualizado.

### Checklist antes de publicar

- [ ] Identificação “Médica · CRM-MG 97910” visível na página principal
- [ ] Nenhuma menção a especialidade sem RQE confirmado
- [ ] Nenhuma promessa de resultado, garantia ou superlativo
- [ ] Antes e depois apenas na seção `#resultados`, com os quatro elementos do
      capítulo XII juntos e autorização assinada de cada paciente. Fora dela,
      nenhuma imagem de paciente
- [ ] Links de WhatsApp apontando para o número correto, com mensagem neutra
- [ ] Imagens novas convertidas para WebP com `width`/`height` e `alt` descritivo
- [ ] `canonical`, `og:url`, `robots.txt` e `sitemap.xml` com a URL correta
- [ ] Testar menu, FAQ e CTA no celular; navegar a página inteira pelo teclado
- [ ] Nenhum travessão longo ou médio como pontuação; usar vírgula, dois-pontos ou frases separadas
- [ ] Cartão de localização com nome, endereço, link do mapa e CTA separados
- [ ] Trocar o `?v=` de `styles.css`, `script.js` e `consentimento.js` nas três páginas
- [ ] Abrir `/links/` direto e conferir os três botões, a foto e o monograma
- [ ] Subir **todos** os arquivos, não só o index.html

### Revisão de 9 de dezembro de 2026

Produção conferida antes de alterar: `index.html` e `privacidade.html` no ar eram
iguais, byte a byte, aos do commit `c6faa6c`, e `styles.css?v=` e `script.js?v=`
também. Só o endereço sem a consulta de versão (`/styles.css`) ainda devolve uma
cópia antiga do cache, o que não afeta o site, porque o HTML sempre pede a URL
com `?v=`.

**O que mudou**

1. `.nota`, o aviso entre os atendimentos e a seção Pele Lapidada. Tinha o mesmo
   corpo do texto dos cartões, 14,8px, e disputava atenção com o conteúdo. Passou
   a um corpo próprio, de 12,8px no celular a 13,8px no desktop, com entrelinha de
   1,6, espaçamento menor acima e medida de 60 caracteres. Como o corpo diminuiu, a
   cor escureceu de `--ink-2` para `#615549` e o contraste subiu de 4,67:1 para
   5,47:1 sobre o fundo `--sand`. A altura no celular caiu de 148px para 99px.
2. `.ident`, o link do logo no cabeçalho, tinha 40px de altura em todos os
   tamanhos, abaixo dos 44px de alvo de toque. Recebeu `min-height:44px`.
3. Acordeão das dúvidas. A abertura e o fechamento escreviam as duas alturas em
   quadros consecutivos via `requestAnimationFrame`. Quando o navegador agrupava
   as duas escritas num quadro só, a transição não chegava a começar, logo
   `transitionend` nunca disparava: o painel ficava preso numa altura fixa em px
   e, ao fechar, continuava sem o atributo `hidden`, ou seja, visível para leitor
   de tela e alcançável por Tab. Agora uma leitura de `offsetHeight` força o
   recálculo entre as duas escritas, o que torna a transição determinística, e um
   `setTimeout` de 420ms serve de rede de segurança caso ela não rode. O auxiliar
   `proxFrame` saiu, porque ninguém mais o usava.

**Testes**

- Layout em 375px, 768px, 1280px e 1536px: sem rolagem horizontal, 22 imagens
  carregadas, nenhum `alt` ausente, nenhum alvo de toque abaixo de 44px e nenhum
  texto abaixo do mínimo de contraste do AA.
- Acordeão no Chrome: cinco ciclos de abrir e fechar, mais reabertura rápida no
  meio da transição e troca para outro item. Em todos, `hidden` e a altura inline
  terminaram no estado certo e só um item ficou aberto.
- Menu do celular: abre, fecha, muda o `aria-label`, prende o foco e fecha no Esc.
- Âncoras internas: as 34 resolvem. Todo `target="_blank"` leva `rel` com `noopener`.
- JSON-LD válido, com Physician, MedicalBusiness, WebSite e FAQPage.
- Console sem erros na página principal e em `privacidade.html`.
- Conteúdo: nenhum travessão, nenhuma menção a especialidade ou RQE, identificação
  `CRM-MG 97910` presente, endereço da Clínica Bem Star e atendimento online
  mantidos.

Observação de método: o painel de pré-visualização do app estrangula temporizadores
e suspende quadros quando está oculto, o que falseia qualquer medição de transição.
Medidas de tempo foram feitas no Chrome.

### Reverter uma publicação

Restaure em `public_html` o backup da versão anterior, inclusive o `.htaccess`,
ou extraia o ZIP da última versão funcional. Qualquer commit já publicado vira um
pacote de retorno, porque o que sobe é exatamente o que o `git archive` gera:

```powershell
git archive --format=zip --output=../rollback-c6faa6c.zip c6faa6c
``` Mova para fora da raiz pública os
arquivos que existam somente na versão revertida. Se o apontamento web mudou
durante a migração e for a causa da falha, restaure apenas os registros web
anotados. Limpe o cache da hospedagem ou CDN e confira o domínio, as páginas,
HTTPS e WhatsApp novamente. Guarde o commit e o ZIP correspondentes a cada
publicação para reproduzir a versão.

### Desativar a versão antiga no GitHub Pages

A origem de publicação do Pages foi alterada de **Deploy from a branch** para
**GitHub Actions**. O repositório não tem workflow de publicação, e a última
versão permanece servida no [endereço antigo](https://fflucasff.github.io/Site-Lais-Junqueira/).
Depois de confirmar todos os testes no domínio da Hostinger, use **Settings →
Pages → Unpublish site** e verifique se o endereço antigo parou de servir o
site. O código e o histórico continuam no GitHub.
[Documentação do GitHub](https://docs.github.com/en/pages/getting-started-with-github-pages/unpublishing-a-github-pages-site).

---

## Aviso

Esta documentação registra as verificações feitas na construção do site e não constitui
parecer jurídico nem aprovação do CRM. A responsabilidade pelo conteúdo publicado é da
profissional.
