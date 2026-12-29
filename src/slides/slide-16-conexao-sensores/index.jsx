import { useState } from 'react';
import { content } from './content';
import './styles.css';

export { content };

export default function Slide16({ markStudy }) {
  const [scanning, setScanning] = useState(false);
  const [found, setFound] = useState([]);

  const scan = () => {
    setScanning(true);
    setFound([]);
    window.setTimeout(() => {
      setFound(content.devices);
      setScanning(false);
    }, 500);
  };

  return (
    <section className="slide placeholder-slide slide-16" data-slide={content.slide}><div className="placeholder-content">
      <div className="eyebrow">16 / PARTE 3 <span className="eyebrow-line" /> SCMVS</div><div className="placeholder-part">PARTE 3 – SCMVS</div><h1>Sobre a Hikrobot – Parte 3</h1><p className="subtitle" data-reveal>{content.title}</p><div className="learning-goal"><span>◎</span><strong>ROTEIRO</strong> {content.topics[0]}</div>
      <div className="placeholder-grid"><div className="placeholder-card"><span className="placeholder-card-icon">⌁</span><strong>DESCOBERTA DE SENSORES</strong><span>Verifique IP, modelo e firmware antes de selecionar o sensor.</span><small>Slide 16 de 28 · {content.subtitle}</small></div><div className="placeholder-info"><span>REDE, IP E MÁSCARA</span><b>Buscar dispositivos</b><p>{content.topics[1]} {content.topics[2]}</p><div className="scmvs-data-cards" aria-live="polite"><button type="button" className="scmvs-data-card" onClick={scan} disabled={scanning}><strong>{scanning ? 'Escaneando…' : 'Escanear'}</strong><span>{scanning ? 'Buscando sensores na rede.' : 'Buscar dispositivos simulados.'}</span></button>{found.map((device) => <button key={device.ip} type="button" className="scmvs-data-card" onClick={() => markStudy(content.scanId)}><strong>{device.ip}</strong><span>{device.model}</span></button>)}</div></div></div>
    </div></section>
  );
}
