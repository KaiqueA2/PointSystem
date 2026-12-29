# Graph Report - Treinamento HIck  (2026-10-30)

## Corpus Check
- Corpus is ~6,289 words - fits in a single context window. You may not need a graph.

## Summary
- 86 nodes · 95 edges · 18 communities (11 shown, 7 thin omitted)
- Extraction: 86% EXTRACTED · 14% INFERRED · 0% AMBIGUOUS · INFERRED: 13 edges (avg confidence: 0.83)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Slide Navigation
- VisionMaster Screenshot
- SVG Diagram Engine
- Presentation Structure
- Image Manifest API
- Placeholder Workflow
- Cover Image
- Graphify Documentation
- Navigation Helpers
- Brand Asset
- Slide Animations
- Placeholder Generator
- Hikrobot Cover
- Image Mapping
- SCMVS Assets
- VisionMaster Assets
- Part Template

## God Nodes (most connected - your core abstractions)
1. `renderNetworkDiagram()` - 9 edges
2. `flattenManifest()` - 6 edges
3. `setSlide()` - 5 edges
4. `Apresentacao Hikrobot` - 5 edges
5. `animateSlide()` - 4 edges
6. `Modulo GraphifyInit` - 4 edges
7. `getImage()` - 3 edges
8. `buildOverview()` - 3 edges
9. `Apresentacao HTML de estudo` - 3 edges
10. `images-map.json como fonte de verdade` - 3 edges

## Surprising Connections (you probably didn't know these)
- `Revisao com manual oficial` --rationale_for--> `Validacao de slide no navegador`  [INFERRED]
  README.md → tools/replace-placeholder.md
- `Fluxo de substituicao de placeholder` --references--> `Apresentacao Hikrobot`  [EXTRACTED]
  tools/replace-placeholder.md → index.html
- `Modulo GraphifyInit` --implements--> `GraphifyInit`  [EXTRACTED]
  tools/graphify-install.md → README.md
- `Convencoes para diagramas Graphify` --conceptually_related_to--> `Alternativa SVG manual`  [EXTRACTED]
  format-guide.md → tools/graphify-install.md
- `Template de slide real` --references--> `images-map.json como fonte de verdade`  [EXTRACTED]
  templates/slide-template.html → images-map.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Fluxo de apresentacao e assets** — index_html_presentation, images_map_source_of_truth, templates_slide_template_real_slide, tools_replace_placeholder_workflow [EXTRACTED 1.00]
- **Renderizacao de diagramas** — tools_graphify_usage_flow_diagram, tools_graphify_usage_handshake_diagram, tools_graphify_usage_architecture_diagram [EXTRACTED 1.00]
- **Vision workflow components** — imagens_vision_master_vision_masteer_tela_image_capture, imagens_vision_master_vision_masteer_tela_rotate_180_module, imagens_vision_master_vision_masteer_tela_filter_module, imagens_vision_master_vision_masteer_tela_processing_module_chain [EXTRACTED 1.00]

## Communities (18 total, 7 thin omitted)

### Community 0 - "Slide Navigation"
Cohesion: 0.15
Nodes (7): hash, partData, partStarts, saved, slideMeta, slides, timelines

### Community 1 - "VisionMaster Screenshot"
Cohesion: 0.20
Nodes (10): Filter module, Flow1 processing workflow, Global Image panel, History panel, Image capture module, Module Result panel, Vision processing module chain, 180-degree rotation module (+2 more)

### Community 2 - "SVG Diagram Engine"
Cohesion: 0.38
Nodes (9): animateDiagram(), createMarker(), createSvg(), createText(), renderArchitectureDiagram(), renderFlowDiagram(), renderHandshakeDiagram(), renderNetworkDiagram() (+1 more)

### Community 3 - "Presentation Structure"
Cohesion: 0.25
Nodes (8): Convencoes de formatacao, Capa Hikrobot, Slide de capa, Visao geral da apresentacao, Menu de partes, Apresentacao Hikrobot, Apresentacao HTML de estudo, Estrutura de 28 slides

### Community 4 - "Image Manifest API"
Cohesion: 0.48
Nodes (5): flattenManifest(), getImage(), getImagesBySlide(), listPendingImages(), renderImage()

### Community 5 - "Placeholder Workflow"
Cohesion: 0.33
Nodes (5): images-map.json como fonte de verdade, Manifesto de imagens, Template de slide real, Checklist de substituicao de slide, Fluxo de substituicao de placeholder

### Community 6 - "Cover Image"
Cohesion: 0.40
Nodes (5): Plataforma de Visão, SCMVS, Software de Aquisição, Soluções Integradas de Visão Computacional, VisionMaster

### Community 7 - "Graphify Documentation"
Cohesion: 0.40
Nodes (5): GraphifyInit, Modulo GraphifyInit, renderArchitectureDiagram, renderFlowDiagram, renderHandshakeDiagram

### Community 8 - "Navigation Helpers"
Cohesion: 0.40
Nodes (5): buildOverview(), clamp(), go(), setSlide(), toggleOverview()

### Community 9 - "Brand Asset"
Cohesion: 0.67
Nodes (4): Automação, Logo A2 Vision Experts, Símbolo A2, Soluções em Visão

### Community 10 - "Slide Animations"
Cohesion: 0.67
Nodes (3): animateCover(), animatePlaceholder(), animateSlide()

## Knowledge Gaps
- **22 isolated node(s):** `Estrutura de 28 slides`, `Manifesto de imagens`, `GraphifyInit`, `Convencoes de formatacao`, `Capa Hikrobot` (+17 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 38 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Apresentacao Hikrobot` connect `Presentation Structure` to `Placeholder Workflow`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **What connects `Estrutura de 28 slides`, `Manifesto de imagens`, `GraphifyInit` to the rest of the system?**
  _22 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Why does `Fluxo de substituicao de placeholder` connect `Placeholder Workflow` to `Presentation Structure`?**
  _High betweenness centrality (0.013) - this node is a cross-community bridge._