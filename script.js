const problemEl = document.getElementById('problem');
const answerEl = document.getElementById('answer');
const submitBtn = document.getElementById('submit-btn');
const resultEl = document.getElementById('result');
const correctAnswerEl = document.getElementById('correct-answer');
const nextBtn = document.getElementById('next-btn');

let a, b, c;

function generateProblem() {
    a = getRandomInt(-10, 10);
    b = getRandomInt(-10, 10);
    c = getRandomInt(-10, 10);

    problemEl.textContent = `(x ${formatNumber(a)})(x ${formatNumber(b)})(x ${formatNumber(c)})`;
    clearFields();
}

function getRandomInt(min, max) {
    let num;
    do {
        num = Math.floor(Math.random() * (max - min + 1)) + min;
    } while (num === 0);
    return num;
}

function formatNumber(num) {
    return num > 0 ? `+ ${num}` : `- ${Math.abs(num)}`;
}

function getCorrectAnswer() {
    const coef2 = a + b + c;
    const coef1 = a * b + b * c + c * a;
    const coef0 = a * b * c;

    let answer = 'x^3';
    if (coef2 !== 0) answer += ` ${coef2 > 0 ? '+' : '-'} ${Math.abs(coef2)}x^2`;
    if (coef1 !== 0) answer += ` ${coef1 > 0 ? '+' : '-'} ${Math.abs(coef1)}x`;
    if (coef0 !== 0) answer += ` ${coef0 > 0 ? '+' : '-'} ${Math.abs(coef0)}`;

    return answer.replace(/\s\+\s/g, '+').replace(/\s-\s/g, '-');
}

function checkAnswer() {
    const userAnswer = answerEl.value.replace(/\s/g, '');
    const correctAnswer = getCorrectAnswer().replace(/\s/g, '');

    if (userAnswer === correctAnswer) {
        resultEl.textContent = '정답입니다!';
        resultEl.style.color = 'green';
        correctAnswerEl.textContent = '';
    } else {
        resultEl.textContent = '오답입니다.';
        resultEl.style.color = 'red';
        correctAnswerEl.textContent = `정답: ${getCorrectAnswer()}`;
    }
    submitBtn.style.display = 'none';
    nextBtn.style.display = 'inline-block';
}

function clearFields() {
    answerEl.value = '';
    resultEl.textContent = '';
    correctAnswerEl.textContent = '';
    submitBtn.style.display = 'inline-block';
    nextBtn.style.display = 'none';
}

submitBtn.addEventListener('click', checkAnswer);

answerEl.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        checkAnswer();
    }
});
nextBtn.addEventListener('click', generateProblem);

generateProblem();
