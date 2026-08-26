# Como publicar este relatório

Feito sob medida para o seu caso: repositório já criado em
**https://github.com/ledslepan-lab/planos-governo-2027** e PDFs já salvos em
`C:\Users\conta\OneDrive\Documentos\planos_de_governo_presidentes`.

---

## Passo 1 — Descompacte o ZIP inteiro, de uma vez

**Este foi o problema da primeira tentativa.** Ao clicar arquivo por arquivo, cada um
cai solto na pasta Downloads (`index_1.html`) e o `estilo.css` fica para trás — por
isso a página apareceu sem formatação nenhuma.

1. Baixe `relatorio-site.zip`.
2. Clique com o botão direito → **Extrair tudo**. Escolha, por exemplo,
   `C:\Users\conta\Documentos\planos-governo-2027`.
3. Confirme que dentro da pasta `site` existem: os cinco `.html`, o `estilo.css`,
   os dois `.js`, a pasta `dados` e a pasta `originais`.

**Não mova nem renomeie arquivos soltos.** Os caminhos são relativos: o HTML procura
o `estilo.css` na mesma pasta e os dados em `dados/`.

## Passo 2 — Teste no seu computador antes de publicar

Duplo clique em `index.html`. Deve abrir com fundo claro, faixa colorida no topo e
menu escuro. Percorra a lista:

- [ ] A capa tem cores e o botão **Acessar o relatório** funciona.
- [ ] Na página dos macrotemas, cada card tem a barra colorida das cinco candidaturas.
- [ ] **Nota de leitura** abre a janela sobreposta.
- [ ] Abrir um macrotema mostra as fichas coloridas por candidatura.
- [ ] Clicar em duas candidaturas filtra e reordena as fichas.
- [ ] **Baixar fichas + contexto** gera **um** arquivo `.md` (contexto no topo, fichas em seguida).
- [ ] Reduzindo a janela, o botão **Menu** aparece e abre.

Se a página ainda aparecer sem formatação, é sinal de que o `estilo.css` não está na
mesma pasta do `index.html`. Volte ao passo 1.

## Passo 3 — Copie os cinco PDFs

Da pasta `C:\Users\conta\OneDrive\Documentos\planos_de_governo_presidentes`,
copie os arquivos para `site\originais\` e renomeie exatamente assim:

| Candidatura | Nome do arquivo |
|---|---|
| Flávio Bolsonaro | `bolsonaro.pdf` |
| Ronaldo Caiado | `caiado.pdf` |
| Lula | `lula.pdf` |
| Renan Santos | `santos.pdf` |
| Romeu Zema | `zema.pdf` |

**Não é preciso editar nada.** Os links já apontam para cá. Em `documentos.html`
cada documento tem dois links: **cópia local** (esses arquivos) e **origem** (TSE,
Poder360, Congresso em Foco). Se você não copiar os PDFs, só a cópia local fica
quebrada — o resto continua funcionando.

Apague o arquivo `COLOQUE-OS-PDFS-AQUI.txt` depois de copiar.

## Passo 4 — Envie para o GitHub

O repositório já existe. Pelo navegador, sem instalar nada:

1. Abra https://github.com/ledslepan-lab/planos-governo-2027
2. Clique em **Add file → Upload files**.
3. Abra a pasta `site` no Explorador, selecione **tudo que está dentro dela**
   (`Ctrl+A`) e arraste para a área de upload do GitHub. Arraste o *conteúdo* da
   pasta `site`, não a pasta em si — o `index.html` precisa ficar na raiz do
   repositório.

   **Atenção ao arquivo `.nojekyll`.** Ele começa com ponto e o Explorador do
   Windows o esconde por padrão. Ative *Exibir → Itens ocultos* antes do `Ctrl+A`.
   Sem ele, o GitHub processa o site com o Jekyll, que pode ignorar arquivos e
   quebrar páginas. É um arquivo vazio, mas precisa subir.
4. Se o navegador travar com o volume, envie em duas levas: primeiro os arquivos
   soltos (`.html`, `.css`, `.js`, `.md`, `.txt`), depois as pastas `dados` e
   `originais`.
5. Em *Commit changes*, escreva `versão 1.1` e clique em **Commit changes**.

Os PDFs somam cerca de 30 MB. O limite do GitHub é 100 MB por arquivo, então não há
problema — mas se algum PDF passar de 100 MB, hospede-o em outro lugar e mantenha
apenas o link de origem.

## Passo 5 — Ligue o GitHub Pages

1. No repositório, vá em **Settings** (aba do topo).
2. No menu da esquerda, clique em **Pages**.
3. Em *Source*, escolha **Deploy from a branch**.
4. Em *Branch*, selecione `main` e a pasta `/ (root)`. Clique em **Save**.
5. Espere de 1 a 3 minutos e recarregue a página.

O endereço será:

```
https://ledslepan-lab.github.io/planos-governo-2027/
```

## Passo 6 — Teste no ar, inclusive no celular

Refaça a lista do passo 2 no endereço publicado. Abra também no celular — é onde a
maioria vai acessar, e onde o peso das páginas importa.

Confira ainda:

- [ ] Os links **cópia local** abrem os PDFs.
- [ ] Baixar um recorte, depois baixar **outro** sem recarregar a página — deve
      funcionar nas duas vezes, sem aviso do navegador sobre "vários arquivos".
- [ ] Um endereço inventado (`.../xyz.html`) cai numa página 404 formatada.
- [ ] `https://ledslepan-lab.github.io/planos-governo-2027/macrotema.html?mt=M09`
      abre direto em saúde.

---

## Depois, para atualizar

Suba os arquivos novos por cima, no mesmo repositório. A republicação é automática e
leva 1 a 2 minutos. O histórico do GitHub registra cada alteração com data — o que,
para um estudo que promete publicar suas correções, é um bônus e não um detalhe.

## Ao divulgar

Aponte para a **página do macrotema** que interessa, não para a capa. É mais leve no
celular e leva a pessoa ao conteúdo em vez da introdução.

E leve junto a advertência que o relatório repete em todas as páginas: **contar
fichas mede como o documento foi escrito, não a qualidade nem a quantidade de
propostas de uma candidatura.** É o erro de leitura mais provável, e o único capaz de
transformar um estudo sem ranking em munição de ranking.
