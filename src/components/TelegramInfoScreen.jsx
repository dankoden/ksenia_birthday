function TelegramInfoScreen({ typedText, onContinue }) {
  return (
    <section className="screen screen-telegram glass-card">
      <h2>Лист летить до Ксенії</h2>
      <p className="typewriter" aria-live="polite">{typedText}<span className="cursor">|</span></p>
      <button
        type="button"
        className="primary-btn"
        onClick={onContinue}
        disabled={typedText.length < 'Ксенія отримає ваші відповіді в Telegram 💌'.length}
        aria-label="Почати квіз"
      >
        Почати квіз
      </button>
    </section>
  );
}

export default TelegramInfoScreen;
