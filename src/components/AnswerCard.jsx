import { useState } from 'react';

function AnswerCard({ option, isSelected, isCorrect, showResult, disabled, onSelect }) {
  const [imageFailed, setImageFailed] = useState(false);
  const className = [
    'answer-card',
    isSelected ? 'selected' : '',
    showResult && isSelected ? (isCorrect ? 'correct' : 'wrong') : ''
  ]
    .filter(Boolean)
    .join(' ');

  const handleKeyDown = (event) => {
    if (disabled) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelect(option.text);
    }
  };

  return (
    <button
      type="button"
      className={className}
      onClick={() => onSelect(option.text)}
      onKeyDown={handleKeyDown}
      disabled={disabled}
      aria-label={`Варіант відповіді: ${option.text}`}
    >
      <div className="answer-card-inner">
        <div className="answer-card-front">
          {option.imageUrl && !imageFailed ? (
            <img
              className="answer-image"
              src={option.imageUrl}
              alt=""
              onError={() => setImageFailed(true)}
            />
          ) : (
            <div className="answer-image-placeholder" aria-hidden="true" />
          )}
          <p>{option.text}</p>
        </div>
        <div className="answer-card-back" aria-hidden="true">
          <span>{isCorrect ? 'Правильно!' : 'Спробуй далі!'}</span>
        </div>
      </div>
    </button>
  );
}

export default AnswerCard;
