function StartScreen({ guestName, setGuestName, onStart }) {
  return (
    <section className="screen screen-start glass-card">
      <h1>Запрошення на день народження Ксенії</h1>
      <p className="subtitle">Ксенії виповнюється 8 років 🎉</p>
      <p className="description">Пройди веселий квіз і отримай запрошення в зоопарк!</p>

      <form
        className="start-form"
        onSubmit={(event) => {
          event.preventDefault();
          onStart();
        }}
      >
        <label htmlFor="guestName">Введіть ваше ім’я</label>
        <input
          id="guestName"
          type="text"
          value={guestName}
          onChange={(event) => setGuestName(event.target.value)}
          placeholder="Наприклад, Марійка"
          autoComplete="name"
          maxLength={40}
        />
        <button type="submit" className="primary-btn" aria-label="Почати пригоду">
          Почати пригоду
        </button>
      </form>
    </section>
  );
}

export default StartScreen;
