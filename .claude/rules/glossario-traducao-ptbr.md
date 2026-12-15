---
paths:
  - "src/content/docs/pt-br/**"
---

# Guia de tradução — Documentação do Novo Modelo (EN → PT-BR)

Público: engenheiros e analistas do setor elétrico brasileiro (ONS, CCEE, EPE, agentes), familiarizados com NEWAVE/DECOMP/DESSEM.
Objetivo: texto técnico natural em português do Brasil, com a terminologia do setor (CEPEL, ONS, CCEE, CPAMP) — NÃO tradução literal. Reestruture frases quando necessário para soar natural; preserve rigorosamente o sentido técnico.

## Regras de forma (obrigatórias)

1. NÃO alterar: fórmulas LaTeX (`$...$`, `$$...$$`) — copie exatamente; blocos de código, comandos, chaves JSON/TOML/YAML, nomes de campos/colunas, flags de CLI, nomes de arquivos e caminhos (ex.: `hydros.json`, `training/convergence.parquet`), identificadores em `código`, nomes de tipos/enums, URLs, sintaxe MDX/JSX (`<Tabs>`, `<TabItem label="...">` → traduza apenas o valor de `label`), `import`s (copie como estão), atributos `id` e títulos de obras na bibliografia. Nada dentro de código inline é traduzido, nem mesmo placeholders (ex.: `@name`, `(plant, stage)`). A saída do terminal segue a regra 1a.
1a. Saída do terminal: páginas em português citam o texto exato do binário compilado com `--features pt-br`; páginas em inglês citam o binário padrão (inglês). Identificadores dentro da saída citada ficam como impressos (comandos, flags, caminhos, chaves JSON, IDs de regra, tipos entre colchetes como `[SchemaViolation]`, rótulos de contadores, valores de `termination_reason`). Um trecho que o binário em português imprime em inglês continua em inglês e leva o comentário `{/* pt-br build: printed in English (<motivo>) */}`; um trecho citado do código-fonte e traduzido pelo binário leva `pt-br text: <item do catálogo>` no seu comentário.
2. Traduzir: texto corrido, títulos/cabeçalhos, tabelas (exceto células que são identificadores/código), `title` e `description` do frontmatter (mantenha as demais chaves do frontmatter, e não traduza valores de `slug`, `template` etc.), textos de admonitions (`:::note[Título]` → traduza o título), textos alternativos, comentários dentro de blocos de código (`# ...`, `// ...`) e rótulos de diagramas D2 (apenas os textos exibidos; mantenha sintaxe, setas, `shape`, `style`, classes e chaves de nó — se a chave do nó for o próprio texto exibido, adicione um rótulo: `forward: "simulação forward"` e mantenha todas as referências ao nó coerentes no bloco).
3. Links: traduza apenas o texto do link. O destino aponta para a página em português, que o site serve sem prefixo de idioma: tire o `/en` do destino em inglês (ex.: `(/en/math/cut-management)` → `(/math/cut-management)`), e a âncora é o id do título traduzido, escrito **sem acentos, til ou cedilha**: o site gera os ids assim (`scripts/rehype-ascii-heading-ids.mjs`). Ex.: o título "Recusas da biblioteca histórica" tem a âncora `#recusas-da-biblioteca-historica`. O `npm run check:links` acusa uma âncora que não existe. Links externos e `/schemas/` ficam como no original.
4. Unidades: use vírgula decimal apenas no texto corrido em português quando não for código nem fórmula (ex.: "0,5 hm³"); não altere números dentro de código/fórmulas/tabelas de configuração. Mantenha MW, MWh, hm³, m³/s, R$.
5. Formato: preserve a estrutura Markdown (níveis de cabeçalho, listas, tabelas, negrito/itálico, notas de rodapé). Não adicione nem remova seções. Não adicione notas do tradutor.
6. Voz: presente, impessoal, técnico ("o modelo calcula", "define-se"). Use "você" com parcimônia apenas onde o original instrui o usuário (guias práticos), preferindo imperativo ("execute", "configure").
7. Nome do produto: "Novomodelo" (nome do produto, em texto exibido ao leitor) → **Novo Modelo** (PT e EN: "o Novo Modelo", "do Novo Modelo", "Novo Modelo's"). Minúsculas `novomodelo` (comando, pacotes `novomodelo-cli`/`novomodelo-python`/…, caminhos, URLs, slugs, chaves) permanecem inalteradas, assim como qualquer ocorrência dentro de código, código inline, fórmulas e destinos de link.
8. Caixa dos títulos: cabeçalhos, `title` do frontmatter e rótulos da barra lateral (valores `"pt-BR"` em `astro.config.mjs`) usam maiúscula só na primeira palavra (ex.: "Fases do ciclo de vida"). Mantêm as maiúsculas: siglas e palavras com duas ou mais maiúsculas (PDDE, PL, CVaR, PAR(p), PreFilling), mas numa palavra com hífen cada parte conta sozinha ("pós-estudo", não "Pós-Estudo") e os nomes próprios e termos nomeados listados em `EXEMPT_TERMS` de `scripts/check-ptbr-case.mjs` (ex.: Novo Modelo, Nível 1, Benders, Python). A primeira palavra depois de " — " pode ser maiúscula; a palavra depois de ":" não. O texto de um link que cita um cabeçalho segue a caixa do cabeçalho. O `npm run check:ptbr-case` verifica a regra.

## Decisões terminológicas (aprovadas pela cliente)

- SDDP → **PDDE** (Programação Dinâmica Dual Estocástica). Na primeira ocorrência de cada página: "PDDE (SDDP)". Nomes próprios do software/código mantêm SDDP (ex.: `SDDP.jl`).
- Forward pass → **simulação forward**; Backward pass → **simulação backward** (forward/backward sem itálico).
- Trial point / visited state → **estados visitados** (singular: "estado visitado").
- Termos sem equivalente consagrado: **termo em português + inglês entre parênteses na primeira ocorrência de cada página**, depois só o português:
  - policy graph → grafo da política (policy graph)
  - training → treinamento (training) [fase de construção da política]
  - in-sample / out-of-sample → dentro da amostra (in-sample) / fora da amostra (out-of-sample)
  - Level-1 cut selection → seleção de cortes Nível 1 (Level-1)
  - optimality gap → gap de otimalidade
  - epigraph variable → variável de epígrafo (epigraph variable)
  - bound stalling → estagnação do limite (bound stalling)
  - census simulation → simulação censitária (census simulation)

## Glossário de referência

| EN | PT-BR |
|---|---|
| stochastic dual dynamic programming | programação dinâmica dual estocástica |
| hydrothermal dispatch | despacho hidrotérmico |
| power system(s) | sistema(s) elétrico(s) de potência |
| cut / Benders cut | corte / corte de Benders |
| pool (de cortes/linhas) | conjunto |
| cut pool | conjunto de cortes |
| terminal pool | conjunto final |
| terminal condition | condição final |
| cut selection / cut removal | seleção de cortes / eliminação de cortes |
| binding (corte/restrição na solução do PL) | ativo na solução; distinto de "ativo no PL" (o indicador de atividade do conjunto, `is_active`: corte não desativado) e de "detentor" (posse no Nível 1) |
| reconciliation / reconcile | reconciliação / reconciliar |
| append-only | somente de acréscimo ("(append-only)" na primeira ocorrência da página) |
| owner (of a stored state, Level 1) | detentor / detentora |
| ownership record | registro de detentores |
| dominated cut | corte dominado |
| cut intercept / cut coefficient (slope) | termo independente (intercepto) do corte / coeficiente do corte |
| single-cut / multi-cut | corte único (single-cut) / multicorte (multi-cut) |
| cost-to-go function / future cost function (FCF) | função de custo futuro (FCF) |
| immediate cost | custo imediato |
| lower bound / upper bound | limite inferior (ZINF) / limite superior (ZSUP) — use "limite inferior/superior"; cite ZINF/ZSUP apenas se ajudar |
| convergence / stopping rule | convergência / critério de parada |
| simulation (final) | simulação final |
| opening / opening tree | abertura / árvore de aberturas (árvore de cenários) |
| moment matching / matched (opening tree, openings) | correspondência de momentos (moment matching) / com correspondência de momentos; não "ajuste", que traduz fit |
| sampling scheme | esquema de amostragem |
| sample average approximation (SAA) | aproximação por média amostral (SAA) |
| synthetic series / scenario | séries sintéticas / cenário |
| inflow | afluência / vazão afluente |
| natural inflow / incremental inflow | vazão natural afluente / vazão incremental |
| PAR(p) | modelo PAR(p) (autorregressivo periódico) |
| AR order / AR lag | ordem do modelo AR / defasagem (lag) |
| innovation / noise | ruído (inovação) |
| inflow-lag seed | tendência hidrológica |
| historical record | histórico de vazões / série histórica |
| stage / block | estágio / patamar (de carga) |
| horizon / post-study stage | horizonte de estudo / estágio pós-estudo |
| terminal boundary cuts | cortes de fronteira terminal (cortes de final de horizonte) |
| right boundary | fronteira direita |
| chained study | estudo encadeado |
| warm-start (policy) | partida a quente (warm-start) |
| warm-start basis (LP) | aproveitamento de base (warm-start da base) |
| discount rate / discount factor | taxa de desconto / fator de desconto |
| risk measure / coherent risk measure | medida de risco / medida de risco coerente |
| risk-neutral / risk-averse | neutro ao risco / avesso ao risco |
| CVaR | CVaR |
| water value | valor da água |
| marginal cost (CMO) | custo marginal de operação (CMO) |
| deficit / deficit cost | déficit / custo de déficit |
| penalty / slack variable | penalidade / variável de folga |
| generic constraint | restrição genérica |
| penalty basis | base de penalização |
| hydro plant / thermal plant | usina hidrelétrica (UHE) / usina termelétrica (UTE) |
| hydro unit group | grupo de unidades geradoras |
| hydro production function (FPHA) | função de produção hidrelétrica aproximada (FPHA) |
| productivity | produtibilidade |
| head (net head) | queda (queda líquida) |
| forebay level / tailrace level | nível de montante / nível de jusante (canal de fuga) |
| head loss | perda hidráulica |
| spillage / turbined flow / outflow | vertimento / vazão turbinada / vazão defluente |
| minimum outflow | vazão defluente mínima |
| reservoir / storage | reservatório / armazenamento (volume armazenado) |
| useful volume / dead volume | volume útil / volume morto |
| reference volume | volume de referência |
| flood-control volume | volume de espera |
| filling | fase de enchimento (fase do ciclo de vida da usina; ver "dead-volume filling") |
| dead-volume filling | enchimento de volume morto |
| security curve | curva de segurança |
| stored energy (EARM) | energia armazenada (EARM) |
| equivalent reservoir (REE) | reservatório equivalente de energia (REE) |
| cascade / upstream / downstream | cascata / montante / jusante |
| upstream study / model / policy / run / checkpoint (estudo encadeado, não a cascata) | estudo / modelo / política / execução / checkpoint de origem; um conjunto ou estágio desse estudo: "… do estudo de origem" |
| downstream study (estudo encadeado, não a cascata) | estudo posterior; a política, o modelo ou o horizonte desse estudo: "… do estudo posterior" |
| diversion | desvio |
| pumping station | usina elevatória (estação de bombeamento) |
| evaporation | evaporação |
| travel time / in-transit water | tempo de viagem / água em trânsito |
| run-of-river | fio d'água |
| subsystem / submarket | subsistema / submercado |
| bus / line | barramento / linha (circuito) |
| exchange / interchange | intercâmbio |
| load / demand | carga / demanda |
| load factor | fator de carga |
| energy contract | contrato de energia |
| non-controllable source (NCS) | fonte não despachável (NCS) |
| curtailment | corte de geração (curtailment) |
| must-run | geração compulsória (must-run) |
| minimum generation (thermal) | geração mínima (inflexibilidade) |
| operating cost (thermal) | custo variável unitário (CVU) |
| anticipated dispatch / lead | antecipação de despacho / antecedência |
| commitment | compromisso de despacho |
| shortfall (abaixo de um mínimo da usina, de um piso de armazenamento ou de uma meta; não é déficit de carga) | insuficiência |
| leading state columns | colunas de estado do início da configuração |
| in-transit bucket | parcela de água em trânsito; na primeira ocorrência da página: "parcelas de água em trânsito (in-transit buckets)" |
| commitment ring / commitment ring slot | anel de despacho antecipado / posição do anel de despacho antecipado; na primeira ocorrência da página: "posições do anel de despacho antecipado (commitment ring slots)" |
| commissioning / decommissioning | entrada em operação / desativação |
| state variable / state augmentation | variável de estado / aumento do espaço de estados |
| incoming state | estado de entrada ($x_{t-1}$, o estado que chega ao estágio) |
| initial state | estado inicial ($x_0$, o estado no início do horizonte) |
| node / transition (edge) | nó / transição (aresta) |
| stage subproblem / stage LP | subproblema do estágio / PL do estágio |
| LP | problema de programação linear (PL) |
| dual variable / shadow price | variável dual (multiplicador) / preço-sombra |
| reduced cost | custo reduzido |
| basis | base |
| simplex method | método simplex |
| scaling (LP) | escalonamento (scaling) |
| solver | solver |
| solve (LP solve: uma execução do solver sobre um PL) | resolução (de PL); "solução" fica para solution, o ponto que a resolução devolve |
| relatively complete recourse | recurso relativamente completo |
| outer approximation | aproximação externa |
| trajectory | trajetória |
| policy | política de operação (política) |
| case / case directory | caso / diretório do caso |
| input files / output files | arquivos de entrada / arquivos de saída |
| run / study | execução / estudo |
| configuration (software) | configuração |
| HPC / cluster / rank / thread | HPC / cluster / processo (rank MPI) / thread |
| performance tuning | ajuste de desempenho; fora desse sentido, "ajuste" traduz fit |
| seed (RNG) | semente |
| determinism | determinismo |
| worked example | exemplo resolvido |
| quickstart | guia rápido |
| troubleshooting | solução de problemas |
| glossary / bibliography | glossário / bibliografia |
| overview | visão geral |

Mantenha siglas consagradas: ONS, CCEE, EPE, CEPEL, SIN, ANEEL, CMO, PLD, CVU, UHE, UTE, REE, EARM, ENA, FPHA, CVaR, MPI, HPC.

Página de glossário (`reference/glossary.md`): as tabelas têm colunas "English | Portuguese | Definition". Na versão PT renomeie para "Inglês | Português | Definição", mantenha a coluna em inglês (é útil), atualize a coluna "Português" conforme este guia quando houver conflito (ex.: forward pass → simulação forward; trial point → estados visitados), preencha "-" com o termo deste guia quando houver, e traduza as definições. Os termos do índice alfabético devem continuar em inglês (são as entradas da coluna English).

## Mensagens do terminal

As mensagens do terminal seguem esta seção, não as regras de forma das páginas; o catálogo está em `crates/novomodelo-cli/src/i18n/pt_br.rs`, no repositório novomodelo.

Termos marcados como novos aguardam aprovação da cliente.

### Vocabulário

| Inglês | Português | Observação |
|---|---|---|
| `error:` | `erro:` | rótulo de diagnóstico |
| `warning:` | `aviso:` | rótulo de diagnóstico |
| `WARN` | `AVISO` | novo; rótulo de nível dos avisos registrados no stderr |
| `ERROR` | ` ERRO` | novo; rótulo de nível dos erros registrados no stderr, alinhado à direita na largura de 5 caracteres dos rótulos |
| `->` | `->` mantido | seta das dicas |
| rank | processo | aprovado como `processo`; passa a `processo (rank)` na primeira menção que nomeia um processo: "rank 0" vira "processo (rank) 0", "por processo (rank)", "entre processos (ranks)"; junto de MPI, `processo (rank MPI)`; em contagens e repetições fica `processo`; as linhas por host também (`node-a: processos 0–2  (3 processos)`) |
| thread pool (global) | pool global de threads | novo; "pool" mantido em inglês; sem o qualificador, "pool de threads" nas páginas; não é o conjunto de cortes |
| simulation pool (solver pool) | pool da simulação | novo |
| rayon thread(s) | thread(s) | "rayon" mantido como nome da biblioteca |
| training | treinamento | |
| simulation | simulação | |
| iteration | iteração | abreviada "iter" no inglês; "iter" na linha de progresso |
| forward / backward | forward / backward | mantidos, sem itálico |
| lower bound / upper bound | limite inferior / limite superior | no resumo; a linha "limite inferior (ZINF) / limite superior (ZSUP)" do glossário de referência já permite as siglas |
| `ZINF` / `ZSUP` | `ZINF` / `ZSUP` | na linha de progresso a abreviatura é obrigatória |
| gap | gap | mantido; ver "gap de otimalidade" |
| LP solves | resoluções de PL | |
| cut(s) | corte(s) | |
| opening | abertura | |
| stage | estágio | |
| hydro | usina hidrelétrica / UHE | UHE em contagens, rótulos curtos e mensagens da biblioteca |
| thermal | usina termelétrica / UTE | UTE em contagens e rótulos curtos |
| policy | política | |
| checkpoint | checkpoint | mantido |
| warm-start | partida a quente (warm-start) | |
| resume | retomada | |
| infeasible | inviável | novo |
| template | modelo de caso | novo; templates do `init` |
| LP template (set) | (conjunto de) modelos de PL | novo; "conjunto de modelos de PL dos estágios", distinto de "modelo de caso" |
| output directory | diretório de saída | |
| setup | preparação | novo |
| broadcast | difusão (broadcast) | novo |
| graceful stop | parada controlada | novo |
| validation | validação | |
| schema | esquema | |
| elapsed / ETA | decorrido / ETA | novo |
| execution | execução | mesma palavra de "run" no glossário de referência |
| layout | distribuição | novo; disposição de processos e threads |
| production | produção | novo; modelo de produção das usinas |
| stochastic fit | ajuste estocástico | novo; "ajuste" traduz fit |
| load (time) | carga de dados | novo; tempo de leitura do caso |
| provenance | proveniência | novo |
| estimation path | caminho de estimação | novo |
| seasonal stats | estatísticas sazonais | novo |
| correlation | correlação | novo |
| opening tree | árvore de aberturas | |
| boundary policy | política de fronteira | novo; "contorno" fica para "condições de contorno" |
| cuts loaded | cortes carregados | novo |
| reconciliation | reconciliação | |
| linearized | linearizada | novo |
| planes | planos | novo; planos da FPHA |
| first-try / retried / failed | na primeira tentativa / repetidas / falhas | novo |
| time split | divisão do tempo | novo |
| scenario | cenário | |
| barrier | barreira | novo; barreira de sincronização MPI |
| allreduce / gather | `allreduce` / `gather` | operações MPI; ficam como identificadores, sem tradução |
| sync | sincronização | novo |
| wait | espera | novo |
| mean / avg | média | novo |
| converged | convergiu | novo |
| lockstep | em sincronia | novo; "falha em todos os processos em sincronia" |
| backend | backend | mantido; nome do backend de comunicação, como identificador |
| priced (at) | precificada (em) | novo; data de precificação da política de fronteira |
| copied / mapped by date / dropped | copiados / mapeados por data / descartados | novo; contagens de estados da reconciliação da política de fronteira ("mapped by date" substitui "fanned out" → "replicados"); "Descartados:" também rotula a linha dos estados de origem descartados. Fora desse contexto, "mapped" e "dropped" seguem o sentido local (por exemplo "associado", "removido", "ignorado") |
| boundary reconciliation | reconciliação da política de fronteira | novo; forma longa, só nas linhas do `validate`, que não têm título acima; a forma curta fica na ajuda e na falha de gravação (por contexto) |
| peer (rank) | outro processo (rank) | novo; substitui a forma aprovada sem o `(rank)` e sem `outro` |
| fingerprint | impressão digital (fingerprint) | novo |
| selection | seleção | novo; seleção de cortes |
| active / generated | ativos / gerados; ativas / geradas | novo; concorda com o substantivo: "cortes ativos", "linhas da política: 480 ativas / 1200 geradas" |
| completed / failed | concluídos / com falha | novo |
| scaling (report) | escalonamento | novo |
| artifacts | artefatos | novo |
| LP avg (progress bar) | PL (média): | novo; "PL" é masculino, então a média vai entre parênteses |
| starting... | iniciando... | novo |
| max | máx / máxima | novo; "máx" em rótulos curtos, "ordem máxima" na proveniência |
| I/O error | erro de E/S | novo |
| wire format | formato de serialização | novo; formato serializado das mensagens entre processos MPI |
| report it at <URL> | relate o problema em <URL> | novo |
| write (checkpoint, outputs) | gravação / gravar | novo |
| panicked | ocorreu um panic / sofreu um panic | novo; "panic" mantido como evento do Rust, pesquisável e relatável |
| signal handler | manipulador de sinais | novo |
| re-raise (a signal) | reenviar | novo |
| root rank / non-root rank | processo (rank) raiz / processo (rank) não raiz | novo; substitui a forma aprovada sem o `(rank)` |
| internal invariant violated | invariante interna violada | novo |
| packing (allreduce) | empacotamento | novo |
| drain thread | thread de gravação da simulação | novo; a thread grava os resultados de cada cenário |
| Power systems in Rust | Sistemas elétricos de potência em Rust | novo; slogan do banner |
| arch / build (`version`) | arquitetura / compilação | novo; rótulos de `version` |
| Valid case | Caso válido | novo; resumo de `validate` |
| filled from storage / defaulted to 0.0 | preenchidos a partir do armazenamento / definidos como 0.0 por padrão | novo |

#### Ajuda e erros da linha de comando

| Inglês | Português | Observação |
|---|---|---|
| (warm-start, resume or simulation-only) load | carregamento | novo; carregamento de uma política ou de um caso; "carga de dados" fica para o tempo de leitura do caso |
| --threads: above the maximum | `{value} é maior que o máximo, {max}` | novo |
| --threads: below the minimum | `{value} é menor que o mínimo, {min}` | novo |
| --threads: empty value | `o valor está vazio` | novo |
| --threads: not an integer | `não é um número inteiro` | novo |
| --threads: number too large | `número grande demais` | novo |
| --threads: number too small | `número pequeno demais` | novo |
| a similar argument exists / some similar arguments exist | existe um argumento semelhante / existem alguns argumentos semelhantes | novo |
| a similar subcommand exists / some similar subcommands exist | existe um subcomando semelhante / existem alguns subcomandos semelhantes | novo |
| a similar value exists / some similar values exist | existe um valor semelhante / existem alguns valores semelhantes | novo |
| a value is required but none was supplied | é necessário um valor para X, mas nenhum foi informado | novo |
| ANSI color escapes | sequências de escape de cor ANSI | novo |
| argument | argumento | novo |
| Arguments (heading) | Argumentos | novo; título da seção |
| auto-detect | detecção automática | novo |
| available templates | modelos de caso disponíveis | novo |
| banner | banner | novo; mantido; ver "Power systems in Rust" |
| boundary reconciliation (help text, write failure) | reconciliação da fronteira | novo; forma curta, usada no `--help` do `validate` e na falha de gravação, onde uma opção ou mensagem de fronteira dá o contexto; o prefixo das linhas do `validate` segue "reconciliação da política de fronteira" acima |
| built with the `mpi` feature | compilado com a feature `mpi` | novo |
| color output | saída colorida | novo |
| Commands (heading) | Comandos | novo; título da seção |
| communication backend | backend de comunicação | novo |
| default (label) | [padrão: X] | novo; forma entre colchetes, usada nas listas de valores; entre parênteses, "(padrão: X)" |
| defaults to X | O padrão é X | novo; em frase; entre parênteses, "(padrão: X)" |
| e.g. | por exemplo | novo |
| embedded (template) | embutido | novo |
| errors still go to stderr | os erros continuam indo para o stderr | novo |
| export (JSON Schema files) | Exporta os arquivos JSON Schema | novo; "JSON Schema" mantido |
| For more information, try '--help'. | Para mais informações, tente '--help'. | novo |
| generated, not hand-edited | gerados, não editados à mão | novo |
| given (subcommand(s)) | informado(s) | novo |
| help | ajuda | novo |
| human-readable (report) | legível por humanos | novo |
| input types | tipos de entrada | novo |
| invalid UTF-8 was detected in one or more arguments | `foi detectado UTF-8 inválido em um ou mais argumentos` | novo |
| invalid value | valor '..' inválido para '..' | novo; adjetivo depois do substantivo |
| launched under (a launcher) | iniciado por | novo |
| list ... and exit | Lista ... e encerra | novo |
| local backend / MPI backend | backend local / backend MPI | novo |
| manage (files) | gerenciar | novo; na ajuda, terceira pessoa: "Gerencia" |
| MPI launcher | lançador MPI | novo; `mpiexec`, `mpirun` e `srun` ficam como estão |
| Options (heading) | Opções | novo; título da seção |
| outcome | resultado | novo |
| overwrite | sobrescrever | novo; na ajuda, terceira pessoa: "Sobrescreve" |
| parallel scenario processing | processamento paralelo de cenários | novo |
| possible values | valores possíveis | novo; `[valores possíveis: a, b, c]`; título do bloco "Valores possíveis:" |
| Power system optimization | Otimização de sistemas elétricos de potência | novo; descrição curta do `--help`; ver "Power systems in Rust" |
| print (output) | imprimir | novo; na ajuda, terceira pessoa: "Imprime" |
| Print help | Imprime a ajuda | novo |
| Print this message | Imprime esta mensagem | novo |
| progress bars | barras de progresso | novo |
| scaffold (a case directory or template) | gerar a estrutura | novo; estrutura de um diretório do caso ou de um modelo de caso; "modelo de caso" já traduz template |
| schema files | arquivos de esquema | novo |
| see a summary with `-h` | veja um resumo com '-h' | novo; aspas simples, como no catálogo |
| see more with `--help` | veja mais com '--help' | novo; aspas simples, como no catálogo |
| single-process | processo único | novo |
| stream (stdout/stderr, non-TTY) | saída / canal | novo |
| subcommand(s) | subcomando(s) | novo |
| subcommands (possible values) | `[subcomandos: {list}]` | novo; forma entre colchetes |
| suppress | suprimir | novo; na ajuda, terceira pessoa: "Suprime" |
| target directory | diretório de destino | novo |
| the argument X cannot be used multiple times | o argumento X não pode ser usado mais de uma vez | novo |
| the argument X cannot be used with Y | o argumento X não pode ser usado com Y | novo |
| the argument X cannot be used with: | `o argumento {arg} não pode ser usado com:` | novo; seguido da lista de argumentos |
| the following required arguments were not provided: | os seguintes argumentos obrigatórios não foram informados: | novo |
| tip | dica: | novo; rótulo; o imperativo nas dicas segue a convenção (vi) |
| tip: remove the double dash | `o subcomando {subcommand} existe; para usá-lo, remova o {dashes} antes dele` | novo; dica |
| tip: subcommand-only argument | `use {usage}` | novo; dica; a dica irmã "remove the double dash" mantém a forma longa, porque explica o porquê |
| to pass X as a value, use Y | para passar X como valor, use Y | novo |
| unexpected argument X found | argumento X inesperado | novo |
| unexpected value X for Y; no more were expected | `valor {value} inesperado para {arg}; nenhum outro era esperado` | novo |
| unrecognized subcommand X | subcomando X não reconhecido | novo |
| Usage (heading) | Uso | novo; título da seção; o modelo acrescenta ":" |
| without prompting | sem pedir confirmação | novo |
| worker threads | threads de trabalho | novo |
| X requires a subcommand but one was not provided | `{name} requer um subcomando, mas nenhum foi informado` | novo |

#### Diagnósticos e mensagens da biblioteca

| Inglês | Português | Observação |
|---|---|---|
| 1-based / 0-based | contado a partir de 1 / contado a partir de 0 | novo; convenção de numeração de um índice impresso |
| absolute bounds / absolute volume | limites absolutos / volume absoluto | novo |
| activation condition | condição de ativação | novo; condição que ativa a restrição |
| advisory range | faixa recomendada | novo |
| affected hydro(s) | UHE afetada(s) | novo |
| affinely independent; collinear; coplanar | afinamente independentes; colinear; coplanar | novo; condição geométrica dos pontos do ajuste |
| ancestor (directory) | ancestral | novo; diretório ancestral |
| anchor (a lead to a calendar) | ancorar | novo |
| and N more | e mais N | novo; último item da lista de UHEs |
| angle tolerance / distance tolerance | tolerance_deg do método "angle" / tolerance_pct do método "distance" | novo; nomes de campo e de método ficam como impressos; "tolerância de ângulo" e "tolerância de distância" não são impressos |
| annual component | componente anual | novo; parte anual do modelo sazonal |
| anticipated thermal | usina termelétrica com despacho antecipado | novo; ver "anticipated dispatch" do glossário de referência; como qualificador: "com despacho antecipado" ("toda usina termelétrica com despacho antecipado") |
| appears in both | aparece em ambos | novo; mesmo item em duas fontes |
| AR coefficients | coeficientes AR | novo; coeficientes do modelo autorregressivo |
| area-volume curve | curva área-volume | novo; curva que relaciona área e volume |
| argument list / positional argument / named argument | lista de argumentos / argumento posicional / argumento nomeado | novo; "argumento" já consta no glossário; os compostos são novos |
| array (JSON) | array | novo; termo de JSON, mantido na prosa técnica: "no array `hydros`" |
| as drawn | como sorteadas | novo |
| at position | na posição | novo; posição do erro na expressão |
| at the boundary (side of a checkpoint comparison) | na fronteira | novo; par de "no checkpoint" |
| at the end of the expression | no fim da expressão | novo; erro de expressão que termina cedo |
| base config | configuração base | novo |
| basic entries | entradas básicas | novo |
| binding counters / binding activity | contadores de atividade na solução / atividade na solução | novo; "atividade na solução" é o sentido de "binding" do glossário de referência; "contadores" não é traduzido nos rótulos (regra iv) |
| block hours | horas do patamar | novo |
| boundary conditions | condições de contorno | novo; "contorno" fica para "condições de contorno"; ver "boundary policy" |
| boundary date | data de fronteira | novo; data em que a política de fronteira é precificada e carregada; ver "boundary policy" |
| boundary injection | injeção da fronteira | novo; injeção dos valores de fronteira |
| branch (of if()) | ramo | novo; cada alternativa de if() |
| branching; declare structurally | ramificação; declare a ramificação estruturalmente | novo; verbo e instrução: declarar a ramificação na estrutura |
| buffer | buffer | novo; mantido como estrangeirismo |
| calendar date / calendar day / calendar month | data do calendário / dia do calendário / mês do calendário | novo |
| child node | nó filho | novo |
| chronological blocks mode | modo de patamares cronológicos | novo |
| clamped | limitada | novo |
| class (sampling class) | classe | novo; classe de amostragem |
| closing parenthesis | parêntese de fechamento | novo; ")" que fecha um grupo da expressão |
| coarse decision stage (lead-time fan-out) | estágio de decisão grosseiro; fan-out | novo; "fan-out" fica em inglês, como na frase sobre a saída por estágio de entrega |
| coefficient | coeficiente | novo |
| coefficient operations | operações de coeficiente | novo; operações da expansão de uma expressão |
| collective operation (MPI) | operação coletiva | novo |
| collides with | coincide com | novo |
| column | coluna | novo |
| commissioning window | janela de entrada em operação | novo; ver "commissioning" do glossário de referência |
| commitment window | janela de compromisso | novo; ver "commitment" do glossário de referência |
| communicator (MPI) | comunicador | novo |
| compose / composing | compor / ao compor | novo; montar a restrição a partir dos dados |
| computed FPHA fit | ajuste da FPHA com source: "computed" | novo; "ajuste" já consta para fit; a origem do ajuste fica como impressa |
| conditional mean | média condicional | novo |
| conditioning window / pre-study period / ongoing period | janela de condicionamento / período pré-estudo / período em andamento | novo |
| configuration validation error | erro de validação da configuração | novo; rótulo de erro do diagnóstico de validação da configuração |
| constraint violation | violação de restrição | novo; prefixo do erro de restrição de carga |
| contains / lies inside | contém / fica dentro de | novo; relação entre diretórios (`ClearedDirRelation`); para "names", ver "names (refers to)" |
| contiguous | contíguo(a)(s) | novo |
| convex hull | envoltória convexa | novo |
| correction factor; correction factor range | fator de correção; faixa do fator de correção | novo; fator de correção da evaporação e do modelo de produção |
| correlation entity (locator) | entidade de correlação | novo; impresso como "entidade de correlação (inflow, 3)"; a classe fica em inglês |
| correlation group | grupo de correlação | novo; impresso como "grupo de correlação sul"; o nome do grupo fica como o usuário escreveu |
| correlation matrix / square / symmetric | matriz de correlação / quadrada / simétrica | novo |
| correlation schedule / profile | cronograma de correlação / perfil | novo |
| cost scale | escala de custo | novo; escala dos custos |
| cumulative capacity at the minimum rate | capacidade acumulada à taxa mínima | novo |
| cut row | linha de corte | novo; "linhas de corte registradas" |
| cut-receipt stride | passo de recebimento de cortes | novo |
| CVaR object | objeto CVaR | novo |
| dangling downstream reference | a cascata referencia uma UHE a jusante inexistente | novo; frase completa da mensagem |
| data term | termo de dados | novo |
| decision reach | alcance de decisão | novo |
| declared study stage | estágio declarado do estudo | novo; o estágio é que é declarado; ver "study stage" |
| deficit segment | segmento de déficit | novo; segmento da curva de déficit (`DeficitCurveDefect`) |
| degenerate points | pontos degenerados | novo; pontos degenerados do ajuste |
| delivery interval | intervalo de entrega | novo; a partir de "estágio de entrega" |
| delivery stage | estágio de entrega | novo |
| deprecated | obsoleto | novo |
| derive automatically | derivar automaticamente | novo |
| destination inflow scheme | esquema de afluência do destino | novo; o valor do esquema fica como impresso |
| deterministic trunk plus terminal fan | tronco determinístico + leque terminal | novo; forma de grafo aceita no treinamento enumerado |
| diagonal entry | elemento da diagonal | novo |
| did you mean | você quis dizer | novo |
| dimension mismatch / count mismatch | incompatibilidade de dimensão / incompatibilidade no número de | novo; "no número de" segue a escolha de "número de slots" |
| dimension-only (boundary load) | carregamento verificado apenas pelas dimensões | novo; carregamento de condições de contorno sem manifesto de entidades |
| discretization points | pontos de discretização | novo |
| division by zero | divisão por zero | novo |
| dormant slot | slot … estava inativo | novo; "o slot (…) estava inativo na política de origem" |
| double-relational range | intervalo com dois operadores relacionais | novo; ver "relational operator / comparison operator" |
| doubling chain | cadeia de duplicação | novo; cadeia que dobra o tamanho a cada referência |
| downstream reference level | nível de referência de jusante | novo |
| draws (entities) / pins (a column) / is exempt | sorteia / fixa uma coluna / é isenta | novo; verbos do comportamento da seleção: sorteia entidades, fixa uma coluna, está isenta |
| duplicate (id, name, row, key) | duplicado(a) | novo; adjetivo depois do substantivo: "id 3 duplicado no array hydros" |
| eigenvalue | autovalor | novo |
| element (of a buffer) | elemento | novo |
| endpoint (of a bound) | extremo | novo |
| endpoint buses | barramentos de extremidade | novo; barramentos nas pontas de uma linha; distinto de "extremo" (limite) |
| endpoint shift | deslocamento do extremo | novo; "extremo" é o limite, ver "endpoint (of a bound)" |
| ends on / starts on | termina em / começa em | novo |
| energy conversion | conversão de energia | novo; conversão de vazão e volume em energia pelas produtibilidades de cada UHE e estágio |
| entity count | número de entidades | novo; entidades contadas na leitura dos cenários |
| entry (of an array or window list) | item | novo; "item [2]" |
| enumerated / sampled selection | seleção enumerada / amostrada | novo |
| enumerated forward traversal | travessia forward enumerada | novo; "forward" fica sem tradução, como no glossário |
| enumerated scenario count | contagem de cenários enumerados | novo; cenários derivados da seleção enumerada |
| equivalent head (mean) | queda equivalente média | novo; queda equivalente média |
| evicted (cut row) | removida | novo; linha de corte removida do conjunto; não "eliminada" |
| exactly 12 elements (one per calendar month) | exatamente 12 elementos (um por mês do calendário) | novo |
| exceeds | excede | novo; verbo de limite superior |
| external classes occupying a slot | classes externas que ocupam slot | novo |
| external library | biblioteca externa | novo |
| fallback | comportamento alternativo | novo |
| field | campo | novo |
| filling schedule | cronograma de enchimento | novo; ver "filling" do glossário de referência |
| finite / non-finite | finito / não finito | novo; valores numéricos e restrições |
| fishing equality | igualdade de entrega (fishing) | novo; "fishing" fica em inglês entre parênteses, como termo técnico; mesmo substantivo de "igualdade de entrega do PL" |
| fitting grid | grade de ajuste | novo |
| fitting window | janela de ajuste | novo; janela do ajuste da FPHA |
| forebay table | tabela de nível de montante | novo; ver "forebay level" (nível de montante) |
| forward commitment | compromisso antecipado | novo; distinto de "commitment" (compromisso de despacho) |
| forward-family slot | slot de origem da família forward | novo; segue "janela da família forward"; impresso como "o slot de origem da família forward da política de fronteira" |
| forward-pass count | número de simulações forward | novo; "forward" fica sem tradução, como no glossário |
| FPHA hyperplanes | hiperplanos da FPHA | novo |
| fused terminal slice | fatia terminal fundida | novo |
| global all-stage rows | linhas globais para todos os estágios | novo; linhas válidas para todos os estágios |
| graph manifest; manifest length; entity manifest | manifesto do grafo; tamanho do manifesto; manifesto de entidades | novo; o glossário só lista "manifesto" |
| has type … but … is required | tem tipo … mas … é exigido | novo; o nome do tipo fica como impresso |
| historical scheme | esquema historical | novo; o nome do esquema de amostragem fica como impresso; "esquema" é o esquema de amostragem, não o esquema JSON |
| historical window | janela histórica | novo |
| Hydro / Thermal / Bus / Line / Pumping / Contract / NonControllableSource / GenericConstraint / Stage seguidos de id | UHE / UTE / barramento / linha / usina elevatória / contrato de energia / fonte não despachável / restrição genérica / estágio seguidos de id | novo; nome de tipo do modelo seguido de id é prosa; minúsculas no início do achado, exceto UHE e UTE; artigo e contração no meio da frase ("da UHE 3"); `HydroUnitGroup` vira "UHE {h}, grupo de unidades geradoras {g}" |
| hydro geometry rows | linhas de geometria do reservatório | novo |
| hydro-season pair | par UHE-período sazonal | novo |
| hyperplane source | origem dos hiperplanos | novo; de onde vêm os hiperplanos |
| i32 count | contagem i32 | novo; o tipo i32 fica como está |
| I/O error reading / accessing a file | erro de E/S ao ler / ao acessar | novo; ver "I/O error" acima; o catálogo usa "erro de E/S ao ler o arquivo" |
| identifier | identificador | novo; nome de variável ou de função na expressão |
| implied residual variance | variância residual implícita | novo; variância do resíduo derivada das estatísticas |
| in-sample selection | seleção dentro da amostra (in-sample) | novo; regra da prosa: termo em português e o inglês entre parênteses |
| inflow / load / ncs (entity classes) | `inflow` / `load` / `ncs` | novo; mantido em inglês; nomes das classes de entidade |
| inflow lags | defasagens de afluência | novo; substitui "defasagens de vazão afluente"; ver "lag slot" |
| inflow non-negativity method | método de não negatividade da afluência | novo |
| inflow process | processo de afluência | novo; processo de afluência |
| inflow-lag coefficient | coeficiente de defasagem de afluência | novo; coeficiente da defasagem de afluência |
| insufficient data | dados insuficientes | novo; impresso com "janela histórica" e "períodos sazonais" |
| interior boundary | fronteira interior | novo; ver "right boundary" (fronteira direita) do glossário de referência |
| interior branching; non-leaf node | ramificação interior; nó não folha | novo |
| interrupted run | execução interrompida | novo; execução que parou antes do fim |
| invalid data (JSON error category) | dado inválido | novo; impresso como "dado inválido na linha 30, coluna 23" |
| invalid date | data inválida | novo |
| inverted interval | intervalo invertido | novo |
| is no longer read | não é mais lida | novo |
| is not yet implemented | ainda não está implementada | novo; funcionalidade reservada, ainda sem implementação |
| keyless family | família sem chave | novo; família da tabela do canal de fuga sem nível de referência de jusante (`downstream_reference_level_m`) |
| kind (of a scalar parameter) | tipo | novo; o literal do tipo fica entre aspas, como impresso |
| lag slot | slot de defasagem | novo; "tendência hidrológica" traduz "inflow-lag seed"; "slot" mantido, como nas páginas |
| lag-state depth; lag depth | profundidade do estado de defasagem; profundidade de defasagem | novo; "slot de defasagem" já consta |
| last N iterations | últimas N iterações | novo; N últimas iterações |
| lazy solve | resolução preguiçosa (lazy) | novo; "lazy" fica entre parênteses na primeira ocorrência |
| leading or trailing whitespace | espaços em branco no início ou no fim | novo |
| least squares | mínimos quadrados | novo |
| list of hydros | lista de UHEs | novo |
| listed more than once | listada mais de uma vez | novo; "UHE {id} listada mais de uma vez em …" |
| lists itself | lista a si mesma | novo |
| LP delivery equality | igualdade de entrega do PL | novo |
| LP variable | variável do PL | novo; variável do problema de programação linear |
| manifest error | erro de manifesto | novo |
| matures / matured (column) | chega à maturação / coluna de geração maturada | novo; "maturada" é novo |
| modeled / fitted | modelado / ajustada | novo; origem do modelo: modelado ou ajustado |
| monotonically increasing | monotonicamente crescente | novo; ordem exigida das penalidades |
| must be >= 0.0, got {v} | deve ser >= 0.0; recebido {v} | novo; moldura fixa de todo modelo "got" |
| must exceed | deve ser maior que | novo |
| mutually exclusive | mutuamente exclusivos | novo |
| named expression | expressão nomeada | novo; expressão de restrição referenciada por nome |
| names (refers to) | indica | novo; verbo; substitui "nomeia"; não é o substantivo "nome" |
| namespace | espaço de nomes | novo; escopo dos nomes de expressões |
| nests deeper than | mais de … níveis de aninhamento | novo; limite de profundidade de aninhamento |
| noise group | grupo de ruído | novo |
| non-negative | não negativo | novo |
| non-null column | coluna que não aceita nulos | novo |
| non-positive | não positivo(a) | novo; segue "não positivo" do catálogo |
| non-stationary process | processo não estacionário | novo; processo estocástico sem estacionariedade |
| normal residual | resíduo normal | novo |
| not linear | não é linear | novo; expressão que não é linear nas variáveis |
| null value / must not be null | valor nulo / não pode ser nulo | novo |
| numeric literal / number literal | literal numérico | novo; número escrito direto na expressão |
| numerical floor | piso numérico | novo |
| opening index | índice de abertura | novo; posição de uma abertura de cenário |
| operand | operando | novo; termo sobre o qual o operador age |
| Operating / Filling (lifecycle phases) | em operação / em enchimento | novo |
| operating / filling (pumping phase) | em operação / em enchimento | novo; fase de uma usina hidrelétrica de origem ou de destino de uma usina elevatória; ver "Operating / Filling (lifecycle phases)" |
| orphaned | órfão(s) | novo; registro de cenário sem entidade correspondente |
| out of range | fora do intervalo | novo; valor fora do intervalo aceito |
| outflow window | janela de defluência | novo |
| outgoing transition probabilities | probabilidades de transição de saída | novo |
| overlapping windows | janelas sobrepostas | novo |
| override (floor, warning) | sobrescrita | novo; por contexto: valor sobrescrito sem efeito, em avisos de piso de usina; ver "override" a seguir |
| override (row of a bound file) | substituição | novo; por contexto: valor de substituição de uma linha de `hydro_bounds` ou de curva de déficit; ver "override" acima |
| override key / path segment | chave de sobrescrita / segmento de caminho | novo; ver "override (floor, warning)" |
| padded (calendar) | estendido | novo; a mesma mensagem já diz "estendido com cópias do último estágio" |
| pair form | forma de par | novo; forma (source_bus=, target_bus=) que indica uma linha |
| PAR order | ordem do modelo PAR | novo; o glossário tem "ordem do modelo AR" |
| PAR stationarity check | verificação de estacionariedade do PAR | novo |
| parallel (stage) | paralelo | novo; "o estágio N é paralelo" |
| parse error | erro de análise sintática | novo |
| partial estimation | estimação parcial | novo; estimação de parte das estatísticas |
| path-product sum, root to leaf | soma dos produtos dos caminhos da raiz à folha | novo; probabilidades dos caminhos da árvore |
| payload | carga útil | novo; dados de uma mensagem MPI do treinamento ("a carga útil do processo (rank) 0"); o adjetivo a distingue de "carga" (carga elétrica) e de "carga de dados" |
| penalty ordering | ordenação de penalidades | novo |
| penalty value | valor da penalidade | novo |
| per-prefix state reconstruction | reconstrução do estado por prefixo | novo; estado reconstruído para cada prefixo |
| per-rank state exchange | intercâmbio de estados por processo | novo; sem "(rank)": a mensagem já o marca na abertura ("dois ou mais processos (ranks)"), então esta é repetição, não primeira menção |
| per-scenario bases | bases por cenário | novo; bases guardadas por cenário |
| per-slot reconciliation | reconciliado por slot | novo; reconciliação feita slot a slot |
| percentile | percentil | novo |
| periodic autocorrelation / singular closure | autocorrelação periódica / fechamento singular | novo |
| plant capacity | capacidade da usina | novo |
| positive finite number | número finito positivo | novo; número finito e maior que zero |
| post-study calendar | calendário pós-estudo | novo |
| predicate-eligible | que atende ao predicado | novo |
| prefix coherence | coerência de prefixo | novo |
| price (entities) | precificar | novo; "precificam entidades que este estudo não modela" |
| primal feasibility tolerance | tolerância de viabilidade primal | novo; "viabilidade" segue "inviável" |
| production cloud | nuvem de produção | novo; pontos de produção do ajuste |
| protected prefix | prefixo protegido | novo; o glossário tem "coerência de prefixo" |
| raw column count | contagem bruta de colunas | novo |
| raw scenarios | cenários brutos | novo |
| re-run ...; convert it again | execute novamente ...; converta-a novamente | novo; trecho de remédio da mensagem |
| realizations axis | eixo de realizações | novo |
| recombination join; single predecessor per node | junção de recombinação; um único predecessor por nó | novo; forma de grafo recusada pela seleção enumerada |
| reference cycle | ciclo de referências | novo; expressões nomeadas que se referenciam em círculo |
| references a different past than the current study | referencia um passado diferente daquele do estudo atual | novo; verbo "referencia" |
| refusing to write a checkpoint | gravação do checkpoint recusada | novo; `manifest.bin`, `metadata.json`, `cuts/`, `basis/` e `states/` ficam como estão |
| relational operator / comparison operator | operador relacional / operador de comparação | novo; comparadores de uma expressão de restrição |
| Remediation: | Correção: | novo; rótulo da lista numerada de correções |
| removes whole | remove por inteiro | novo |
| replicated backward; zeroed incoming state | backward replicado; estado de entrada zerado | novo; "backward" fica sem tradução, como no glossário |
| reported | informados | novo |
| required column / missing required column | coluna obrigatória / coluna obrigatória ausente | novo |
| required field is missing | campo obrigatório ausente | novo |
| requires at least ...; got | exige pelo menos ...; recebido | novo; variante da moldura "deve ser ...; recebido" |
| reserved and not yet supported | reservado e ainda não suportado | novo |
| reservoir geometry data | dados de geometria do reservatório | novo; dados da geometria do reservatório |
| resolution level / multi-resolution | nível de resolução / com vários níveis de resolução | novo |
| resolvable season | período sazonal resolvível | novo; período que se resolve em estágios do estudo |
| resolved generation box | faixa de geração resolvida | novo |
| resolves to no declared study stage | não corresponde a nenhum estágio declarado do estudo | novo; substitui "estágio do estudo declarado": o estágio é que é declarado; ver "declared study stage" |
| retrain | treine novamente | novo; imperativo: treinar de novo |
| rolling 12-month average | média móvel de 12 meses | novo |
| row (of a table or file) | linha | novo; o contexto a distingue de "linha de transmissão" |
| sample std | desvio padrão amostral | novo; desvio padrão calculado sobre a amostra |
| sampled branching | ramificação amostrada | novo |
| scalar parameter | parâmetro escalar | novo |
| scenario data | dados de cenário | novo |
| schema error | erro de esquema | novo |
| season | período sazonal | novo; ver "seasonal stats" acima |
| season descriptor | descritor sazonal | novo; descrição do período sazonal |
| seasonal cycle | ciclo sazonal | novo; rótulos `mensal` / `semanal` / `personalizado` / `ausente` / `desconhecido`, no quadro `(ciclo do estudo: …, ciclo da origem: …)`; substitui a nota de que `Monthly`, `Weekly` e `Custom` ficam como estão |
| seasonal mean inflow | afluência média sazonal | novo |
| seasonal value; undeclared parameter; expression parameters | valor sazonal; parâmetro não declarado; parâmetros de expressão | novo |
| seed (filling storage) | valor inicial | novo; substitui "semente" para o armazenamento de uma usina em enchimento; "semente" fica só para "seed (RNG)" |
| seed window | janela de semeadura | novo; janela, em iterações, que semeia o conjunto residente de cortes da resolução preguiçosa (`selection.seed_window`), como em `math/cut-management.mdx` §8.1 |
| seed-deterministic | determinística para uma mesma semente | novo; "semente" é a semente do gerador (seed (RNG)) |
| selection pass | seleção | novo; passagem de seleção de cortes |
| self-describing cuts | cortes autodescritivos | novo; cortes que carregam a própria descrição |
| serialization error for entity | erro de serialização da entidade | novo |
| short-circuit | curto-circuito | novo |
| sibling nodes; reserved root source; P(root→n) | nós irmãos; fonte de raiz reservada; P(root→n) | novo; o símbolo fica como impresso, sem traduzir "root" |
| sibling requirement | requisito complementar | novo; requisito que acompanha o anterior: um conjunto de aberturas com um único elemento em todos os nós |
| single-node terminal pool | conjunto final de um único nó | novo; o glossário tem "conjunto final" |
| singleton opening set | conjunto de aberturas com um único elemento | novo; conjunto de aberturas com um só elemento |
| slot active flag | indicador de atividade do slot | novo; "indicador de atividade" consta dentro de "binding" |
| slot block; slot identity | bloco de slots; identidade do slot | novo; "slot" mantido, como nas páginas |
| slot count | número de slots | novo; "slot" mantido, como nas páginas; ver "dimension mismatch / count mismatch" |
| slot intercept | termo independente do slot | novo; termo independente de um slot na comparação de fronteira |
| slot role | papel do slot | novo; papel de um slot na comparação de fronteira |
| slot-occupying (external class) | que ocupa slot | novo; ver "external classes occupying a slot"; "slot" mantido |
| source slot | slot da origem | novo |
| source-study ids | ids do estudo de origem | novo |
| specific productivity | produtibilidade específica | novo; baseado em "produtibilidade" |
| spectral decomposition | decomposição espectral | novo |
| spectral radius of the periodic monodromy | raio espectral da monodromia periódica | novo |
| split plant / bus selector | usina dividida entre barramentos / seletor de barramento | novo |
| (stage, block) grid of the study | grade (estágio, patamar) do estudo | novo |
| stage volume (term) | termo de volume do estágio | novo |
| stage-level / stage-wide | no nível do estágio | novo |
| standardized variance | variância padronizada | novo |
| statistical floor | piso estatístico | novo; ver "numerical floor" (piso numérico) |
| std ratio | razão de desvio padrão | novo |
| stochastic error | erro estocástico | novo; rótulo de erro do diagnóstico estocástico |
| storage / inflow-lag / transit-bucket / anticipated / other-identity (family names) | `storage` / `inflow-lag` / `transit-bucket` / `anticipated` / `other-identity` | novo; mantido em inglês; valor do relatório de reconciliação |
| storage range; useful range | faixa de armazenamento; faixa útil | novo; faixa de armazenamento do reservatório |
| stored basis | base armazenada | novo; "bases armazenadas não usadas: {count} ..." é o prefixo que os impressores de run e validate reconhecem |
| stored cut record | registro | novo; o glossário tem "registro de detentores" |
| stub entity | entidade fictícia (stub) | novo |
| study stage | estágio do estudo | novo |
| sub-stage lead | antecedência de subestágio | novo |
| sums to zero / non-finite sum | soma zero / soma não finita | novo; defeito de soma dos pesos (`WeightSumDefect`) |
| superset | superconjunto | novo; conjunto que contém outro |
| supply the value from exactly one source | forneça o valor em apenas uma das fontes | novo; imperativo, como nas dicas |
| sweeps (Jacobi method) | varreduras | novo |
| tailrace segment | segmentos do canal de fuga | novo |
| target (side of a reconciliation) | de destino | novo; lado de destino da reconciliação; o glossário só tem "diretório de destino"; "origem" consta |
| term (of a generic-constraint expression) | termo | novo; impresso como "restrição genérica 7 termo[2]"; o índice conta os termos da expressão |
| terminal leaf | folha terminal | novo |
| the `policy.boundary` pool | o conjunto da `policy.boundary` | novo; o nome `policy.boundary` fica como está |
| the engine addresses (in u32) | o motor endereça em u32 | novo; "motor" é o mecanismo que indexa cenários |
| tile (stages) | cobrir | novo; "cobrir exatamente … sem lacunas nem sobreposições", como nas páginas publicadas |
| top level | nível mais externo | novo; fora de qualquer parêntese ou chamada |
| topological order of the cascade | ordem topológica da cascata | novo |
| travel-time arc | arco com tempo de viagem | novo; ver "travel time" do glossário de referência |
| trial-state history | histórico de estados visitados | novo; baseado em "estados visitados" |
| triple (of a per-stage, per-block parameter) | tripla | novo; valores de um parâmetro por estágio e por patamar |
| turbine capacity | capacidade de turbinamento | novo |
| two or more processes (world >= 2) | dois ou mais processos (ranks) | novo; marca "(ranks)" na abertura da mensagem; o token `world >= 2` é descartado |
| uncapped (final segment) | segmento final sem limite | novo; segmento final sem limite superior |
| undecodable (date stamp) | não decodificável | novo; carimbo de data que não pôde ser lido |
| unexpected character / unexpected token | caractere inesperado / … inesperado | novo; erro de análise sintática da expressão; o item é descrito como número, nome, parâmetro ou símbolo, e a palavra "token" não é impressa |
| unexpected end of file (JSON error category) | fim inesperado do arquivo | novo; impresso como "fim inesperado do arquivo na linha 2, coluna 38" |
| unit group | grupo de unidades geradoras | novo; mesmo termo de "hydro unit group" do glossário de referência |
| unknown | desconhecido | novo; impresso para um esquema desconhecido |
| unknown column | coluna desconhecida | novo |
| uprate / post-uprate | repotenciação / pós-repotenciação | novo |
| user-provided stats | estatísticas fornecidas pelo usuário | novo; estatísticas sazonais informadas pelo usuário |
| valid ISO-8601 date | data ISO 8601 válida | novo |
| visit-bound overflow | estouro do limite de visitas | novo |
| water calendar | calendário da água | novo |
| water withdrawal | retirada de água | novo |
| weight vector / normalize | vetor de pesos / normalizar | novo |
| weighted opening enumeration | enumeração ponderada de aberturas | novo; enumeração de aberturas com pesos |
| would attach | se associaria | novo; verbo condicional |

### Convenções de mensagem

- (i) Rótulos em minúsculas com dois-pontos, com a mesma pontuação do inglês.
- (ii) Contagens chegam cruas e o português flexiona número e gênero.
- (iii) Separador decimal `.` e o mesmo formato científico do inglês; difere de propósito da regra 4.
- (iv) Nunca traduzidos: comandos, flags, caminhos, chaves JSON, IDs de regra, tipos entre colchetes, rótulos de contadores, nomes de solver, níveis de thread MPI, datas ISO, unidades (`ms`, `s`, `%`), a URL de issues, valores de `termination_reason` e de proveniência, texto embutido de solver e serde. Ficam em inglês só os tokens de máquina literais: chaves e valores de enumeração dos arquivos de entrada, nomes de função das expressões (`bus_load_value`), nomes de coleção e chave JSON nos localizadores (`hydros[hydro_id=3]`) e nomes de arquivo. Nome de tipo do modelo seguido de id é prosa (`UHE 3`, `restrição genérica 1`). Nome de tipo seguido de nome também é prosa (`UHE Furnas (id=3)`); o nome fica como o usuário escreveu. Ficam em inglês, por ora, só os endereços de linha (`HydroBoundsRow[3]`).
- (v) Acentos completos em UTF-8 pré-composto.
- (vi) Voz presente e impessoal; imperativo nas dicas.
