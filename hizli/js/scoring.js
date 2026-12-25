/**
 * Hızlı Değerlendirme puanlama mantığı.
 * Hem tarayıcıdaki quiz uygulaması hem de n8n akışındaki sunucu tarafı
 * yeniden hesaplama (Code node) BU dosyayı aynen kullanır / kopyalar,
 * böylece istemci ve sunucu aynı sonucu üretir.
 *
 * Kurallar:
 * - Bir sorunun cevabı 0-4 (tam sayı) ya da "na" (bizde uygulanmıyor) olabilir.
 * - "na" cevaplar hem puan hem hedef ortalamasına katılmaz.
 * - Bir kategorinin TÜM soruları "na" ise o kategori puansız sayılır,
 *   genel puana ve "en zayıf 3" listesine girmez.
 * - Genel puan = puanlanabilen kategori ortalamalarının ortalaması.
 * - "En zayıf 3": puana göre artan sırada; puan eşitse hedefe uzaklığı
 *   (fark = hedef - puan) daha büyük olan önce gelir (daha zayıf sayılır).
 */

(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.HizliScoring = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const NA_VALUE = "na";

  function isScorable(value) {
    return typeof value === "number" && Number.isFinite(value);
  }

  /**
   * @param {Array<{no:string, target:number}>} questions
   * @param {Object<string, number|"na"|undefined>} answers
   */
  function computeCategoryScore(questions, answers) {
    const scored = [];
    questions.forEach((q) => {
      const v = answers[q.no];
      if (isScorable(v)) {
        scored.push({ value: v, target: q.target });
      }
    });

    const total = questions.length;
    const answeredCount = questions.filter((q) => answers[q.no] !== undefined && answers[q.no] !== null).length;

    if (scored.length === 0) {
      return { avg: null, targetAvg: null, gap: null, scoredCount: 0, total, answeredCount };
    }

    const avg = scored.reduce((s, x) => s + x.value, 0) / scored.length;
    const targetAvg = scored.reduce((s, x) => s + x.target, 0) / scored.length;

    return {
      avg,
      targetAvg,
      gap: targetAvg - avg,
      scoredCount: scored.length,
      total,
      answeredCount,
    };
  }

  /**
   * @param {Array<{id:string,no:number,title:string,questions:Array}>} categories
   * @param {Object<string, number|"na"|undefined>} answers
   */
  function computeResult(categories, answers) {
    const perCategory = categories.map((cat) => {
      const stats = computeCategoryScore(cat.questions, answers);
      return Object.assign({ id: cat.id, no: cat.no, title: cat.title }, stats);
    });

    const scoredCats = perCategory.filter((c) => c.avg !== null);
    const overallScore = scoredCats.length ? scoredCats.reduce((s, c) => s + c.avg, 0) / scoredCats.length : null;
    const overallTarget = scoredCats.length ? scoredCats.reduce((s, c) => s + c.targetAvg, 0) / scoredCats.length : null;

    const totalQuestions = categories.reduce((s, c) => s + c.questions.length, 0);
    const totalAnswered = perCategory.reduce((s, c) => s + c.answeredCount, 0);

    const weakest = scoredCats
      .slice()
      .sort((a, b) => {
        if (a.avg !== b.avg) return a.avg - b.avg;
        return b.gap - a.gap; // tie: farther from target (bigger gap) = weaker, comes first
      })
      .slice(0, 3);

    return {
      perCategory,
      overallScore,
      overallTarget,
      weakest3: weakest,
      totalQuestions,
      totalAnswered,
      isComplete: totalAnswered === totalQuestions,
    };
  }

  return { NA_VALUE, isScorable, computeCategoryScore, computeResult };
});
