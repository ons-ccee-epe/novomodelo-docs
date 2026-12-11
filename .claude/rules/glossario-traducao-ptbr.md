---
paths:
  - "src/content/docs/pt-br/**"
---

# Guia de tradução — Documentação do Novo Modelo (EN → PT-BR)

Público: engenheiros e analistas do setor elétrico brasileiro (ONS, CCEE, EPE, agentes), familiarizados com NEWAVE/DECOMP/DESSEM.
Objetivo: texto técnico natural em português do Brasil, com a terminologia do setor (CEPEL, ONS, CCEE, CPAMP) — NÃO tradução literal. Reestruture frases quando necessário para soar natural; preserve rigorosamente o sentido técnico.

## Regras de forma (obrigatórias)

1. NÃO alterar: fórmulas LaTeX (`$...$`, `$$...$$`) — copie exatamente; blocos de código, comandos, chaves JSON/TOML/YAML, nomes de campos/colunas, flags de CLI, nomes de arquivos e caminhos (ex.: `hydros.json`, `training/convergence.parquet`), identificadores em `código`, nomes de tipos/enums, URLs, sintaxe MDX/JSX (`<Tabs>`, `<TabItem label="...">` → traduza apenas o valor de `label`), `import`s (copie como estão), atributos `id` e títulos de obras na bibliografia. Nada dentro de código inline é traduzido, nem mesmo placeholders (ex.: `@name`, `(plant, stage)`). A saída do terminal segue a regra 1a.
1a. Saída do terminal: páginas em português citam o texto exato do binário compilado com `--features pt-br`; páginas em inglês citam o binário padrão (inglês). Identificadores dentro da saída citada ficam como impressos (comandos, flags, caminhos, chaves JSON, IDs de regra, tipos entre colchetes como `[SchemaViolation]`, rótulos de contadores, valores de `termination_reason`). Transição: enquanto o binário em português não traduzir os diagnósticos de validação e o `--help`, as citações em inglês já existentes em páginas em português permanecem como estão e são recapturadas de uma só vez quando ele traduzir ambos.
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
| cut / Benders cut | corte / corte de Benders |
| pool | conjunto |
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
| `->` | `->` mantido | seta das dicas |
| rank | processo | processo MPI; "rank 0" vira "processo 0" |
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
| hydro | usina hidrelétrica / UHE | UHE em contagens e rótulos curtos |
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
| first-try / retried / failed | de primeira / repetidas / falhas | novo |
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
| boundary reconciliation | reconciliação da política de fronteira | novo; prefixo das linhas de reconciliação do `validate` |
| peer (rank) | processo par | novo |
| fingerprint | impressão digital (fingerprint) | novo |
| selection | seleção | novo; seleção de cortes |
| active / generated | ativos / gerados; ativas / geradas | novo; concorda com o substantivo: "cortes ativos", "linhas da política: 480 ativas / 1200 geradas" |
| completed / failed | concluídos / falhos | novo |
| scaling (report) | escalonamento | novo |
| artifacts | artefatos | novo |
| LP avg (progress bar) | PL média | novo |
| starting... | iniciando... | novo |
| max | máx / máxima | novo; "máx" em rótulos curtos, "ordem máxima" na proveniência |
| I/O error | erro de E/S | novo |
| wire format | formato de transmissão | novo; formato das mensagens entre processos MPI |
| report it at <URL> | relate o problema em <URL> | novo |
| write (checkpoint, outputs) | gravação / gravar | novo |
| panicked | entrou em pânico | novo |
| signal handler | tratador de sinais | novo |
| re-raise (a signal) | reemitir | novo |
| root rank / non-root rank | processo raiz / processo não raiz | novo |
| internal invariant violated | invariante interna violada | novo |
| packing (allreduce) | empacotamento | novo |
| drain thread | thread de drenagem | novo |
| Power systems in Rust | Sistemas elétricos em Rust | novo; slogan do banner |
| arch / build (`version`) | arquitetura / compilação | novo; rótulos de `version` |
| Valid case | Caso válido | novo; resumo de `validate` |
| filled from storage / defaulted to 0.0 | preenchidos a partir do armazenamento / definidos como 0.0 por padrão | novo |

### Convenções de mensagem

- (i) Rótulos em minúsculas com dois-pontos, com a mesma pontuação do inglês.
- (ii) Contagens chegam cruas e o português flexiona número e gênero.
- (iii) Separador decimal `.` e o mesmo formato científico do inglês; difere de propósito da regra 4.
- (iv) Nunca traduzidos: comandos, flags, caminhos, chaves JSON, IDs de regra, tipos entre colchetes, rótulos de contadores, nomes de solver, níveis de thread MPI, datas ISO, unidades (`ms`, `s`, `%`), a URL de issues, valores de `termination_reason` e de proveniência, texto embutido de solver e serde.
- (v) Acentos completos em UTF-8 pré-composto.
- (vi) Voz presente e impessoal; imperativo nas dicas.
