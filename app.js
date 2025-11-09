const quizContainer = document.getElementById('quiz-container');
const questionEl = document.getElementById('question');
const choicesEl = document.getElementById('choices');
const nextBtn = document.getElementById('next-btn');
const resultEl = document.getElementById('result');

let currentQuiz = 0;
let score = 0;

function loadQuiz() {
    const currentQuizData = quizData[currentQuiz];

    questionEl.innerText = currentQuizData.question;
    choicesEl.innerHTML = '';

    currentQuizData.choices.forEach(choice => {
        const button = document.createElement('button');
        button.innerText = choice;
        button.addEventListener('click', selectAnswer);
        choicesEl.appendChild(button);
    });

    nextBtn.style.display = 'none';
}

function selectAnswer(e) {
    const selectedBtn = e.target;
    const answer = selectedBtn.innerText;
    const correctAnswer = quizData[currentQuiz].correctAnswer;

    if (answer === correctAnswer) {
        score++;
    }

    Array.from(choicesEl.children).forEach(button => {
        if (button.innerText === correctAnswer) {
            button.style.backgroundColor = 'lightgreen';
        } else if (button.innerText === answer) {
            button.style.backgroundColor = 'lightcoral';
        }
        button.disabled = true;
    });

    nextBtn.style.display = 'block';
}

function showResults() {
    quizContainer.innerHTML = `
        <h1>クイズ終了！</h1>
        <h2>あなたのスコアは ${quizData.length} 問中 ${score} 問正解です。</h2>
        <button onclick="location.reload()">もう一度挑戦する</button>
    `;
}

nextBtn.addEventListener('click', () => {
    currentQuiz++;
    if (currentQuiz < quizData.length) {
        loadQuiz();
    } else {
        showResults();
    }
});

loadQuiz();