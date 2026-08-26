# Errata — conferência de paginação (Fase 6, bloco 1)

Data da apuração: 24/08/2026. Ambiente revalidado antes da apuração:

| Controle | Resultado |
|---|---|
| Carga dos cinco documentos com paginação | 5/5, nenhum arquivo vazio |
| Verificação integral de citações (`verif.py`) | **956/956** |
| Controle T2 — `checkpag2.py` sobre M20 | **21/21** |
| Controle T2 — `checkpag2.py` sobre M13 | **20/20** |

**Nenhuma palavra de nenhum trecho citado foi alterada.** As correções abaixo incidem
exclusivamente sobre o campo de página declarada. A verificação de citações permanece
em 956/956 depois das correções.

---

## 1. Situação antes da correção

Conferência de paginação sobre os 956 registros com citação:

| Situação | Nº |
|---|---|
| Página exata | 933 |
| Frase repetida no documento (a página declarada está entre as calculadas) | 6 |
| Divergência real | 15 |
| Não localizada por trecho contínuo | 2 |

As 15 divergências reais correspondem exatamente à lista triada na decisão T3.

## 2. Correções aplicadas — 13 casos de página deslocada em uma unidade

Cada trecho foi localizado uma única vez no documento (unicidade conferida por script),
o que torna a página apurada inequívoca dentro da convenção de paginação vigente.

| Ficha | Candidatura | Macrotema | Declarava | Correto | Sentido |
|---|---|---|---|---|---|
| `i-cai-11` | Caiado | M05 | p. 47 | p. 48 | +1 |
| `i-zem-19` | Zema | M05 | p. 30 | p. 31 | +1 |
| `s-cai-8` | Caiado | M09 | p. 84 | p. 85 | +1 |
| `e10-zem-13` | Zema | M10 | p. 52 | p. 53 | +1 |
| `en-cai-3` | Caiado | M25 | p. 35 | p. 36 | +1 |
| `e10-san-4` | Renan Santos | M10 | p. 31 | p. 32 | +1 |
| `s-lul-10` | Lula | M09 | p. 38 | p. 37 | −1 |
| `en-lul-5` | Lula | M25 | p. 66 | p. 65 | −1 |
| `en-lul-6` | Lula | M25 | p. 66 | p. 65 | −1 |
| `en-lul-8` | Lula | M25 | p. 67 | p. 66 | −1 |
| `en-lul-9` | Lula | M25 | p. 67 | p. 66 | −1 |
| `i-bol-3` | Flávio Bolsonaro | M05 | p. 51 | p. 50 | −1 |
| `e10-bol-6` | Flávio Bolsonaro | M10 | p. 36 | p. 35 | −1 |

Os erros ocorrem nos dois sentidos e em quatro das cinco candidaturas, o que afasta a
hipótese de deslocamento sistemático da convenção de paginação e indica lapsos
individuais de transcrição.

## 3. Correções aplicadas — 3 casos da regra L4

Citações que atravessam a virada de página passam a usar notação de intervalo.
Nos três casos, o trecho foi localizado por script **apenas na junção** das duas
páginas, e em nenhuma das duas isoladamente.

| Ficha | Candidatura | Declarava | Correto | Situação no documento |
|---|---|---|---|---|
| `s-lul-1` | Lula | p. 35 | pp. 34–35 | trecho começa na p. 34 e atravessa o marcador da p. 35 |
| `w-bol-5` | Flávio Bolsonaro | p. 44 | pp. 43–44 | frase parte na p. 43 (“…vamos criar um contrato de”) e conclui na p. 44 |
| `s-lul-14` | Lula | p. 39 | pp. 38–39 | o número de página aparece dentro da frase, entre duas palavras |

`w-bol-5` e `s-lul-14` eram as duas fichas registradas como “não localizadas por trecho
contínuo”. **Não eram erro de citação:** a citação é literal e correta nos dois casos, e a
não localização era limitação do conferidor, que buscava dentro de uma página por vez.

## 4. Falsos positivos identificados — 6 casos, sem correção de ficha

`t-bol-1`, `t-bol-2`, `t-bol-3`, `en-bol-4`, `agr-bol-1` e `c-san` foram sinalizados porque a
frase citada se repete no documento e o script devolve mais de uma página. Em todos, a
página declarada está entre as calculadas. **As fichas estão corretas.** O ajuste cabe ao
critério de aceitação do conferidor, não às fichas.

## 5. Situação após a correção

| Situação | Nº |
|---|---|
| Página exata | 947 |
| Frase repetida (declarada confere) | 6 |
| Regra L4, conferida na junção | 2 |
| **Pendente de decisão metodológica** | **1** (`i-san-10`) |
| Citações verificadas | **956/956** |

---

## 6. Pendente — `i-san-10`

A ficha declara p. 24, capítulo Missão Rondon. O trecho citado está literalmente no
documento, mas na **p. 6**, no resumo executivo. Além disso, o conteúdo específico da
p. 24 sobre portos e aeroportos já está registrado em `i-san-8` e `i-san-9`, o que
configura possível sobreposição com a regra N1.

Três encaminhamentos possíveis, todos legítimos; a escolha é decisão metodológica e
não foi aplicada:

1. Corrigir a página para p. 6 e trocar o rótulo de capítulo para o resumo executivo,
   mantendo a ficha.
2. Reextrair a partir da p. 24, substituindo o trecho pelo texto específico do capítulo —
   altera conteúdo da ficha e exige repontuação.
3. Retirar a ficha por sobreposição com `i-san-8` e `i-san-9`, registrando a retirada.

## 7. Limitação declarada — convenção de paginação nos documentos em Markdown

Para Flávio Bolsonaro e Renan Santos a paginação vem de extração página a página do PDF
e é auditável de forma independente. Para Zema, Caiado e Lula a paginação é reconstruída
a partir de marcadores no texto, sob a convenção de que o marcador precede o conteúdo da
página que rotula.

Essa convenção nunca foi conferida contra o PDF original. Como o mesmo índice atribui e
confere as páginas, a concordância interna de 98% a 100% **não constitui prova da
convenção** — é consistência, não validação. Se a convenção estiver invertida, o
deslocamento seria de uma página, uniforme, e atingiria os três documentos por igual,
sem produzir assimetria entre candidaturas.

Conferência pendente: abrir qualquer um dos três PDFs em uma página conhecida e comparar.

---

# Adendo — Fase 6 concluída

## 8. Convenção de paginação: validada de forma independente

A limitação declarada na seção 7 está **resolvida**. Os documentos de Zema, Caiado e Lula
trazem sumário com números de página impressos pelas próprias campanhas — fonte que este
estudo não produziu e não controla. Comparando o número do sumário com a página calculada
pelo script para cada seção localizável no corpo do texto:

| Documento | Entradas conferidas | Concordância |
|---|---|---|
| Zema | 19 | **19/19** |
| Caiado | 25 | **25/25** |
| Lula | 12 | **12/12** |
| **Total** | **56** | **56/56** |

A convenção adotada (o marcador precede o conteúdo da página que rotula) está correta.
**A circularidade apontada na seção 7 está eliminada.**

## 9. Falso positivo da própria revisão

Na primeira passagem eu apontei que o relatório dizia "nove trazem custo declarado" enquanto
minha contagem dava oito. **Meu número estava errado.** A ficha `e-san-1` começa por
"Não aplicável como custo. O documento apresenta o valor como economia esperada…" e foi
descartada indevidamente pelo meu teste de prefixo. São nove, e são cinco numa única
candidatura, exatamente como o relatório já dizia. Registrado porque uma revisão que só
publica os erros que encontra nos outros não é auditoria.

## 10. Sobreposições declaradas (bloco B)

Cinco registros receberam aviso visível no próprio cartão, nomeando a ficha correspondente:

| Fichas | Situação |
|---|---|
| `fed-lul-3` ↔ `jus-lul-1` | Mesmo trecho literal em M14 e M12. Passagem indivisível, matéria dos dois macrotemas. Registro duplo declarado. |
| `dir-bol-2` ↔ `dig-bol-2` | Trechos distintos sobre o mesmo instrumento, em M21 e M18. Sobreposição de assunto, não de citação (regra U2). |
| `i-san-10` | Página corrigida de p. 24 para **p. 6** (resumo executivo). Sobrepõe parcialmente `i-san-8` e `i-san-9`, que registram o conteúdo específico da p. 24. |

Nenhuma ficha foi apagada. A explicação geral das três situações consta do relatório.

## 11. Nível de atribuição do indicador (bloco C)

Cada ficha passou a declarar o nível do seu indicador: **do tema**, **da proposta**,
**implícito** ou **não identificado**.

| Candidatura | Do tema | Da proposta | Implícito | Não identificado |
|---|---|---|---|---|
| Flávio Bolsonaro | 0 | 1 | 9 | 147 |
| Caiado | **241** | 6 | 0 | 26 |
| Lula | 0 | 1 | 5 | 192 |
| Renan Santos | 0 | 0 | 1 | 103 |
| Zema | 0 | 2 | 8 | 214 |

O plano de Caiado é o único a encerrar cada Tema com painel de indicadores nomeados —
característica real e verificável do documento. Mas esses indicadores estão pactuados no
nível do Tema: das 273 fichas, **241 herdam o painel** e apenas **6** trazem indicador
próprio da proposta. Na média da dimensão isso resulta em **4,04** contra **1,34 a 1,40**
das outras quatro; contando apenas indicadores atribuíveis à proposta individual, **2,59**.

**Nenhuma nota foi alterada.** A régua permanece idêntica para as cinco candidaturas
(declarado ≈ 4,2 · implícito ≈ 2,7 · não identificado ≈ 1,3). O que mudou é que a
assimetria de formato passou a ser declarada em vez de invisível.

## 12. Repontuação cega: projetada e não executada

O teste decisivo — sortear fichas, apagar a identificação da candidatura, repontuar às
cegas e comparar desvios — **não foi realizado**, por decisão de prazo. O estudo é publicado
sem ele, e o relatório declara isso na seção de controle de viés: enquanto não for feito,
não existe evidência direta de que a pontuação seja indiferente a quem assina o documento,
apenas os testes indiretos, que são mais fracos.

Fica também declarado que a revisão não foi feita por terceiro independente.

## 13. Estado final

| Verificação | Resultado |
|---|---|
| Citações conferidas por script | **956/956** |
| Páginas exatas | 948 |
| Frase repetida, página declarada confere | 6 |
| Regra L4, conferida na junção | 2 |
| **Divergências de página** | **0** |
| Cobertura (25 macrotemas × 5 candidaturas) | 125/125, sem lacuna silenciosa |
| Total de registros | 969 (956 fichas + 4 ausências + 9 recortes) |
| Julgamentos de nota | 10.516 — nenhum conferível por script |

---

# Adendo — Fase 7, fechamento da versão 1.0 (25/08/2026)

## 14. Alterações desta fase

| Item | O que mudou |
|---|---|
| Rótulo de versão | "versão de trabalho — Fase 6 concluída" → **versão 1.0 · 25 de agosto de 2026** |
| Proveniência / TSE | Aviso destacado: para Caiado, Lula e Zema a versão 1.0 **não estabelece** correspondência entre a cópia usada e o registro no TSE. Declarado como pendência, não como feito. |
| Validação da paginação | Números atualizados para os da Fase 6: 25/25 (Caiado), 12/12 (Lula), 19/19 (Zema) — **56/56** contra os sumários impressos pelas campanhas. Substitui "20/20, 12/12 e 12/12". |
| Limitação sobre precedentes | Texto dizia que precedentes internacionais "ainda não foram pesquisados"; a Fase 4 os pesquisou. Corrigido para o escopo real: apenas os casos que os próprios documentos citam. |
| Texto obsoleto | Removida a menção a "604 fichas com página exata" e à revisão "prevista para a passagem de controle de viés", ambas superadas. |
| Bloco novo `#publicacao` | O que está auditável agora, o que a versão não entrega, e como citar e corrigir. |

## 15. Decisão registrada — links do TSE fora da versão 1.0

Optou-se por **publicar o aviso em vez de afirmar uma correspondência não verificada**.
Para Caiado, Lula e Zema, a auditoria possível é entre este estudo e a cópia publicada pelo
veículo de imprensa. Uma divergência entre essa cópia e o registro oficial não seria
detectada por este estudo. Para Flávio Bolsonaro e Renan Santos a ressalva não se aplica —
a fonte é o DivulgaCandContas.

## 16. Auditoria final, feita sobre o HTML publicado

Não sobre o arquivo de estado: sobre as fichas embutidas no HTML entregue, reconferidas
contra os documentos originais.

| Verificação | Resultado |
|---|---|
| Citações no HTML conferidas contra os PDFs | **956/956** |
| Páginas exatas | 948 |
| Frase repetida, página declarada confere | 6 |
| Regra L4, conferida na junção | 2 |
| **Divergências** | **0** |
