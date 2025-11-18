// Survey Questions and Bucket Mappings Data
const surveyData = [
    {
        id: 1,
        question: "Has your expected timeline for needing this money changed since our last review?",
        answers: [
            { text: "Yes, I need it sooner than expected", bucket: "urgent", reasoning: "Timeline shortened means you need to reduce portfolio risk immediately to protect capital that's needed sooner than planned. This is urgent." },
            { text: "Yes, I can wait longer than expected", bucket: "plan", reasoning: "Timeline extended is good news - allows for more growth potential. Update financial plan to reflect new timeline." },
            { text: "No, my timeline hasn't changed", bucket: "none", reasoning: "Timeline is on track - no action needed." },
            { text: "I'm not sure", bucket: "plan", reasoning: "Uncertainty about timeline needs clarification conversation to update plan appropriately." }
        ]
    },
    {
        id: 2,
        question: "Has there been any significant change in your financial capacity to handle investment losses since we last reviewed your plan?",
        answers: [
            { text: "Yes, my capacity has decreased", bucket: "urgent", reasoning: "Decreased capacity (job loss, major expense, reduced income) means portfolio risk may need immediate reduction to match new financial reality." },
            { text: "No significant change", bucket: "none", reasoning: "Capacity unchanged - portfolio risk level remains appropriate." },
            { text: "Yes, my capacity has increased", bucket: "plan", reasoning: "Increased capacity (inheritance, bonus, debt paid off) is good news - update plan to reflect improved financial situation." }
        ]
    },
    {
        id: 3,
        question: "What is the maximum one-year portfolio decline you could tolerate before wanting to make changes to your investment strategy?",
        answers: [
            { text: "Less than 10% (very low tolerance)", bucket: "urgent", reasoning: "Very low loss tolerance suggests portfolio may be too aggressive. Needs immediate review to reduce risk." },
            { text: "10-20% (moderate tolerance)", bucket: "none", reasoning: "Moderate tolerance - appropriate for balanced portfolios." },
            { text: "More than 20% (high tolerance)", bucket: "none", reasoning: "High tolerance - comfortable with growth-oriented portfolios." },
            { text: "I'm in this for the long haul - short-term losses don't concern me", bucket: "none", reasoning: "Excellent long-term perspective - no concerns about portfolio risk." }
        ]
    },
    {
        id: 4,
        question: "If your portfolio declined 25% in a single year, what would you most likely do?",
        answers: [
            { text: "I would want to reduce my risk exposure", bucket: "review", reasoning: "Would sell during downturn - indicates possible portfolio mismatch. Needs review to determine if portfolio is too aggressive." },
            { text: "I would hold steady and wait for recovery", bucket: "none", reasoning: "Perfect answer - demonstrates discipline and long-term thinking." },
            { text: "I would buy more to take advantage of lower prices", bucket: "none", reasoning: "Excellent contrarian mindset - comfortable with volatility." }
        ]
    },
    {
        id: 5,
        question: "If the value of your portfolio decreases, up to what time frame are you comfortable waiting for it to regain its previous value?",
        answers: [
            { text: "Less than 3 years (very low patience)", bucket: "urgent", reasoning: "Very low patience for recovery suggests portfolio may be too aggressive. Needs immediate review." },
            { text: "3-5 years (moderate patience)", bucket: "none", reasoning: "Moderate patience - appropriate for balanced approach." },
            { text: "More than 5 years (high patience)", bucket: "none", reasoning: "High patience - comfortable with long-term growth strategy." },
            { text: "I haven't thought about this", bucket: "none", reasoning: "Needs education but not urgent - can discuss at next regular review." }
        ]
    },
    {
        id: 6,
        question: "Have your long-term financial goals changed since we last reviewed your plan?",
        answers: [
            { text: "Yes, my goals have become more ambitious", bucket: "plan", reasoning: "More ambitious goals may require adjusting savings rates or investment strategy. Update plan." },
            { text: "Yes, my goals have become more modest", bucket: "plan", reasoning: "More modest goals may allow for reduced risk or lower savings requirements. Update plan." },
            { text: "Yes, my goals haven't changed", bucket: "none", reasoning: "Goals on track - no action needed." },
            { text: "I'm not sure - I'd like to revisit them", bucket: "plan", reasoning: "Goal uncertainty needs planning conversation to clarify objectives and update strategy." }
        ]
    },
    {
        id: 7,
        question: "When the next market downturn occurs, how comfortable do you expect to be staying invested in your current portfolio?",
        answers: [
            { text: "Uncomfortable - I would want to discuss my concerns", bucket: "review", reasoning: "Discomfort with downturns indicates possible anxiety or portfolio mismatch. Needs review." },
            { text: "Neutral - I'm not sure how I would feel", bucket: "none", reasoning: "Neutral response - monitor but not urgent." },
            { text: "Comfortable - I trust the long-term plan", bucket: "none", reasoning: "Perfect answer - demonstrates confidence in strategy." }
        ]
    },
    {
        id: 8,
        question: "How often do you check your portfolio performance?",
        answers: [
            { text: "Daily/Weekly", bucket: "review", reasoning: "Frequent checking often indicates anxiety. Needs review to determine if portfolio matches true risk tolerance." },
            { text: "Monthly/Quarterly", bucket: "none", reasoning: "Healthy monitoring frequency - shows engagement without obsession." },
            { text: "Semi-annually/Annually", bucket: "none", reasoning: "Low monitoring frequency - demonstrates long-term focus." },
            { text: "I don't check it", bucket: "none", reasoning: "Complete trust in strategy - no concerns." }
        ]
    },
    {
        id: 9,
        question: "Has there been any significant change in your financial situation since our last review?",
        answers: [
            { text: "Significant decrease in income or capacity", bucket: "urgent", reasoning: "Major income/capacity decrease requires immediate plan adjustment and possible risk reduction." },
            { text: "Moderate decrease in income or capacity", bucket: "urgent", reasoning: "Moderate income decrease needs prompt review to adjust plan and possibly reduce risk." },
            { text: "No significant change", bucket: "none", reasoning: "Financial situation stable - no action needed." },
            { text: "Moderate increase in income or capacity", bucket: "plan", reasoning: "Income increase is good news - update plan to optimize increased capacity." },
            { text: "Significant increase in income or capacity", bucket: "plan", reasoning: "Major income increase - excellent news. Update plan to maximize opportunity." },
            { text: "Major expense or life event", bucket: "plan", reasoning: "Major life events (home purchase, education, etc.) require plan updates to accommodate new circumstances." }
        ]
    },
    {
        id: 10,
        question: "Is there anything about your current investment strategy that you'd like to reconsider or discuss?",
        answers: [
            { text: "Yes, I have concerns about my current strategy", bucket: "urgent", reasoning: "Active concerns about strategy need immediate attention. Schedule meeting ASAP." },
            { text: "Yes, I'd like to explore different options", bucket: "urgent", reasoning: "Desire to change strategy indicates dissatisfaction. Needs prompt discussion." },
            { text: "I'm not sure - I'd like your guidance", bucket: "plan", reasoning: "Uncertainty needs conversation but not urgent. Can discuss at next review." },
            { text: "No, I'm satisfied with the current strategy", bucket: "none", reasoning: "Perfect answer - client is confident and satisfied." }
        ]
    }
];

// Bucket options for dropdowns
const bucketOptions = [
    { value: "urgent", label: "🔴 Urgent - Schedule Meeting", color: "#c62828" },
    { value: "review", label: "🟡 Review Recommended", color: "#e65100" },
    { value: "plan", label: "🟢 Plan Update", color: "#2e7d32" },
    { value: "none", label: "✅ No Action Needed", color: "#666" }
];

// State management
let userChoices = {};
let reviewedQuestions = new Set();

// Initialize the application
function init() {
    renderAccordion();
    updateProgress();
}

// Render the accordion
function renderAccordion() {
    const container = document.getElementById('accordion-container');
    container.innerHTML = '';
    
    surveyData.forEach((item, index) => {
        const accordionItem = createAccordionItem(item, index);
        container.appendChild(accordionItem);
    });
}

// Create a single accordion item
function createAccordionItem(item, index) {
    const div = document.createElement('div');
    div.className = 'accordion-item';
    div.dataset.questionId = item.id;
    
    // Header
    const header = document.createElement('div');
    header.className = 'accordion-header';
    header.onclick = () => toggleAccordion(item.id);
    
    const title = document.createElement('div');
    title.className = 'accordion-title';
    title.innerHTML = `
        <h3>Question ${item.id}</h3>
        <p>${item.question}</p>
    `;
    
    const indicators = document.createElement('div');
    indicators.className = 'accordion-indicators';
    indicators.id = `indicators-${item.id}`;
    
    const icon = document.createElement('div');
    icon.className = 'accordion-icon';
    icon.innerHTML = `
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
    `;
    
    header.appendChild(title);
    header.appendChild(indicators);
    header.appendChild(icon);
    
    // Content
    const content = document.createElement('div');
    content.className = 'accordion-content';
    content.id = `content-${item.id}`;
    
    const questionSection = document.createElement('div');
    questionSection.className = 'question-section';
    questionSection.innerHTML = `
        <h4>Client Survey Question</h4>
        <div class="question-text">${item.question}</div>
        <div class="answer-options">
            <p><strong>Answer options clients will see:</strong></p>
            <ul>
                ${item.answers.map(a => `<li>${a.text}</li>`).join('')}
            </ul>
        </div>
    `;
    
    const mappingsSection = document.createElement('div');
    mappingsSection.className = 'bucket-mappings';
    mappingsSection.innerHTML = '<h4>Bucket Mappings</h4>';
    
    item.answers.forEach((answer, answerIndex) => {
        const mappingItem = createMappingItem(item.id, answerIndex, answer);
        mappingsSection.appendChild(mappingItem);
    });
    
    content.appendChild(questionSection);
    content.appendChild(mappingsSection);
    
    div.appendChild(header);
    div.appendChild(content);
    
    return div;
}

// Create a mapping item for an answer
function createMappingItem(questionId, answerIndex, answer) {
    const div = document.createElement('div');
    div.className = 'bucket-mapping-item';
    
    const answerLabel = document.createElement('span');
    answerLabel.className = 'answer-label';
    answerLabel.textContent = `"${answer.text}"`;
    
    const recommendationRow = document.createElement('div');
    recommendationRow.className = 'recommendation-row';
    
    const recommendationText = document.createElement('span');
    recommendationText.className = 'recommendation-text';
    recommendationText.textContent = 'Our recommendation:';
    
    const badge = document.createElement('span');
    badge.className = `recommendation-badge badge-${answer.bucket}`;
    badge.textContent = bucketOptions.find(b => b.value === answer.bucket).label;
    
    recommendationRow.appendChild(recommendationText);
    recommendationRow.appendChild(badge);
    
    const dropdownRow = document.createElement('div');
    dropdownRow.className = 'dropdown-row';
    
    const dropdownLabel = document.createElement('span');
    dropdownLabel.className = 'dropdown-label';
    dropdownLabel.textContent = 'Your choice:';
    
    const dropdown = document.createElement('select');
    dropdown.className = 'dropdown';
    dropdown.dataset.questionId = questionId;
    dropdown.dataset.answerIndex = answerIndex;
    dropdown.dataset.original = answer.bucket;
    
    bucketOptions.forEach(option => {
        const opt = document.createElement('option');
        opt.value = option.value;
        opt.textContent = option.label;
        if (option.value === answer.bucket) {
            opt.selected = true;
        }
        dropdown.appendChild(opt);
    });
    
    dropdown.onchange = () => handleDropdownChange(questionId, answerIndex, dropdown);
    
    dropdownRow.appendChild(dropdownLabel);
    dropdownRow.appendChild(dropdown);
    
    const reasoning = document.createElement('div');
    reasoning.className = 'reasoning';
    reasoning.innerHTML = `<strong>Why:</strong> ${answer.reasoning}`;
    
    div.appendChild(answerLabel);
    div.appendChild(recommendationRow);
    div.appendChild(dropdownRow);
    div.appendChild(reasoning);
    
    return div;
}

// Toggle accordion open/close
function toggleAccordion(questionId) {
    const content = document.getElementById(`content-${questionId}`);
    const header = content.previousElementSibling;
    const icon = header.querySelector('.accordion-icon');
    
    const isOpen = content.classList.contains('active');
    
    if (isOpen) {
        content.classList.remove('active');
        header.classList.remove('active');
        icon.classList.remove('rotated');
    } else {
        content.classList.add('active');
        header.classList.add('active');
        icon.classList.add('rotated');
        
        // Mark as reviewed
        if (!reviewedQuestions.has(questionId)) {
            reviewedQuestions.add(questionId);
            updateIndicators(questionId);
            updateProgress();
        }
    }
}

// Handle dropdown change
function handleDropdownChange(questionId, answerIndex, dropdown) {
    const original = dropdown.dataset.original;
    const newValue = dropdown.value;
    
    const key = `${questionId}-${answerIndex}`;
    
    if (newValue !== original) {
        userChoices[key] = newValue;
        dropdown.classList.add('changed');
    } else {
        delete userChoices[key];
        dropdown.classList.remove('changed');
    }
    
    updateIndicators(questionId);
    updateProgress();
    updateReviewSection();
}

// Update indicators for a question
function updateIndicators(questionId) {
    const indicators = document.getElementById(`indicators-${questionId}`);
    indicators.innerHTML = '';
    
    // Check if any answers in this question have been changed
    const hasChanges = Object.keys(userChoices).some(key => key.startsWith(`${questionId}-`));
    
    if (hasChanges) {
        const changedIndicator = document.createElement('span');
        changedIndicator.className = 'indicator indicator-changed';
        changedIndicator.textContent = 'Changed';
        indicators.appendChild(changedIndicator);
    }
    
    if (reviewedQuestions.has(questionId)) {
        const reviewedIndicator = document.createElement('span');
        reviewedIndicator.className = 'indicator indicator-reviewed';
        reviewedIndicator.textContent = 'Reviewed';
        indicators.appendChild(reviewedIndicator);
    }
}

// Update progress counters
function updateProgress() {
    document.getElementById('progress-count').textContent = reviewedQuestions.size;
    document.getElementById('changes-count').textContent = Object.keys(userChoices).length;
}

// Update review section
function updateReviewSection() {
    const reviewSection = document.getElementById('review-section');
    const reviewList = document.getElementById('review-list');
    
    if (Object.keys(userChoices).length === 0) {
        reviewSection.style.display = 'none';
        return;
    }
    
    reviewSection.style.display = 'block';
    reviewList.innerHTML = '';
    
    Object.keys(userChoices).forEach(key => {
        const [questionId, answerIndex] = key.split('-').map(Number);
        const question = surveyData.find(q => q.id === questionId);
        const answer = question.answers[answerIndex];
        const newBucket = userChoices[key];
        const originalBucket = answer.bucket;
        
        const li = document.createElement('li');
        li.innerHTML = `
            <strong>Question ${questionId}:</strong> ${question.question}<br>
            <strong>Answer:</strong> "${answer.text}"<br>
            <span>Changed from: <strong>${bucketOptions.find(b => b.value === originalBucket).label}</strong></span><br>
            <span>Changed to: <strong>${bucketOptions.find(b => b.value === newBucket).label}</strong></span>
        `;
        reviewList.appendChild(li);
    });
}

// Handle submit
document.getElementById('submit-button').onclick = function() {
    // Build configuration object
    const configuration = {
        timestamp: new Date().toISOString(),
        totalQuestions: surveyData.length,
        questionsReviewed: reviewedQuestions.size,
        changesMade: Object.keys(userChoices).length,
        mappings: surveyData.map(question => {
            return {
                questionId: question.id,
                question: question.question,
                answers: question.answers.map((answer, index) => {
                    const key = `${question.id}-${index}`;
                    const chosenBucket = userChoices[key] || answer.bucket;
                    return {
                        answer: answer.text,
                        originalBucket: answer.bucket,
                        chosenBucket: chosenBucket,
                        changed: userChoices[key] !== undefined
                    };
                })
            };
        })
    };
    
    // Convert to JSON and download
    const dataStr = JSON.stringify(configuration, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'bucket-configuration.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    alert('Configuration submitted! Your choices have been downloaded as bucket-configuration.json');
};

// Initialize on page load
init();
