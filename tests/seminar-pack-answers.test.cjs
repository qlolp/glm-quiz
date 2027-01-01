const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { getPack, kahootRowsFromPack, loadSeminarPacks } = require('../server/seminar-packs');

const root = path.join(__dirname, '..');
const answers = JSON.parse(fs.readFileSync(path.join(root, 'seminar-packs.answers.json'), 'utf8'));
const answerById = new Map(answers.map((row) => [row.id, row.correct]));

const packs = loadSeminarPacks();
assert.ok(packs.length > 0, 'seminar packs must be present');

let checked = 0;
for (const summary of packs) {
    const pack = getPack(summary.id);
    assert.ok(pack && Array.isArray(pack.kahoot) && pack.kahoot.length > 0, `${summary.id} must have kahoot questions`);
    for (const question of pack.kahoot) {
        assert.strictEqual(question.correct, undefined, `${summary.id} public question ${question.id} still stores correct`);
    }
    const rows = kahootRowsFromPack(pack);
    assert.strictEqual(rows.length, pack.kahoot.length);
    for (const row of rows) {
        assert.ok(Number.isInteger(row.correct_answer), `pack game row ${row.id} is missing correct_answer`);
        assert.strictEqual(row.correct_answer, answerById.get(row.id), `pack game row ${row.id} does not match the private answer file`);
        checked += 1;
    }
}

assert.ok(checked > 0, 'expected seminar pack rows');
console.log(`seminar pack games loaded ${checked} private correct answers`);
