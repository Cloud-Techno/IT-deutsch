// ==================== MAIN ====================
// Entry point — imports all modules and initializes the app

import { initNavigation, switchTab } from './navigation.js';
import { initVocabulary, flipCard, filterVocabulary, renderVocabulary } from './vocabulary.js';
import { initReadings, openReading, closeModal, filterReadings, renderReadings } from './readings.js';
import { initQuiz, startQuiz, selectAnswer, skipQuestion, nextQuestion } from './quiz.js';
import { initRevealAnimations } from './animations.js';
import { updateProgress, updateStats, resetProgress } from './progress.js';

// ── Expose functions used in HTML onclick="" attributes ──────────────────────
window.switchTab = switchTab;
window.flipCard = flipCard;
window.openReading = openReading;
window.closeModal = closeModal;
window.selectAnswer = selectAnswer;
window.skipQuestion = skipQuestion;
window.nextQuestion = nextQuestion;
window.startQuiz = startQuiz;
window.resetProgress = resetProgress;

// ── Bootstrap ────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initVocabulary();
    initReadings();
    initQuiz();
    initRevealAnimations();
    updateProgress();
    updateStats();
});

// ── Global event listeners ───────────────────────────────────────────────────

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

// Close modal on backdrop click
document.getElementById('readingModal').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeModal();
});
