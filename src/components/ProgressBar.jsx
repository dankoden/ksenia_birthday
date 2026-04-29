function ProgressBar({ current, total, score }) {
  const progress = Math.round((current / total) * 100);

  return (
    <div className="progress-wrap" aria-label="Прогрес квізу">
      <div className="progress-meta">
        <span>Питання {current} з {total}</span>
        <span className="progress-score">Зірочки: {score} ⭐</span>
      </div>
      <div className="progress-track" role="progressbar" aria-valuenow={progress} aria-valuemin="0" aria-valuemax="100">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}

export default ProgressBar;
