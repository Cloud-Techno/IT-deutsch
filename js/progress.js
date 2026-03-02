// ==================== PROGRESS ====================
import { data } from './data.js';
import { learnedVocab, readArticles, resetState } from './state.js';
import { renderVocabulary, filterVocabulary } from './vocabulary.js';
import { renderReadings, filterReadings } from './readings.js';

export function updateProgress() {
    const totalItems = data.vocabulary.length + data.readings.length;
    const completedItems = learnedVocab.length + readArticles.length;
    const percent = Math.round((completedItems / totalItems) * 100);

    document.getElementById('globalProgress').style.width = percent + '%';
    document.getElementById('progressPercent').textContent = percent + '%';
}

export function updateStats() {
    animateCounter('statVocab', data.vocabulary.length);
    animateCounter('statReadings', data.readings.length);
}

export function animateCounter(id, target) {
    const el = document.getElementById(id);
    let current = 0;
    const increment = Math.ceil(target / 30);
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        el.textContent = current;
    }, 30);
}

export function resetProgress() {
    if (confirm('Are you sure you want to reset all progress?')) {
        resetState();
        updateProgress();
        renderVocabulary(filterVocabulary());
        renderReadings(filterReadings());
    }
}
