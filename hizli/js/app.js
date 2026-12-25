(function () {
  "use strict";

  /**
   * Webhook adresi burada boş bırakılmıştır (gerçek kimlik bilgisi / uç nokta
   * bu depoya hiç yazılmaz). Boşken uygulama "deneme modu"nda uçtan uca çalışır:
   * form gönderilir ama hiçbir yere POST edilmez, bunun yerine deneme modunda
   * olduğunu açıkça belirten bir ekran gösterilir. Gerçek adres KURULUM.md'de
   * anlatıldığı gibi buraya eklenince form o adrese POST eder.
   */
  const CONFIG = {
    WEBHOOK_URL: "",
  };

  const STORAGE_KEY = "yd-hizli-degerlendirme-v1";

  // --- Soruları düz bir listeye aç (kategori sırasına göre) ---
  const QUESTIONS = [];
  CATEGORIES.forEach((cat) => {
    cat.questions.forEach((q) => {
      QUESTIONS.push({
        no: q.no,
        text: q.text,
        target: q.target,
        categoryId: cat.id,
        categoryNo: cat.no,
        categoryTitle: cat.title,
      });
    });
  });
  const TOTAL = QUESTIONS.length;

  // --- Durum ---
  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { index: 0, answers: {} };
      const parsed = JSON.parse(raw);
      if (typeof parsed.index !== "number" || typeof parsed.answers !== "object") {
        return { index: 0, answers: {} };
      }
      return parsed;
    } catch (e) {
      return { index: 0, answers: {} };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      /* localStorage kullanılamıyorsa sessizce yoksay, deneyim bozulmaz */
    }
  }

  function resetState() {
    state = { index: 0, answers: {} };
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {}
  }

  // --- Ekran yönetimi ---
  const screens = {
    intro: document.getElementById("screen-intro"),
    question: document.getElementById("screen-question"),
    result: document.getElementById("screen-result"),
    email: document.getElementById("screen-email"),
    done: document.getElementById("screen-done"),
  };

  function showScreen(name) {
    Object.values(screens).forEach((el) => el.classList.remove("active"));
    screens[name].classList.add("active");
    const progressWrap = document.getElementById("progressWrap");
    progressWrap.hidden = name !== "question";
    window.scrollTo(0, 0);
  }

  function updateProgress() {
    const current = Math.min(state.index + 1, TOTAL);
    const pct = (current / TOTAL) * 100;
    document.getElementById("progressFill").style.width = pct + "%";
    document.getElementById("progressLabel").textContent = current + " / " + TOTAL;
  }

  // --- Soru ekranı ---
  function renderQuestion() {
    const q = QUESTIONS[state.index];
    document.getElementById("qCategoryLabel").textContent = q.categoryNo + ". " + q.categoryTitle;
    document.getElementById("qText").textContent = q.text;

    const currentAnswer = state.answers[q.no];

    const scaleWrap = document.getElementById("qScale");
    scaleWrap.innerHTML = "";
    SCALE_LEVELS.forEach((level) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hd-scale-btn" + (currentAnswer === level.value ? " active" : "");
      btn.innerHTML =
        '<span class="hd-scale-num">' +
        level.value +
        '</span><span class="hd-scale-text"><span class="hd-scale-label">' +
        level.label +
        '</span><span class="hd-scale-desc">' +
        level.description +
        "</span></span>";
      btn.addEventListener("click", () => selectAnswer(level.value));
      scaleWrap.appendChild(btn);
    });

    const naBtn = document.getElementById("qNaBtn");
    naBtn.classList.toggle("active", currentAnswer === NA_VALUE);

    document.getElementById("btnNext").disabled = currentAnswer === undefined;
    document.getElementById("btnBack").disabled = state.index === 0;

    updateProgress();
  }

  function selectAnswer(value) {
    const q = QUESTIONS[state.index];
    state.answers[q.no] = value;
    saveState();
    renderQuestion();
    scheduleAutoAdvance();
  }

  let autoAdvanceTimer = null;
  function scheduleAutoAdvance() {
    clearTimeout(autoAdvanceTimer);
    autoAdvanceTimer = setTimeout(() => {
      goNext();
    }, 380);
  }

  function goNext() {
    if (state.answers[QUESTIONS[state.index].no] === undefined) return;
    if (state.index < TOTAL - 1) {
      state.index += 1;
      saveState();
      renderQuestion();
      showScreen("question");
    } else {
      finishQuiz();
    }
  }

  function goBack() {
    clearTimeout(autoAdvanceTimer);
    if (state.index > 0) {
      state.index -= 1;
      saveState();
      renderQuestion();
      showScreen("question");
    }
  }

  // --- Sonuç ekranı ---
  let lastResult = null;

  function scoreTag(score) {
    if (score == null) return "";
    if (score < 1) return "Başlangıç seviyesi";
    if (score < 2) return "Gelişmekte";
    if (score < 3) return "İyi yolda";
    return "Güçlü";
  }

  function finishQuiz() {
    lastResult = HizliScoring.computeResult(CATEGORIES, state.answers);
    renderResult();
    showScreen("result");
  }

  function renderResult() {
    const r = lastResult;
    document.getElementById("resultScore").textContent = r.overallScore != null ? r.overallScore.toFixed(1) : "-";
    document.getElementById("resultTag").textContent = scoreTag(r.overallScore);

    const list = document.getElementById("weakList");
    list.innerHTML = "";
    if (r.weakest3.length === 0) {
      const li = document.createElement("li");
      li.className = "hd-weak-item";
      li.innerHTML = '<span class="hd-weak-title">Yeterli veri yok (çoğu soru "bizde uygulanmıyor" işaretlendi).</span>';
      list.appendChild(li);
    } else {
      r.weakest3.forEach((cat, i) => {
        const li = document.createElement("li");
        li.className = "hd-weak-item";
        li.innerHTML =
          '<span class="hd-weak-rank">' +
          (i + 1) +
          '.</span><span class="hd-weak-title">' +
          cat.title +
          '</span><span class="hd-weak-score">' +
          cat.avg.toFixed(1) +
          " / " +
          cat.targetAvg.toFixed(1) +
          "</span>";
        list.appendChild(li);
      });
    }
  }

  // --- E-posta formu ---
  function renderKvkkText() {
    document.getElementById("kvkkText").innerHTML = KVKK_SUMMARY_HTML;
  }

  function showFormError(msg) {
    const el = document.getElementById("formError");
    el.textContent = msg;
    el.hidden = !msg;
  }

  function validEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  let submitting = false;

  async function handleSubmit(e) {
    e.preventDefault();
    if (submitting) return;

    const email = document.getElementById("fieldEmail").value.trim();
    const company = document.getElementById("fieldCompany").value.trim();
    const kvkkChecked = document.getElementById("fieldKvkk").checked;
    const newsletterChecked = document.getElementById("fieldNewsletter").checked;
    const honeypot = document.getElementById("fieldWebsite").value.trim();

    if (!validEmail(email)) {
      showFormError("Lütfen geçerli bir e-posta adresi girin.");
      return;
    }
    if (!kvkkChecked) {
      showFormError("Devam edebilmek için KVKK aydınlatma metnini onaylamanız gerekiyor.");
      return;
    }
    showFormError("");

    const payload = {
      email,
      company: company || null,
      kvkkConsent: true,
      newsletterConsent: newsletterChecked,
      website: honeypot, // honeypot: n8n tarafında doluysa istek sessizce reddedilir
      answers: state.answers,
      submittedAt: new Date().toISOString(),
      source: "hizli-degerlendirme",
    };

    submitting = true;
    const submitBtn = document.getElementById("btnSubmit");
    submitBtn.disabled = true;
    submitBtn.textContent = "Gönderiliyor...";

    if (!CONFIG.WEBHOOK_URL) {
      // Deneme modu: hiçbir ağ isteği yapılmaz, hiçbir yere e-posta gitmez.
      await sleep(600);
      renderDone({ demo: true, newsletterChecked });
      showScreen("done");
      submitting = false;
      submitBtn.disabled = false;
      submitBtn.textContent = "Raporu Gönder";
      return;
    }

    try {
      const res = await fetch(CONFIG.WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (err) {}
      renderDone({ demo: false, newsletterChecked });
      showScreen("done");
    } catch (err) {
      showFormError("Rapor gönderilemedi, lütfen birkaç dakika sonra tekrar deneyin.");
    } finally {
      submitting = false;
      submitBtn.disabled = false;
      submitBtn.textContent = "Raporu Gönder";
    }
  }

  function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  function renderDone(opts) {
    const title = document.getElementById("doneTitle");
    const text = document.getElementById("doneText");
    if (opts.demo) {
      title.textContent = "Deneme modu: rapor gönderilmedi";
      text.textContent =
        "Webhook adresi henüz ayarlanmadığı için gerçek bir e-posta gönderilmedi. " +
        "Formunuz ve puanlarınız sadece bu tarayıcıda kaldı. Gerçek gönderim için " +
        "KURULUM.md dosyasındaki adımları izleyip webhook adresini ekleyin.";
    } else {
      title.textContent = "Teşekkürler";
      text.textContent =
        "Detaylı raporunuz birkaç dakika içinde e-posta kutunuza ulaşacak. " +
        (opts.newsletterChecked ? "Yalın Dünya bültenine de abone oldunuz." : "");
    }
  }

  // --- Olaylar ---
  document.getElementById("btnStart").addEventListener("click", () => {
    renderQuestion();
    showScreen("question");
  });

  document.getElementById("qNaBtn").addEventListener("click", () => selectAnswer(NA_VALUE));
  document.getElementById("btnNext").addEventListener("click", () => {
    clearTimeout(autoAdvanceTimer);
    goNext();
  });
  document.getElementById("btnBack").addEventListener("click", goBack);
  document.getElementById("btnGoEmail").addEventListener("click", () => showScreen("email"));
  document.getElementById("emailForm").addEventListener("submit", handleSubmit);
  document.getElementById("kvkkLink").addEventListener("click", (e) => {
    e.preventDefault();
    document.getElementById("kvkkDetails").open = true;
    document.getElementById("kvkkDetails").scrollIntoView({ behavior: "smooth", block: "center" });
  });

  // --- Başlangıç ---
  renderKvkkText();

  const answeredCount = Object.keys(state.answers).length;
  if (answeredCount > 0 && state.index < TOTAL) {
    renderQuestion();
    showScreen("question");
  } else {
    showScreen("intro");
  }
})();
