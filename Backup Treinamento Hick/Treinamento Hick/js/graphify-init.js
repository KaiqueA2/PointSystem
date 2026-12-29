/* SVG diagrams with no Graphify dependency. */
(function (root) {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';

  function resolveContainer(containerId) {
    const selector = containerId.startsWith('#')
      ? containerId
      : `#${containerId}`;
    return document.querySelector(selector);
  }

  function createSvg(container, width, height) {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', 'Diagrama técnico');
    svg.classList.add('graphify-svg');
    container.replaceChildren(svg);
    return svg;
  }

  function createMarker(svg) {
    const defs = document.createElementNS(SVG_NS, 'defs');
    const marker = document.createElementNS(SVG_NS, 'marker');
    marker.setAttribute('id', `graphify-arrow-${Date.now()}`);
    marker.setAttribute('viewBox', '0 0 10 10');
    marker.setAttribute('refX', '9');
    marker.setAttribute('refY', '5');
    marker.setAttribute('markerWidth', '6');
    marker.setAttribute('markerHeight', '6');
    marker.setAttribute('orient', 'auto-start-reverse');
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', 'M 0 0 L 10 5 L 0 10 z');
    path.classList.add('graphify-arrow');
    marker.append(path);
    defs.append(marker);
    svg.append(defs);
    return marker.id;
  }

  function createText(svg, text, x, y, className) {
    const element = document.createElementNS(SVG_NS, 'text');
    element.textContent = text;
    element.setAttribute('x', x);
    element.setAttribute('y', y);
    element.setAttribute('text-anchor', 'middle');
    element.classList.add(className || 'graphify-label');
    svg.append(element);
    return element;
  }

  function animateDiagram(svg, options) {
    if (
      !window.gsap ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const paths = Array.from(svg.querySelectorAll('.graphify-edge'));
    const nodes = Array.from(svg.querySelectorAll('.graphify-node'));
    gsap.fromTo(
      paths,
      { strokeDashoffset: 100 },
      {
        strokeDashoffset: 0,
        duration: options.duration || 0.7,
        stagger: 0.1,
        ease: 'power2.out',
      },
    );
    gsap.fromTo(
      nodes,
      { opacity: 0, scale: 0.94 },
      {
        opacity: 1,
        scale: 1,
        duration: options.duration || 0.6,
        stagger: 0.1,
        ease: 'power2.out',
      },
    );
  }

  // Render a directed flow from node data and edge pairs.
  function renderFlowDiagram(containerId, nodes, edges, options) {
    return renderNetworkDiagram(containerId, nodes, edges, options);
  }

  // Render a READY/TRIGGER/BUSY handshake as a directed flow.
  function renderHandshakeDiagram(containerId, steps, options) {
    const nodes = steps.map((label, index) => ({
      id: String(index),
      label,
    }));
    const edges = nodes.slice(0, -1).map((node, index) => ({
      from: node.id,
      to: nodes[index + 1].id,
    }));
    return renderNetworkDiagram(containerId, nodes, edges, options);
  }

  // Render an architecture diagram from explicit node and edge data.
  function renderArchitectureDiagram(containerId, nodes, edges, options) {
    return renderNetworkDiagram(containerId, nodes, edges, options);
  }

  function renderNetworkDiagram(containerId, nodes, edges, options) {
    const container = resolveContainer(containerId);
    const settings = { width: 900, height: 260, ...options };

    if (!container) {
      return null;
    }

    if (!nodes.length) {
      container.textContent = 'Diagrama aguardando dados.';
      return container;
    }

    const svg = createSvg(container, settings.width, settings.height);
    const markerId = createMarker(svg);
    const positions = nodes.map((node, index) => ({
      ...node,
      x:
        node.x ||
        90 + index * ((settings.width - 180) / Math.max(nodes.length - 1, 1)),
      y: node.y || settings.height / 2,
    }));

    edges.forEach((edge) => {
      const from = positions.find((node) => node.id === edge.from);
      const to = positions.find((node) => node.id === edge.to);
      if (!from || !to) {
        return;
      }
      const path = document.createElementNS(SVG_NS, 'path');
      path.setAttribute(
        'd',
        `M ${from.x + 68} ${from.y} L ${to.x - 68} ${to.y}`,
      );
      path.setAttribute('marker-end', `url(#${markerId})`);
      path.classList.add('graphify-edge');
      svg.append(path);
    });

    positions.forEach((node) => {
      const group = document.createElementNS(SVG_NS, 'g');
      group.setAttribute(
        'transform',
        `translate(${node.x - 68} ${node.y - 24})`,
      );
      group.classList.add('graphify-node');
      const rect = document.createElementNS(SVG_NS, 'rect');
      rect.setAttribute('width', '136');
      rect.setAttribute('height', '48');
      rect.setAttribute('rx', '2');
      rect.classList.add('graphify-node-box');
      group.append(rect);
      createText(group, node.label, 68, 29, 'graphify-node-label');
      svg.append(group);
    });

    animateDiagram(svg, settings);
    return svg;
  }

  const api = {
    renderFlowDiagram,
    renderHandshakeDiagram,
    renderArchitectureDiagram,
  };

  root.GraphifyInit = api;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
