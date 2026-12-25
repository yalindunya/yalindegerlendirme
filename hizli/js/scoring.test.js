/**
 * Basit, bağımlılıksız testler. Çalıştırmak için: node hizli/js/scoring.test.js
 */
const assert = require("assert");
const { computeCategoryScore, computeResult } = require("./scoring.js");

let passed = 0;
function test(name, fn) {
  try {
    fn();
    passed++;
    console.log("  ok -", name);
  } catch (e) {
    console.error("  FAIL -", name);
    console.error("   ", e.message);
    process.exitCode = 1;
  }
}

const CAT_A = {
  id: "a",
  no: 1,
  title: "A Konusu",
  questions: [
    { no: "a1", target: 3 },
    { no: "a2", target: 3 },
  ],
};

const CAT_B = {
  id: "b",
  no: 2,
  title: "B Konusu",
  questions: [
    { no: "b1", target: 4 },
    { no: "b2", target: 2 },
  ],
};

const CAT_C = {
  id: "c",
  no: 3,
  title: "C Konusu",
  questions: [
    { no: "c1", target: 2 },
    { no: "c2", target: 2 },
  ],
};

console.log("computeCategoryScore");
test("iki soru da puanlı -> ortalama dogru", () => {
  const r = computeCategoryScore(CAT_A.questions, { a1: 2, a2: 4 });
  assert.strictEqual(r.avg, 3);
  assert.strictEqual(r.targetAvg, 3);
  assert.strictEqual(r.gap, 0);
  assert.strictEqual(r.scoredCount, 2);
});

test("bir soru na -> sadece digeri sayilir", () => {
  const r = computeCategoryScore(CAT_B.questions, { b1: 2, b2: "na" });
  assert.strictEqual(r.avg, 2);
  assert.strictEqual(r.targetAvg, 4); // only b1's target counted
  assert.strictEqual(r.scoredCount, 1);
  assert.strictEqual(r.answeredCount, 2); // both were answered (one as na)
});

test("iki soru da na -> kategori puansiz", () => {
  const r = computeCategoryScore(CAT_B.questions, { b1: "na", b2: "na" });
  assert.strictEqual(r.avg, null);
  assert.strictEqual(r.targetAvg, null);
  assert.strictEqual(r.scoredCount, 0);
});

test("cevapsiz sorular puana girmiyor, scoredCount 0'dan farkli hesaplaniyor", () => {
  const r = computeCategoryScore(CAT_A.questions, { a1: 1 });
  assert.strictEqual(r.avg, 1);
  assert.strictEqual(r.answeredCount, 1);
  assert.strictEqual(r.scoredCount, 1);
});

console.log("computeResult");
test("genel puan kategorilerin ortalamasi", () => {
  const answers = { a1: 2, a2: 2, b1: 4, b2: 0, c1: 2, c2: 2 };
  const res = computeResult([CAT_A, CAT_B, CAT_C], answers);
  // A avg=2, B avg=2, C avg=2 -> overall 2
  assert.strictEqual(res.overallScore, 2);
  assert.strictEqual(res.totalAnswered, 6);
  assert.strictEqual(res.totalQuestions, 6);
  assert.strictEqual(res.isComplete, true);
});

test("en zayif 3: puana gore artan sirali", () => {
  const answers = { a1: 4, a2: 4, b1: 2, b2: 2, c1: 0, c2: 0 };
  const res = computeResult([CAT_A, CAT_B, CAT_C], answers);
  assert.deepStrictEqual(
    res.weakest3.map((c) => c.id),
    ["c", "b", "a"]
  );
});

test("esitlikte hedefe uzak (buyuk fark) once gelir", () => {
  // A: avg 2, target 3 (gap 1) | D: avg 2, target 4 (gap 2) -> D once gelmeli
  const CAT_D = { id: "d", no: 4, title: "D Konusu", questions: [{ no: "d1", target: 4 }, { no: "d2", target: 4 }] };
  const answers = { a1: 2, a2: 2, d1: 2, d2: 2 };
  const res = computeResult([CAT_A, CAT_D], answers);
  assert.strictEqual(res.weakest3[0].id, "d");
  assert.strictEqual(res.weakest3[1].id, "a");
});

test("tamamen na olan kategori genel puana ve listeye girmez", () => {
  const answers = { a1: 1, a2: 1, b1: "na", b2: "na", c1: 3, c2: 3 };
  const res = computeResult([CAT_A, CAT_B, CAT_C], answers);
  assert.strictEqual(res.overallScore, 2); // (1+3)/2, B excluded
  assert.deepStrictEqual(
    res.weakest3.map((c) => c.id),
    ["a", "c"]
  );
});

test("hic cevap yoksa genel puan null", () => {
  const res = computeResult([CAT_A, CAT_B], {});
  assert.strictEqual(res.overallScore, null);
  assert.strictEqual(res.weakest3.length, 0);
  assert.strictEqual(res.isComplete, false);
});

test("3'ten az puanlanmis kategori varsa eldeki kadarini doner", () => {
  const res = computeResult([CAT_A, CAT_B, CAT_C], { a1: 1, a2: 1 });
  assert.strictEqual(res.weakest3.length, 1);
});

console.log(`\n${passed} test gecti.`);
if (process.exitCode) {
  console.error("Bazi testler basarisiz oldu.");
} else {
  console.log("Tum testler basarili.");
}
