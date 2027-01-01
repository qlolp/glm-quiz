const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');

function loadAnswerMap(filename) {
    const file = path.join(ROOT, filename);
    if (!fs.existsSync(file)) {
        throw new Error(`${filename} is required on the server and is not stored in the public repository`);
    }
    const rows = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (!Array.isArray(rows)) {
        throw new Error(`${filename} must be an array of answer records`);
    }
    const map = new Map();
    for (const row of rows) {
        if (row == null || row.id === undefined || row.correct === undefined || row.correct === null) {
            throw new Error(`${filename} is missing id or correct`);
        }
        map.set(row.id, row);
    }
    return map;
}

function applyAnswers(questions, filename) {
    const answers = loadAnswerMap(filename);
    return questions.map((question) => {
        const answer = answers.get(question.id);
        if (!answer) {
            throw new Error(`${filename} is missing id ${question.id}`);
        }
        return {
            ...question,
            correct: answer.correct,
            explanation: answer.explanation,
            reference: answer.reference,
            wrong_explanations: answer.wrong_explanations
        };
    });
}

module.exports = { applyAnswers };
