import Confetti from './Confetti';

function ResultScreen({ guestName, score, total, onRestart }) {
  const isGreat = score >= 7;

  return (
    <section className="screen screen-result glass-card">
      <Confetti active />
      <h2>Результат готовий, {guestName}!</h2>
      <p className="result-score">Твій результат: {score} / {total}</p>

      {isGreat ? (
        <>
          <p className="result-main">🎉 Вітаємо, {guestName}! Ти отримуєш запрошення!</p>
          <p className="result-extra">Супер! Ти справжній друг Ксенії!</p>
        </>
      ) : (
        <>
          <p className="result-main">🎉 Вітаємо, {guestName}! Ти отримуєш запрошення!</p>
          <p className="result-extra">Ти все одно запрошений, але Ксенія підготувала для тебе ще одну спробу 😄</p>
        </>
      )}

      <p className="result-zoo">Ксенія чекає тебе на веселу подорож до зоопарку 🦁🐘🦒</p>

      <article className="invite-card" aria-label="Картка запрошення">
        <div className="invite-card-top">День народження Ксенії</div>
        <div className="invite-age">8 років</div>
        <div className="invite-destination">Подорож у зоопарк</div>
        <p>Буде весело, яскраво і казково!</p>
      </article>

      <button type="button" className="primary-btn" onClick={onRestart} aria-label="Пройти ще раз">
        Пройти ще раз
      </button>
    </section>
  );
}

export default ResultScreen;
