# Site — Dra. Laís Junqueira

Site institucional estático (HTML + CSS + JavaScript, sem dependências e sem build),
publicado no GitHub Pages.

**Produção:** https://fflucasff.github.io/Site-Lais-Junqueira/
**Branch de publicação:** `main` (raiz) — qualquer push para `main` republica o site.

---

## Identificação profissional

A identificação exibida no site foi conferida na busca pública do CRM-MG:

| Campo | Valor |
|---|---|
| Nome | Laís Silveira Junqueira |
| Registro | CRM 97910/MG — inscrição principal, situação **regular** |
| Especialidade | **Médico sem especialidade registrada** (não há RQE) |
| Graduação | Faculdade de Ciências Médicas e da Saúde de Juiz de Fora |

Por isso o site identifica a profissional **sempre** como
**Dra. Laís Junqueira · Médica · CRM-MG 97910** — nome, a palavra *Médica* e o número do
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
├── .nojekyll           Impede o Jekyll de processar o site
└── assets/
    ├── images/         Derivados responsivos em WebP (+ fallback JPEG)
    └── icons/          favicon.svg, apple-touch-icon.png
```

## Onde editar

Tudo que muda com frequência está no objeto **`CONFIG`**, no topo do `script.js`:
nome, título, CRM, cidade, número de WhatsApp, mensagem padrão e Instagram.
Os links de WhatsApp da página inteira são montados a partir dele.

A mensagem padrão é deliberadamente neutra e **não pede sintomas, fotos nem dados de
saúde**:

> “Olá! Vim pelo site e gostaria de informações sobre agendamento de consulta.”

**`ANALYTICS`** (logo abaixo) está vazio: nenhum script de terceiro é carregado enquanto
não houver um ID. Os eventos previstos (clique no WhatsApp, clique no Instagram, clique
em conteúdo) não enviam dados de saúde nem identificadores pessoais. Se algum ID for
ativado, revise antes a política de privacidade e avalie a necessidade de banner de
consentimento.

## Imagens

Os originais do ensaio têm 10–20 MB cada e **não são versionados**. O que está no
repositório são derivados gerados a partir deles: recorte de enquadramento,
redimensionamento e compressão — sem filtro, sem suavização de pele e sem alteração de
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
fallback. Total de assets: **~940 KB**.

Para trocar uma foto, gere os derivados nas mesmas larguras e mantenha os nomes — o HTML
não precisa de alteração.

### Imagens que foram removidas e não devem voltar

- Quatro fotos do pacote antigo eram **capturas de tela de celular com marca d’água
  “DS FOTOGRAFIA”**. Não podem ser usadas, e remover a marca d’água não é alternativa:
  o caminho é pedir os arquivos licenciados ao fotógrafo.
- Havia uma **foto de antes e depois de uma paciente**. O capítulo XII do Manual de
  Publicidade Médica não permite publicar resultado ou antes/depois de forma isolada —
  a divulgação educativa exige um conjunto de quatro etapas, com imagens de pelo menos
  quatro pacientes diferentes, autorização de cada um e descrição de possíveis
  complicações. A foto saiu do site.

---

## Pendências

Itens que dependem de confirmação da médica antes de serem adicionados:

1. **Cidade do atendimento presencial.** O site informa *Conceição do Rio Verde — MG*,
   herdado da versão anterior e compatível com o DDD 35 do WhatsApp. Confirmar.
2. **Endereço completo e mapa.** Não publicados por falta de confirmação.
3. **Nome da clínica.** O perfil mostra um espaço de atendimento identificado como
   “Clínica Bem Star”. O site **não** o nomeia: o art. 5º da Resolução CFM 2.336/2023
   exige, para divulgar estabelecimento, o número de cadastro dele no CRM e o nome e CRM
   do diretor técnico-médico. Com esses dados em mãos, a menção pode ser incluída.
4. **Horários de atendimento.** Não publicados.
5. **Valores.** O FAQ informa que são passados no contato — nenhum valor é citado.
6. **Convênios.** Nenhuma afirmação foi feita, em nenhum sentido.
7. **Formação complementar.** Só consta a graduação, que é dado oficial do CRM. Cursos e
   pós-graduações só entram com comprovação e cadastro no CRM; sem RQE, a nomenclatura
   exigida inclui a palavra “NÃO ESPECIALISTA” em caixa-alta, na mesma fonte, tamanho e
   cor do restante.
8. **Domínio próprio.** O site usa a URL do GitHub Pages em `canonical`, `og:url`,
   `robots.txt` e `sitemap.xml`. Ao migrar, atualize os quatro.

### Observação sobre o Instagram

A identificação no perfil está correta hoje (“Dra. Laís Junqueira | Médica | CRM/MG
97910”, repetida na assinatura dos posts recentes). Porém **uma publicação de agosto de
2025 está assinada “Dermatologia & Cosmetologia”**, o que não corresponde ao registro no
CRM. Vale revisar e corrigir essa postagem — é uma pendência do perfil, não do site.

---

## Publicação

O site é estático e não tem build. Para publicar:

```powershell
git add -A; git commit -m "mensagem"; git push origin main
```

O GitHub Pages republica automaticamente em cerca de um minuto.

### Checklist antes de publicar

- [ ] Identificação “Médica · CRM-MG 97910” visível na página principal
- [ ] Nenhuma menção a especialidade sem RQE confirmado
- [ ] Nenhuma promessa de resultado, garantia ou superlativo
- [ ] Sem antes/depois nem imagem de paciente
- [ ] Links de WhatsApp apontando para o número correto, com mensagem neutra
- [ ] Imagens novas convertidas para WebP com `width`/`height` e `alt` descritivo
- [ ] `canonical`, `og:url`, `robots.txt` e `sitemap.xml` com a URL correta
- [ ] Testar menu, FAQ e CTA no celular; navegar a página inteira pelo teclado

---

## Aviso

Esta documentação registra as verificações feitas na construção do site e não constitui
parecer jurídico nem aprovação do CRM. A responsabilidade pelo conteúdo publicado é da
profissional.
