// ==================== STATE ====================
import { data } from './data.js';

// Filter state
export let currentCategory = 'all';
export let currentReadingCategory = 'all';

export function setCurrentCategory(val) { currentCategory = val; }
export function setCurrentReadingCategory(val) { currentReadingCategory = val; }

// Persisted state
export let learnedVocab = JSON.parse(localStorage.getItem('learnedVocab') || '[]');
export let readArticles = JSON.parse(localStorage.getItem('readArticles') || '[]');

export function addLearnedVocab(id) {
    if (!learnedVocab.includes(id)) {
        learnedVocab.push(id);
        localStorage.setItem('learnedVocab', JSON.stringify(learnedVocab));
    }
}

export function addReadArticle(id) {
    if (!readArticles.includes(id)) {
        readArticles.push(id);
        localStorage.setItem('readArticles', JSON.stringify(readArticles));
    }
}

export function resetState() {
    learnedVocab = [];
    readArticles = [];
    localStorage.removeItem('learnedVocab');
    localStorage.removeItem('readArticles');
}

// Quiz state
export let quizQuestions = [];
export let currentQuestionIndex = 0;
export let quizScore = 0;
export let answeredCurrent = false;

export function setQuizQuestions(q) { quizQuestions = q; }
export function setCurrentQuestionIndex(i) { currentQuestionIndex = i; }
export function incrementCurrentQuestionIndex() { currentQuestionIndex++; }
export function setQuizScore(s) { quizScore = s; }
export function incrementQuizScore() { quizScore++; }
export function setAnsweredCurrent(val) { answeredCurrent = val; }
