const assert = require('assert');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const forbidden = ['correct', 'explanation', 'reference', 'wrong_explanations'];

function assertPublicQuestions(file, questions) {
    assert.ok(Array.isArray(questions) && questions.length > 0, `${file} must contain questions`);
    for (const question of questions) {
        for (const key of forbidden) {
            assert.strictEqual(question[key], undefined, `${file} id ${question.id} still has ${key}`);
        }
    }
}

assertPublicQuestions('questions.json', JSON.parse(fs.readFileSync(path.join(root, 'questions.json'), 'utf8')));
assertPublicQuestions('public/questions.json', JSON.parse(fs.readFileSync(path.join(root, 'public/questions.json'), 'utf8')));

const packs = JSON.parse(fs.readFileSync(path.join(root, 'seminar-packs.json'), 'utf8'));
for (const pack of packs.packs || []) {
    assertPublicQuestions(`seminar-packs.json:${pack.id}`, pack.kahoot || []);
}

console.log('public question banks contain no answer keys');
