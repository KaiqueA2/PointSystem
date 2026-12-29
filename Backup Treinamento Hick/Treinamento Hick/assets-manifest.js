/* Manifesto de imagens sem dependências externas. */
(function (root) {
  'use strict';

  const fallbackManifest = {
    brand: {
      logo: {
        src: 'Imagens/logo-a2-vision-experts.png',
        alt: 'A2 Vision Experts',
        usedIn: ['slide-1', 'overview', 'footer'],
        status: 'pendente',
        observacao:
          'O arquivo recebido identifica outra marca; confirmar o logo oficial A2.',
      },
    },
    cover: {
      'capa-hikrobot': {
        src: 'Imagens/capa-hikrobot.png',
        alt: 'Câmera industrial inspecionando peças metálicas',
        usedIn: ['slide-1'],
        status: 'disponivel',
        mpxEsperado: 1.57,
        pixelsEsperado: { x: 1024, y: 1536 },
        mpxMinimo: 1.2,
        mpxMaximo: 2.1,
        orientacao: 'retrato',
        formatoAceito: ['png', 'webp'],
        pesoMaximoKB: 500,
        observacao: 'Arquivo vertical recebido; exibir a arte inteira.',
      },
    },
  };

  let manifest = fallbackManifest;

  // Flatten nested groups into logical keys such as cover.capa-hikrobot.
  function flattenManifest(value, prefix, result) {
    Object.entries(value).forEach(function (entry) {
      const key = entry[0];
      const item = entry[1];
      const logicalKey = prefix ? prefix + '.' + key : key;

      if (item && item.src) {
        result[logicalKey] = item;
      } else if (item && typeof item === 'object') {
        flattenManifest(item, logicalKey, result);
      }
    });

    return result;
  }

  // Return one image entry by its logical key.
  function getImage(key) {
    return flattenManifest(manifest, '', {})[key] || null;
  }

  // Return every image associated with a slide or presentation area.
  function getImagesBySlide(slideId) {
    return Object.entries(flattenManifest(manifest, '', {}))
      .filter(function (entry) {
        return entry[1].usedIn && entry[1].usedIn.includes(slideId);
      })
      .map(function (entry) {
        return { key: entry[0], ...entry[1] };
      });
  }

  // Return assets that still need a file or replacement.
  function listPendingImages() {
    return Object.entries(flattenManifest(manifest, '', {}))
      .filter(function (entry) {
        return (
          entry[1].status === 'pendente' || entry[1].status === 'placeholder'
        );
      })
      .map(function (entry) {
        return { key: entry[0], ...entry[1] };
      });
  }

  // Calculate megapixels from natural image dimensions.
  function calcularMpx(pixelsX, pixelsY) {
    return (pixelsX * pixelsY) / 1000000;
  }

  // Validate dimensions, orientation, format, and optional file size.
  function validarImagem(key, imageElement) {
    const image = getImage(key);

    if (!image) {
      return { valido: false, motivo: 'Chave não encontrada' };
    }

    if (!imageElement || !imageElement.naturalWidth) {
      return { valido: false, motivo: 'Imagem ainda não carregada' };
    }

    const largura = imageElement.naturalWidth;
    const altura = imageElement.naturalHeight;
    const mpxReal = calcularMpx(largura, altura);
    const formato = image.src.split('.').pop().toLowerCase();
    const orientacaoReal =
      largura === altura
        ? 'quadrada'
        : largura > altura
          ? 'paisagem'
          : 'retrato';

    if (image.mpxMinimo && mpxReal < image.mpxMinimo) {
      return {
        valido: false,
        motivo: 'MPX abaixo do mínimo',
        mpxReal,
        mpxMinimo: image.mpxMinimo,
      };
    }

    if (image.mpxMaximo && mpxReal > image.mpxMaximo) {
      return {
        valido: false,
        motivo: 'MPX acima do máximo',
        mpxReal,
        mpxMaximo: image.mpxMaximo,
      };
    }

    if (image.pixelsEsperado) {
      const pixelsIguais =
        largura === image.pixelsEsperado.x && altura === image.pixelsEsperado.y;

      if (!pixelsIguais) {
        return {
          valido: false,
          motivo: 'Pixels diferentes do esperado',
          pixelsReal: { x: largura, y: altura },
          pixelsEsperado: image.pixelsEsperado,
        };
      }
    }

    if (image.orientacao && image.orientacao !== orientacaoReal) {
      return {
        valido: false,
        motivo: 'Orientação diferente do esperado',
        orientacaoReal,
        orientacaoEsperada: image.orientacao,
      };
    }

    if (image.formatoAceito && !image.formatoAceito.includes(formato)) {
      return {
        valido: false,
        motivo: 'Formato não aceito',
        formato,
        formatoAceito: image.formatoAceito,
      };
    }

    return { valido: true, mpxReal, pixelsReal: { x: largura, y: altura } };
  }

  // Return available images that lack expected resolution metadata.
  function listarImagensForaDoPadrao() {
    return Object.entries(flattenManifest(manifest, '', {}))
      .filter(function (entry) {
        const image = entry[1];
        return (
          image.status === 'disponivel' &&
          image.mpxEsperado === undefined &&
          image.pixelsEsperado === undefined
        );
      })
      .map(function (entry) {
        return { key: entry[0], ...entry[1] };
      });
  }

  // Render an accessible image element or a visible fallback.
  function renderImage(key, options) {
    const image = getImage(key);
    const settings = options || {};
    const alt = settings.alt || (image && image.alt) || 'Imagem pendente';
    const loading = settings.loading || 'lazy';
    const decoding = settings.decoding || 'async';
    const width = settings.width ? ' width="' + settings.width + '"' : '';
    const height = settings.height ? ' height="' + settings.height + '"' : '';
    const className = settings.className
      ? ' class="' + settings.className + '"'
      : '';
    const source = image ? image.src : '';
    const placeholder = settings.placeholder || 'Imagem pendente: ' + key;

    if (!source || (image && image.status !== 'disponivel')) {
      return (
        '<span class="image-fallback" role="img" aria-label="' +
        alt +
        '">' +
        placeholder +
        '</span>'
      );
    }

    return (
      '<picture data-image-key="' +
      key +
      '"><img src="' +
      source +
      '" alt="' +
      alt +
      '" loading="' +
      loading +
      '" decoding="' +
      decoding +
      '"' +
      width +
      height +
      className +
      '></picture>'
    );
  }

  // Load the JSON manifest and retain the internal fallback on failure.
  function loadManifest() {
    return fetch('images-map.json')
      .then(function (response) {
        if (!response.ok) {
          throw new Error('HTTP ' + response.status);
        }
        return response.json();
      })
      .then(function (data) {
        manifest = data;
        return manifest;
      })
      .catch(function (error) {
        console.warn(
          '[assets-manifest] Usando fallback interno:',
          error.message,
        );
        return manifest;
      });
  }

  const api = {
    getImage: getImage,
    getImagesBySlide: getImagesBySlide,
    listPendingImages: listPendingImages,
    calcularMpx: calcularMpx,
    validarImagem: validarImagem,
    listarImagensForaDoPadrao: listarImagensForaDoPadrao,
    renderImage: renderImage,
    loadManifest: loadManifest,
  };

  root.AssetManifest = api;
  loadManifest();

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
