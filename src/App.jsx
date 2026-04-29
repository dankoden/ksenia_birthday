import { useEffect, useMemo, useState } from 'react';
import { questions } from './data/questions';
import StartScreen from './components/StartScreen';
import TelegramInfoScreen from './components/TelegramInfoScreen';
import QuizScreen from './components/QuizScreen';
import ResultScreen from './components/ResultScreen';
import MagicBackground from './components/MagicBackground';

const TELEGRAM_TEXT = 'Ксенія отримає ваші відповіді в Telegram 💌';

const sendQuizResultToTelegram = async (payload) => {
  try {
    const response = await fetch('/api/telegram', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Помилка відправки в Telegram:', errorText);
      return;
    }

    const result = await response.json();
    console.log('Відправлено в Telegram:', result);
  } catch (error) {
    console.error('Помилка запиту до /api/telegram:', error);
  }
};

function App() {
  const [screen, setScreen] = useState('start');
  const [guestName, setGuestName] = useState('');
  const [typedText, setTypedText] = useState('');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [isWrongFlash, setIsWrongFlash] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [error, setError] = useState('');

  const currentQuestion = useMemo(() => questions[questionIndex], [questionIndex]);

  useEffect(() => {
    if (screen !== 'telegram') return;
    let index = 0;
    setTypedText('');
    const intervalId = setInterval(() => {
      index += 1;
      setTypedText(TELEGRAM_TEXT.slice(0, index));
      if (index >= TELEGRAM_TEXT.length) {
        clearInterval(intervalId);
      }
    }, 42);

    return () => clearInterval(intervalId);
  }, [screen]);

  const startAdventure = () => {
    if (!guestName.trim()) {
      setError('Будь ласка, введіть ім’я ✨');
      return;
    }
    setError('');
    setScreen('telegram');
  };

  const handleSelectAnswer = (optionText) => {
    if (showResult) return;

    const correct = optionText === currentQuestion.correctAnswer;
    setSelectedAnswer(optionText);
    setShowResult(true);
    setIsCorrect(correct);
    setIsWrongFlash(!correct);

    const answerRecord = {
      questionId: currentQuestion.id,
      question: currentQuestion.question,
      selectedAnswer: optionText,
      correctAnswer: currentQuestion.correctAnswer,
      isCorrect: correct
    };

    setAnswers((prev) => [...prev, answerRecord]);
    if (correct) setScore((prev) => prev + 1);

    window.setTimeout(() => {
      setIsTransitioning(true);
    }, 450);

    window.setTimeout(() => {
      const isLast = questionIndex >= questions.length - 1;
      if (isLast) {
        const finalScore = correct ? score + 1 : score;
        const finalAnswers = [...answers, answerRecord];
        const finalPayload = {
          guestName: guestName.trim(),
          score: finalScore,
          total: questions.length,
          answers: finalAnswers
        };
        console.log(finalPayload);
        void sendQuizResultToTelegram(finalPayload);
        setScreen('result');
      } else {
        setQuestionIndex((prev) => prev + 1);
        setSelectedAnswer('');
        setShowResult(false);
        setIsCorrect(false);
        setIsWrongFlash(false);
        setIsTransitioning(false);
      }
    }, 1200);
  };

  const restartQuiz = () => {
    setScreen('start');
    setQuestionIndex(0);
    setScore(0);
    setAnswers([]);
    setSelectedAnswer('');
    setShowResult(false);
    setIsCorrect(false);
    setIsWrongFlash(false);
    setIsTransitioning(false);
    setTypedText('');
  };

  return (
    <main className="app-shell">
      <MagicBackground variant={screen === 'quiz' ? currentQuestion.theme : screen} />

      {screen === 'start' && (
        <>
          <StartScreen
            guestName={guestName}
            setGuestName={setGuestName}
            onStart={startAdventure}
          />
          {error && <p className="inline-error" role="alert">{error}</p>}
        </>
      )}

      {screen === 'telegram' && (
        <TelegramInfoScreen typedText={typedText} onContinue={() => setScreen('quiz')} />
      )}

      {screen === 'quiz' && currentQuestion && (
        <QuizScreen
          question={currentQuestion}
          questionIndex={questionIndex}
          totalQuestions={questions.length}
          score={score}
          selectedAnswer={selectedAnswer}
          showResult={showResult}
          isCorrect={isCorrect}
          isWrongFlash={isWrongFlash}
          isTransitioning={isTransitioning}
          onSelectAnswer={handleSelectAnswer}
        />
      )}

      {screen === 'result' && (
        <ResultScreen
          guestName={guestName.trim()}
          score={score}
          total={questions.length}
          onRestart={restartQuiz}
        />
      )}
    </main>
  );
}

export default App;
