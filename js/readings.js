// ==================== READINGS ====================
import { data } from './data.js';
import {
    currentReadingCategory, setCurrentReadingCategory,
    readArticles, addReadArticle
} from './state.js';
import { updateProgress } from './progress.js';

export function initReadings() {
    renderReadings(data.readings);

    document.querySelectorAll('[data-reading-category]').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('[data-reading-category]').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            setCurrentReadingCategory(btn.dataset.readingCategory);
            renderReadings(filterReadings());
        });
    });
}

export function filterReadings() {
    return data.readings.filter(reading =>
        currentReadingCategory === 'all' || reading.category === currentReadingCategory
    );
}

export function renderReadings(readings) {
    const list = document.getElementById('readingList');
    list.innerHTML = readings.map(reading => `
        <div class="reveal visible card p-6 cursor-pointer" onclick="openReading(${reading.id})">
            <div class="flex items-start justify-between gap-4">
                <div class="flex-1">
                    <div class="flex items-center gap-3 mb-3">
                        <span class="px-3 py-1 rounded-full text-xs font-medium bg-[var(--glow-green)] text-[var(--accent-green)]">${reading.category}</span>
                        <span class="text-sm text-[var(--text-muted)]">${reading.difficulty}</span>
                        <span class="text-sm text-[var(--text-muted)]">${reading.readTime}</span>
                        ${readArticles.includes(reading.id) ? '<span class="text-[var(--accent-green)]">✓ Read</span>' : ''}
                    </div>
                    <h3 class="text-xl font-semibold mb-2">${reading.title}</h3>
                    <p class="text-[var(--text-secondary)] text-sm">${reading.germanTitle}</p>
                    <p class="text-[var(--text-muted)] text-sm mt-2">${reading.vocabulary.length} key vocabulary terms</p>
                </div>
                <svg class="w-6 h-6 text-[var(--text-muted)] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                </svg>
            </div>
        </div>
    `).join('');
}

export function openReading(id) {
    const reading = data.readings.find(r => r.id === id);
    if (!reading) return;

    addReadArticle(id);
    updateProgress();

    // Create highlighted text
    let highlightedText = reading.germanText;
    reading.vocabulary.forEach(vocab => {
        const regex = new RegExp(`(${vocab.german.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
        highlightedText = highlightedText.replace(regex, `<span class="highlight" data-english="${vocab.english}">$1</span>`);
    });

    document.getElementById('modalTitle').textContent = `${reading.title} - ${reading.germanTitle}`;
    document.getElementById('modalContent').innerHTML = `
        <div class="mb-6">
            <h4 class="text-sm uppercase tracking-wider text-[var(--accent-cyan)] mb-3">Key Vocabulary</h4>
            <div class="flex flex-wrap gap-2">
                ${reading.vocabulary.map(v => `
                    <span class="px-3 py-1 bg-[var(--bg-elevated)] rounded-full text-sm">
                        <span class="text-[var(--accent-green)]">${v.german}</span>
                        <span class="text-[var(--text-muted)]"> - ${v.english}</span>
                    </span>
                `).join('')}
            </div>
        </div>
        
        <div class="mb-6">
            <h4 class="text-sm uppercase tracking-wider text-[var(--accent-cyan)] mb-3">German Text</h4>
            <div class="terminal">
                <div class="terminal-header">
                    <div class="terminal-dot bg-red-500"></div>
                    <div class="terminal-dot bg-yellow-500"></div>
                    <div class="terminal-dot bg-green-500"></div>
                    <span class="ml-2 text-sm text-[var(--text-muted)]">${reading.germanTitle}</span>
                </div>
                <div class="terminal-body reading-text text-[var(--text-primary)]">
                    ${highlightedText.split('\n').map(p => `<p class="mb-4">${p}</p>`).join('')}
                </div>
            </div>
        </div>
        
        <div>
            <h4 class="text-sm uppercase tracking-wider text-[var(--accent-cyan)] mb-3">English Translation</h4>
            <div class="text-[var(--text-secondary)] leading-relaxed">
                ${reading.englishTranslation.split('\n').map(p => `<p class="mb-4">${p}</p>`).join('')}
            </div>
        </div>
    `;

    document.getElementById('readingModal').classList.add('active');

    // Add tooltip listeners
    document.querySelectorAll('.highlight').forEach(el => {
        el.addEventListener('mouseenter', showTooltip);
        el.addEventListener('mouseleave', hideTooltip);
    });

    renderReadings(filterReadings());
}

export function closeModal() {
    document.getElementById('readingModal').classList.remove('active');
}

export function showTooltip(e) {
    const tooltip = document.getElementById('tooltip');
    const english = e.target.dataset.english;
    tooltip.textContent = english;
    tooltip.style.left = e.pageX + 10 + 'px';
    tooltip.style.top = e.pageY + 10 + 'px';
    tooltip.classList.add('visible');
}

export function hideTooltip() {
    document.getElementById('tooltip').classList.remove('visible');
}
