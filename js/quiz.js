// ==================== QUIZ ====================
import { data } from './data.js';
import {
    quizQuestions, setQuizQuestions,
    currentQuestionIndex, setCurrentQuestionIndex, incrementCurrentQuestionIndex,
    quizScore, setQuizScore, incrementQuizScore,
    answeredCurrent, setAnsweredCurrent
} from './state.js';

export function initQuiz() {
    startQuiz();
}

export function startQuiz() {
    const shuffled = [...data.vocabulary].sort(() => Math.random() - 0.5);
    setQuizQuestions(shuffled.slice(0, 10));
    setCurrentQuestionIndex(0);
    setQuizScore(0);
    setAnsweredCurrent(false);

    document.getElementById('quizContainer').classList.remove('hidden');
    document.getElementById('quizComplete').classList.add('hidden');
    updateQuizDisplay();
}

export function updateQuizDisplay() {
    const question = quizQuestions[currentQuestionIndex];
    document.getElementById('currentQuestion').textContent = currentQuestionIndex + 1;
    document.getElementById('totalQuestions').textContent = quizQuestions.length;
    document.getElementById('score').textContent = quizScore;
    document.getElementById('quizProgress').style.width =
        ((currentQuestionIndex + 1) / quizQuestions.length * 100) + '%';

    // Generate options
    const correctAnswer = question.german;
    const otherOptions = data.vocabulary
        .filter(v => v.id !== question.id)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
        .map(v => v.german);

    const options = [correctAnswer, ...otherOptions].sort(() => Math.random() - 0.5);

    document.getElementById('questionText').textContent =
        `What is the German translation for "${question.english}"?`;
    document.getElementById('answersContainer').innerHTML = options.map(opt => `
        <button class="w-full text-left p-4 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] hover:border-[var(--accent-cyan)] transition-colors answer-btn" onclick="selectAnswer(this, '${opt}', '${correctAnswer}')">
            ${opt}
        </button>
    `).join('');

    document.getElementById('feedbackArea').classList.add('hidden');
    document.getElementById('nextBtn').style.display = 'none';
    setAnsweredCurrent(false);
}

export function selectAnswer(btn, selected, correct) {
    if (answeredCurrent) return;
    setAnsweredCurrent(true);

    const isCorrect = selected === correct;
    if (isCorrect) incrementQuizScore();

    // Update button styles
    document.querySelectorAll('.answer-btn').forEach(b => {
        b.disabled = true;
        if (b.textContent.trim() === correct) {
            b.classList.add('border-[var(--accent-green)]', 'bg-[var(--glow-green)]');
        } else if (b === btn && !isCorrect) {
            b.classList.add('border-[var(--accent-orange)]', 'bg-[rgba(255,107,53,0.15)]');
        }
    });

    // Show feedback
    const feedbackArea = document.getElementById('feedbackArea');
    feedbackArea.classList.remove('hidden');
    feedbackArea.className = `mb-6 p-4 rounded-lg ${isCorrect
        ? 'bg-[var(--glow-green)] text-[var(--accent-green)]'
        : 'bg-[rgba(255,107,53,0.15)] text-[var(--accent-orange)]'}`;
    document.getElementById('feedbackText').textContent = isCorrect
        ? 'Correct! Well done.'
        : `Incorrect. The correct answer is: ${correct}`;

    document.getElementById('nextBtn').style.display = 'block';
    document.getElementById('score').textContent = quizScore;
}

export function skipQuestion() {
    nextQuestion();
}

export function nextQuestion() {
    incrementCurrentQuestionIndex();
    if (currentQuestionIndex >= quizQuestions.length) {
        showQuizComplete();
    } else {
        updateQuizDisplay();
    }
}

export function showQuizComplete() {
    document.getElementById('quizContainer').classList.add('hidden');
    document.getElementById('quizComplete').classList.remove('hidden');
    document.getElementById('finalScore').textContent = quizScore;
    document.getElementById('finalTotal').textContent = quizQuestions.length;
}
