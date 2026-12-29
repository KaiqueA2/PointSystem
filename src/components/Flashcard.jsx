import { useState } from "react";

export default function Flashcard({
  question,
  answer,
  id,
  onStudy = () => {},
}) {
  const [flipped, setFlipped] = useState(false);

  const flip = () => {
    setFlipped((value) => {
      const next = !value;
      if (next) onStudy(id);
      return next;
    });
  };

  return (
    <button
      className={`study-flashcard vm-card${flipped ? " is-flipped" : ""}`}
      type="button"
      data-flashcard
      aria-pressed={flipped}
      onClick={flip}
    >
      <span className="study-flashcard__face study-flashcard__front">
        <small>FLASHCARD</small>
        <strong>{question}</strong>
      </span>
      <span className="study-flashcard__face study-flashcard__back">
        {answer}
      </span>
    </button>
  );
}
