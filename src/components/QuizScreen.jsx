import AnswerCard from './AnswerCard';
import ProgressBar from './ProgressBar';
import Confetti from './Confetti';

function QuizScreen({
  question,
  questionIndex,
  totalQuestions,
  score,
  selectedAnswer,
  showResult,
  isCorrect,
  isWrongFlash,
  isTransitioning,
  onSelectAnswer
}) {
  return (
    <section className={`screen screen-quiz glass-card theme-${question.theme} ${isWrongFlash ? 'wrong-flash' : ''} ${isTransitioning ? 'question-leave' : 'question-enter'}`}>
      <ProgressBar current={questionIndex + 1} total={totalQuestions} score={score} />

      <div className="question-badge">{question.icon} Питання {questionIndex + 1} з {totalQuestions}</div>
      <h2>{question.question}</h2>

      <div className="question-icons" aria-hidden="true">
        <span>🎉</span><span>🎂</span><span>🎁</span><span>🥳</span>
      </div>

      <div className="answer-grid">
        {question.options.map((option) => (
          <AnswerCard
            key={option.text}
            option={option}
            isSelected={selectedAnswer === option.text}
            isCorrect={question.correctAnswer === option.text}
            showResult={showResult}
            disabled={showResult}
            onSelect={onSelectAnswer}
          />
        ))}
      </div>

      <Confetti active={showResult && isCorrect} fullScreen burst />
    </section>
  );
}

export default QuizScreen;
