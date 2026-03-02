// ==================== VOCABULARY ====================
import { data } from './data.js';
import {
    currentCategory, setCurrentCategory,
    learnedVocab, addLearnedVocab
} from './state.js';
import { updateProgress } from './progress.js';

export function initVocabulary() {
    renderVocabulary(data.vocabulary);

    // Category filters
    document.querySelectorAll('[data-category]').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('[data-category]').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            setCurrentCategory(btn.dataset.category);
            renderVocabulary(filterVocabulary());
        });
    });

    // Search
    document.getElementById('vocabSearch').addEventListener('input', () => {
        renderVocabulary(filterVocabulary());
    });
}

export function filterVocabulary() {
    const searchTerm = document.getElementById('vocabSearch').value.toLowerCase();
    return data.vocabulary.filter(vocab => {
        const matchesCategory = currentCategory === 'all' || vocab.category === currentCategory;
        const matchesSearch = vocab.english.toLowerCase().includes(searchTerm) ||
            vocab.german.toLowerCase().includes(searchTerm);
        return matchesCategory && matchesSearch;
    });
}

export function renderVocabulary(vocabList) {
    const grid = document.getElementById('vocabGrid');
    grid.innerHTML = vocabList.map(vocab => `
        <div class="vocab-card reveal visible" data-id="${vocab.id}" onclick="flipCard(this, ${vocab.id})">
            <div class="vocab-card-inner">
                <div class="vocab-front">
                    <span class="text-xs uppercase tracking-wider text-[var(--accent-cyan)] mb-2">${vocab.category}</span>
                    <span class="text-xl font-semibold">${vocab.english}</span>
                    <span class="text-sm text-[var(--text-muted)] mt-4">Click to reveal</span>
                </div>
                <div class="vocab-back">
                    <span class="text-xl font-semibold text-[var(--accent-green)]">${vocab.german}</span>
                    <span class="text-sm text-[var(--text-secondary)] mt-3 text-center">${vocab.exampleDe}</span>
                    ${learnedVocab.includes(vocab.id) ? '<span class="absolute top-2 right-2 text-[var(--accent-green)]">✓</span>' : ''}
                </div>
            </div>
        </div>
    `).join('');
}

export function flipCard(card, id) {
    card.classList.toggle('flipped');

    if (card.classList.contains('flipped') && !learnedVocab.includes(id)) {
        addLearnedVocab(id);
        updateProgress();
    }
}
