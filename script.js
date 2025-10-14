
    const LANGUAGES = {
    ru: {
    title: "💪 Калькулятор жима",
    exercise: "Упражнение",
    weight: "Вес (кг)",
    reps: "Повторения",
    formula: "Формула",
    calcBtn: "Рассчитать",
    resetBtn: "Сброс",
    shareBtn: "📤 Поделиться",
    toggleTips: "Показать советы",
    hideTips: "Скрыть советы",
    comparisonTitle: "Сравнение формул",
    thFormula: "Формула",
    th1RM: "1RM (кг)",
    historyTitle: "История расчётов:",
    clearHistoryBtn: "Очистить историю",
    confirmClear: "Удалить всю историю расчётов?",
    alertInvalid: "Введите корректные данные (повторения: 1–15)!",
    alertCalcFail: "Невозможно рассчитать 1RM для этих данных.",
    clipboardSuccess: "Результат скопирован в буфер обмена!",
    clipboardFail: "Не удалось скопировать. Попробуйте вручную.",
    feedback: {
    beginner: "Начни с базовых упражнений — главное техника!",
    goodStart: "Хорошее начало 💪 держи темп!",
    progressing: "Ты уже уверенно прогрессируешь 🔥",
    elite: "Элитный уровень! Поддерживай форму и восстановление."
},
    exercises: {
    bench: "Жим лёжа",
    squat: "Приседания",
    deadlift: "Становая тяга"
},
    placeholders: {
    weight: "например, 100",
    reps: "например, 8"
}
},
    en: {
    title: "💪 1RM Calculator",
    exercise: "Exercise",
    weight: "Weight (kg)",
    reps: "Reps",
    formula: "Formula",
    calcBtn: "Calculate",
    resetBtn: "Reset",
    shareBtn: "📤 Share",
    toggleTips: "Show Tips",
    hideTips: "Hide Tips",
    comparisonTitle: "Formula Comparison",
    thFormula: "Formula",
    th1RM: "1RM (kg)",
    historyTitle: "Calculation History:",
    clearHistoryBtn: "Clear History",
    confirmClear: "Delete all calculation history?",
    alertInvalid: "Enter valid data (reps: 1–15)!",
    alertCalcFail: "Unable to calculate 1RM with these inputs.",
    clipboardSuccess: "Result copied to clipboard!",
    clipboardFail: "Failed to copy. Try manually.",
    feedback: {
    beginner: "Start with basics — technique is key!",
    goodStart: "Great start 💪 keep it up!",
    progressing: "You're progressing steadily 🔥",
    elite: "Elite level! Maintain form and recovery."
},
    exercises: {
    bench: "Bench Press",
    squat: "Squats",
    deadlift: "Deadlift"
},
    placeholders: {
    weight: "e.g., 100",
    reps: "e.g., 8"
}
}
};

    const FORMULAS = {
    "Brzycki": (w, r) => r >= 1 ? w * (1 + r / 30) : null,
    "Epley": (w, r) => w * (1 + 0.0333 * r),
    "Lander": (w, r) => (100 * w) / (101.3 - 2.67123 * r),
    "Mayhew": (w, r) => (100 * w) / (52.2 + 41.9 * Math.exp(-0.055 * r)),
    "Wathen": (w, r) => (100 * w) / (48.8 + 53.8 * Math.exp(-0.075 * r))
};

    const LEVEL_THRESHOLDS = {
    bench: { beginner: 60, intermediate: 100 },
    squat: { beginner: 80, intermediate: 140 },
    deadlift: { beginner: 100, intermediate: 180 }
};

    const TIPS = {
    ru: {
    bench: {
    beginner: ["Держи лопатки сведёнными.", "Не поднимай таз с лавки.", "Опускай штангу к нижней части груди."],
    intermediate: ["Работай с паузой в нижней точке.", "Добавь жим гантелей под углом.", "Контролируй негативную фазу."],
    advanced: ["Тренируй lockout с частичными повторениями.", "Используй цепи или резину.", "Анализируй видео своей техники."]
},
    squat: {
    beginner: ["Следи, чтобы колени не заваливались внутрь.", "Грудь вперёд, взгляд прямо.", "Приседай до параллели."],
    intermediate: ["Добавь паузу в нижней точке.", "Тренируй фронтальные приседания.", "Работай с темпом 3-1-1."],
    advanced: ["Используй safety bar.", "Добавь эксцентрические приседы.", "Тренируй выход из «дыры»."]
},
    deadlift: {
    beginner: ["Спина прямая — не округляй поясницу!", "Тянуть штангу близко к ногам.", "Начинай движение с напряжения спины."],
    intermediate: ["Тренируй deficit deadlift.", "Добавь румынскую тягу.", "Работай с хватом без straps."],
    advanced: ["Используй блоки для partial deadlift.", "Тренируй grip strength отдельно.", "Анализируй стартовую позицию."]
}
},
    en: {
    bench: {
    beginner: ["Keep your shoulder blades retracted.", "Don't lift your hips off the bench.", "Lower the bar to lower chest."],
    intermediate: ["Add a pause at the bottom.", "Include incline dumbbell press.", "Control the eccentric phase."],
    advanced: ["Train lockout with partial reps.", "Use chains or bands.", "Analyze your technique on video."]
},
    squat: {
    beginner: ["Keep knees from caving in.", "Chest up, eyes forward.", "Squat to parallel depth."],
    intermediate: ["Add a pause at the bottom.", "Train front squats.", "Use tempo 3-1-1."],
    advanced: ["Use a safety bar.", "Add eccentric squats.", "Train out of the 'hole'."]
},
    deadlift: {
    beginner: ["Keep back straight — no rounding!", "Pull the bar close to your legs.", "Start by engaging your back."],
    intermediate: ["Train deficit deadlifts.", "Add Romanian deadlifts.", "Work on grip without straps."],
    advanced: ["Use blocks for partial deadlifts.", "Train grip strength separately.", "Analyze your starting position."]
}
}
};

    let currentLang = localStorage.getItem('language') || 'ru';
    if (!['ru', 'en'].includes(currentLang)) currentLang = 'ru';

    function updateUI() {
    const t = LANGUAGES[currentLang];

    document.getElementById('title').textContent = t.title;
    document.getElementById('label-exercise').childNodes[0].textContent = t.exercise + ' ';
    document.getElementById('label-weight').childNodes[0].textContent = t.weight + ' ';
    document.getElementById('label-reps').childNodes[0].textContent = t.reps + ' ';
    document.getElementById('label-formula').childNodes[0].textContent = t.formula + ' ';

    document.getElementById('weight').placeholder = t.placeholders.weight;
    document.getElementById('reps').placeholder = t.placeholders.reps;

    const exerciseSelect = document.getElementById('exercise');
    exerciseSelect.options[0].textContent = t.exercises.bench;
    exerciseSelect.options[1].textContent = t.exercises.squat;
    exerciseSelect.options[2].textContent = t.exercises.deadlift;

    document.getElementById('calcBtn').textContent = t.calcBtn;
    document.querySelector('.btn-reset').textContent = t.resetBtn;
    document.getElementById('shareBtn').textContent = t.shareBtn;
    document.getElementById('comparison-title').textContent = t.comparisonTitle;
    document.getElementById('th-formula').textContent = t.thFormula;
    document.getElementById('th-1rm').textContent = t.th1RM;

    const tipsBtn = document.getElementById('toggle-tips');
    if (document.getElementById('tips-list').style.display === 'block') {
    tipsBtn.textContent = t.hideTips;
} else {
    tipsBtn.textContent = t.toggleTips;
}

    document.getElementById('langSelect').value = currentLang;
    document.documentElement.lang = currentLang;
    document.title = t.title;
}

    document.getElementById('calcBtn').addEventListener('click', () => {
    const w = parseFloat(document.getElementById('weight').value);
    const r = parseInt(document.getElementById('reps').value);
    const exercise = document.getElementById('exercise').value;
    const selectedFormula = document.getElementById('formula').value;
    const t = LANGUAGES[currentLang];

    if (!w || !r || r < 1 || r > 15 || isNaN(w) || isNaN(r)) {
    alert(t.alertInvalid);
    return;
}

    const rmValue = FORMULAS[selectedFormula](w, r);
    if (rmValue == null || isNaN(rmValue) || !isFinite(rmValue)) {
    alert(t.alertCalcFail);
    return;
}
    const rm = parseFloat(rmValue.toFixed(1));
    document.getElementById('result').style.display = 'flex';
    document.getElementById('oneRm').textContent = currentLang === 'ru'
    ? `Ваш 1RM: ${rm} кг`
    : `Your 1RM: ${rm} kg`;

    const th = LEVEL_THRESHOLDS[exercise];
    let feedback = '';
    if (rm < th.beginner) feedback = t.feedback.beginner;
    else if (rm < th.intermediate) feedback = t.feedback.goodStart;
    else if (rm < th.intermediate + 50) feedback = t.feedback.progressing;
    else feedback = t.feedback.elite;
    document.getElementById('feedback').textContent = feedback;

    // === Обновление прогресс-блоков с весами (исправлено) ===
    [60, 70, 80, 90].forEach((p, i) => {
    const weight = (rm * p / 100).toFixed(1);
    const bar = document.getElementById(`bar-${p}`);
    const val = document.getElementById(`val-${p}`);

    val.textContent = currentLang === 'ru' ? `${weight} кг` : `${weight} kg`;

    bar.style.transition = 'none';
    bar.style.width = '0%';

    setTimeout(() => {
    bar.style.transition = 'width 1s ease-in-out';
    bar.style.width = p + '%';
}, 10);
});

    const comparisonBody = document.getElementById('comparisonBody');
    comparisonBody.innerHTML = '';
    let allValid = true;
    Object.entries(FORMULAS).forEach(([name, fn]) => {
    let val = fn(w, r);
    if (val == null || isNaN(val) || !isFinite(val)) {
    val = "—";
    allValid = false;
} else {
    val = parseFloat(val.toFixed(1)) + (currentLang === 'ru' ? " кг" : " kg");
}
    const row = document.createElement('tr');
    row.innerHTML = `<td>${name}</td><td>${val}</td>`;
    if (name === selectedFormula && val !== "—") {
    row.style.backgroundColor = 'rgba(255, 215, 0, 0.1)';
    row.style.fontWeight = 'bold';
}
    comparisonBody.appendChild(row);
});
    document.getElementById('formulaComparison').style.display = allValid ? 'block' : 'none';

    let level = 'beginner';
    if (rm >= th.intermediate) level = 'advanced';
    else if (rm >= th.beginner) level = 'intermediate';

    const tipsList = document.getElementById('tips-list');
    tipsList.innerHTML = '';
    const tips = TIPS[currentLang][exercise][level] ||
    (currentLang === 'ru'
    ? ["Отдыхай между подходами 2–3 минуты.", "Пей воду!", "Следи за прогрессией."]
    : ["Rest 2–3 minutes between sets.", "Stay hydrated!", "Track your progress."]
    );
    tips.forEach(tip => {
    const li = document.createElement('li');
    li.textContent = tip;
    tipsList.appendChild(li);
});

    const history = JSON.parse(localStorage.getItem('calcHistory')) || [];
    history.push({
    date: new Date().toLocaleString(currentLang === 'ru' ? 'ru-RU' : 'en-US'),
    rm, exercise, reps: r, weight: w
});
    localStorage.setItem('calcHistory', JSON.stringify(history));
    renderHistory();
});

    document.getElementById('langSelect').addEventListener('change', () => {
    currentLang = document.getElementById('langSelect').value;
    localStorage.setItem('language', currentLang);
    updateUI();
    renderHistory();
});

    document.getElementById('toggle-tips').addEventListener('click', () => {
    const tipsList = document.getElementById('tips-list');
    const t = LANGUAGES[currentLang];
    if (tipsList.style.display === 'none') {
    tipsList.style.display = 'block';
    document.getElementById('toggle-tips').textContent = t.hideTips;
    const items = tipsList.querySelectorAll('li');
    items.forEach((item, i) => {
    item.style.opacity = '0';
    setTimeout(() => {
    item.style.transition = 'opacity 0.5s';
    item.style.opacity = '1';
}, i * 300);
});
} else {
    tipsList.style.display = 'none';
    document.getElementById('toggle-tips').textContent = t.toggleTips;
}
});

    document.getElementById('shareBtn').addEventListener('click', async () => {
    const rmText = document.getElementById('oneRm').textContent;
    const t = LANGUAGES[currentLang];
    try {
    if (navigator.share) {
    await navigator.share({
    title: currentLang === 'ru' ? 'Мой 1RM' : 'My 1RM',
    text: `${rmText}! 💪`,
    url: window.location.href
});
} else {
    throw new Error();
}
} catch {
    try {
    await navigator.clipboard.writeText(`${rmText}! 💪`);
    alert(t.clipboardSuccess);
} catch {
    alert(t.clipboardFail);
}
}
});

    function clearHistory() {
    const t = LANGUAGES[currentLang];
    if (confirm(t.confirmClear)) {
    localStorage.removeItem('calcHistory');
    renderHistory();
}
}

    function renderHistory() {
    const history = JSON.parse(localStorage.getItem('calcHistory')) || [];
    const t = LANGUAGES[currentLang];
    const historyDiv = document.getElementById('history');

    if (!history.length) {
    historyDiv.innerHTML = '';
    return;
}

    const exNames = t.exercises;
    let html = `<h3>${t.historyTitle}</h3>`;
    html += history.map(h =>
    `<p>${h.date}: ${h.rm} ${currentLang === 'ru' ? 'кг' : 'kg'} (${exNames[h.exercise] || h.exercise})</p>`
    ).join('');

    const clearBtn = document.createElement('button');
    clearBtn.className = 'btn-clear-history';
    clearBtn.textContent = t.clearHistoryBtn;
    clearBtn.onclick = clearHistory;

    historyDiv.innerHTML = html;
    historyDiv.appendChild(clearBtn);
}

    updateUI();
    renderHistory();
