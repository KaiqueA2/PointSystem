import { useState } from "react";

export default function AlignmentSimulator({ onStudy }) {
  const [offset, setOffset] = useState(0);

  const move = (event) => {
    setOffset(Number(event.target.value));
    onStudy("scmvs-20-fixture");
  };

  return (
    <div className="alignment-simulator">
      <div className="alignment-stage" aria-label="Simulação de alinhamento">
        <div
          className="alignment-piece"
          style={{ transform: `translateX(${offset}px)` }}
        >
          PEÇA
        </div>
        <div
          className="alignment-roi"
          style={{ transform: `translateX(${offset}px)` }}
        >
          ROI
        </div>
      </div>
      <label htmlFor="fixture-offset">Deslocamento da peça: {offset}px</label>
      <input
        id="fixture-offset"
        type="range"
        min="-40"
        max="40"
        step="1"
        value={offset}
        onChange={move}
      />
    </div>
  );
}
