# Graph Report - Treinamento Hick  (2026-11-03)

## Corpus Check
- Corpus is ~16,876 words - fits in a single context window. You may not need a graph.

## Summary
- 228 nodes · 235 edges · 30 communities (20 shown, 10 thin omitted)
- Extraction: 91% EXTRACTED · 9% INFERRED · 0% AMBIGUOUS · INFERRED: 20 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Community 0
- Community 1
- Community 2
- Community 3
- Community 4
- Community 5
- Community 6
- Community 7
- Community 8
- Community 9
- Community 10
- Community 11
- Community 12
- Community 13
- Community 14
- Community 15
- Community 16
- Community 17
- Community 18
- Community 19
- Community 21
- Community 22
- Community 23
- Community 24
- Community 25
- Community 26
- Community 27
- Community 28
- Community 29

## God Nodes (most connected - your core abstractions)
1. `VisionMaster` - 10 edges
2. `renderNetworkDiagram()` - 9 edges
3. `SCMVS` - 9 edges
4. `flattenManifest()` - 7 edges
5. `Treinamento Hikrobot` - 7 edges
6. `animateSlide()` - 5 edges
7. `setSlide()` - 5 edges
8. `Inspeção por visão industrial` - 5 edges
9. `Apresentacao Hikrobot` - 5 edges
10. `getImage()` - 4 edges

## Surprising Connections (you probably didn't know these)
- `Revisao com manual oficial` --rationale_for--> `Validacao de slide no navegador`  [INFERRED]
  README.md → tools/replace-placeholder.md
- `Template de slide real` --references--> `images-map.json como fonte de verdade`  [EXTRACTED]
  templates/slide-template.html → images-map.md
- `Checklist de substituicao de slide` --references--> `Template de slide real`  [EXTRACTED]
  tools/checklist-slide.md → templates/slide-template.html
- `Fluxo de substituicao de placeholder` --references--> `Template de slide real`  [EXTRACTED]
  tools/replace-placeholder.md → templates/slide-template.html
- `Convencoes para diagramas Graphify` --conceptually_related_to--> `Alternativa SVG manual`  [EXTRACTED]
  format-guide.md → tools/graphify-install.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Slides da Parte 2 — VisionMaster** — roteiros_parte_2_visionmaster_slide_05_visionmaster_visao_geral_slide_5, roteiros_parte_2_visionmaster_slide_06_arquitetura_fluxo_slide_6, roteiros_parte_2_visionmaster_slide_07_interface_principal_slide_7, roteiros_parte_2_visionmaster_slide_08_aquisicao_camera_slide_8, roteiros_parte_2_visionmaster_slide_09_localizacao_posicao_slide_9, roteiros_parte_2_visionmaster_slide_10_ferramentas_medicao_slide_10, roteiros_parte_2_visionmaster_slide_11_ferramentas_reconhecimento_slide_11, roteiros_parte_2_visionmaster_slide_12_ferramentas_presenca_cor_defeitos_slide_12, roteiros_parte_2_visionmaster_slide_13_logica_julgamento_slide_13, roteiros_parte_2_visionmaster_slide_14_comunicacao_scripts_slide_14, roteiros_parte_2_visionmaster_slide_05_visionmaster_visao_geral_visionmaster [EXTRACTED 1.00]
- **Slides da Parte 3 — SCMVS** — roteiros_parte_3_scmvs_slide_15_scmvs_visao_geral_slide_15, roteiros_parte_3_scmvs_slide_16_conexao_sensores_slide_16, roteiros_parte_3_scmvs_slide_17_ativacao_perfis_slide_17, roteiros_parte_3_scmvs_slide_18_criacao_esquema_slide_18, roteiros_parte_3_scmvs_slide_19_camera_trigger_iluminacao_slide_19, roteiros_parte_3_scmvs_slide_20_imagem_base_fixture_slide_20, roteiros_parte_3_scmvs_slide_21_ferramentas_inspecao_slide_21, roteiros_parte_3_scmvs_slide_22_io_comunicacao_saidas_slide_22, roteiros_parte_3_scmvs_slide_23_monitoramento_logs_backup_slide_23, roteiros_parte_3_scmvs_slide_15_scmvs_visao_geral_scmvs [EXTRACTED 1.00]
- **Renderizacao de diagramas** — tools_graphify_usage_flow_diagram, tools_graphify_usage_handshake_diagram, tools_graphify_usage_architecture_diagram [EXTRACTED 1.00]
- **Three Branches in the Inspection Flow** — imagens_vision_master_vision_masteer_tela_left_inspection_branch, imagens_vision_master_vision_masteer_tela_center_inspection_branch, imagens_vision_master_vision_masteer_tela_right_inspection_branch [EXTRACTED 1.00]

## Communities (30 total, 10 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.08
Nodes (23): abrirRoteiroAtual(), animateCover(), animateLessonSlide(), animatePlaceholder(), animateSlide(), buildOverview(), buildPlaceholders(), carregarRoteiro() (+15 more)

### Community 1 - "Community 1"
Cohesion: 0.07
Nodes (30): Visão geral do VisionMaster, tlSlide5, VisionMaster, visionmaster.vm-01, Arquitetura de um fluxo de operadores, tlSlide6, visionmaster.vm-02, Interface principal (+22 more)

### Community 2 - "Community 2"
Cohesion: 0.07
Nodes (28): SCMVS, scmvs.scmvs-01, Visão geral do SCMVS, tlSlide15, scmvs.scmvs-02, Conexão e descoberta de sensores, tlSlide16, scmvs.scmvs-03 (+20 more)

### Community 3 - "Community 3"
Cohesion: 0.11
Nodes (17): Convencoes de formatacao, Capa vertical Hikrobot, Capa Hikrobot, Logo A2 Vision Experts (pendente de confirmação), Manifesto de imagens, images-map.json como fonte de verdade, Tela do VisionMaster, Slide de capa (+9 more)

### Community 4 - "Community 4"
Cohesion: 0.20
Nodes (11): Convenções de formatação do projeto, Convenções de nomes de slides, imagens e timelines, Diagramas SVG do projeto, Apresentação com 28 posições, Manual oficial Hikrobot, Roteiros por slide, SCMVS, Treinamento Hikrobot (+3 more)

### Community 5 - "Community 5"
Cohesion: 0.36
Nodes (8): calcularMpx(), flattenManifest(), getImage(), getImagesBySlide(), listarImagensForaDoPadrao(), listPendingImages(), renderImage(), validarImagem()

### Community 6 - "Community 6"
Cohesion: 0.20
Nodes (10): Filter module, Flow1 processing workflow, Global Image panel, History panel, Image capture module, Module Result panel, Vision processing module chain, 180-degree rotation module (+2 more)

### Community 7 - "Community 7"
Cohesion: 0.38
Nodes (9): animateDiagram(), createMarker(), createSvg(), createText(), renderArchitectureDiagram(), renderFlowDiagram(), renderHandshakeDiagram(), renderNetworkDiagram() (+1 more)

### Community 8 - "Community 8"
Cohesion: 0.47
Nodes (6): Hikrobot, Plataforma de Visão, SCMVS, Software de Aquisição, Soluções Integradas de Visão Computacional, VisionMaster

### Community 9 - "Community 9"
Cohesion: 0.47
Nodes (6): Center Inspection Branch, Conditional Decision and Output/Reset Chain, Image Acquisition and Preprocessing Chain, Inspection Status Aggregation, Left Inspection Branch, Right Inspection Branch

### Community 10 - "Community 10"
Cohesion: 0.33
Nodes (6): Etapas da inspeção: aquisição, imagem, localização, inspeção, julgamento e comunicação, Famílias de produtos Hikrobot, Inspeção de visão industrial, SCMVS, Treinamento Hikrobot, VisionMaster

### Community 11 - "Community 11"
Cohesion: 0.33
Nodes (6): Aquisição da imagem, Comunicação do resultado, Formação da imagem por lente e iluminação, Inspeção e julgamento OK/NG, Inspeção por visão industrial, Pré-processamento e localização

### Community 12 - "Community 12"
Cohesion: 0.40
Nodes (5): GraphifyInit, Modulo GraphifyInit, renderArchitectureDiagram, renderFlowDiagram, renderHandshakeDiagram

### Community 13 - "Community 13"
Cohesion: 0.40
Nodes (5): Calibração e ajustes, integration.integration-01, Respeito a movimento reduzido (sim), Slide 24, tlSlide24

### Community 14 - "Community 14"
Cohesion: 0.40
Nodes (5): Handshake com PLC, integration.integration-02, Respeito a movimento reduzido (sim), Slide 25, tlSlide25

### Community 15 - "Community 15"
Cohesion: 0.40
Nodes (5): Diagnóstico de falhas comuns, integration.integration-03, Respeito a movimento reduzido (sim), Slide 26, tlSlide26

### Community 16 - "Community 16"
Cohesion: 0.40
Nodes (5): integration.integration-04, Manutenção preventiva e segurança, Respeito a movimento reduzido (sim), Slide 27, tlSlide27

### Community 17 - "Community 17"
Cohesion: 0.40
Nodes (5): Encerramento, checklist e referências, integration.integration-05, Respeito a movimento reduzido (sim), Slide 28, tlSlide28

### Community 18 - "Community 18"
Cohesion: 0.67
Nodes (4): Automação, Logo A2 Vision Experts, Símbolo A2, Soluções em Visão

### Community 19 - "Community 19"
Cohesion: 0.67
Nodes (3): Objetivos e estrutura da Parte 1, SCMVS, VisionMaster

## Knowledge Gaps
- **106 isolated node(s):** `Template de abertura de parte`, `renderFlowDiagram`, `renderHandshakeDiagram`, `renderArchitectureDiagram`, `Apresentação com 28 posições` (+101 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 128 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Manifesto de imagens` connect `Community 3` to `Community 4`?**
  _High betweenness centrality (0.010) - this node is a cross-community bridge._
- **What connects `Template de abertura de parte`, `renderFlowDiagram`, `renderHandshakeDiagram` to the rest of the system?**
  _106 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.08021390374331551 - nodes in this community are weakly interconnected._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.06896551724137931 - nodes in this community are weakly interconnected._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.07142857142857142 - nodes in this community are weakly interconnected._
- **Should `Community 3` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._