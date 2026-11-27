(function () {
  "use strict";

  const STORAGE_WRONG = "dlt_moto_pub_wrong_v1";
  const STORAGE_HISTORY = "dlt_moto_pub_history_v1";
  const CHOICE_LABELS = ["ก", "ข", "ค", "ง"];

  const PUBLIC_BANK = window.QUESTIONS_PUBLIC_30 || [];
  const GENERAL_BANK = window.QUESTIONS_GENERAL_50 || [];
  const ALL_BANK = [...PUBLIC_BANK, ...GENERAL_BANK];
  const SIGNS = window.TRAFFIC_SIGNS_SVG || {};

  // สถานะการสอบปัจจุบัน
  let session = null;
  let timerInterval = null;
  let lastSessionConfig = null;
  let lastResultData = null;

  // ===== Helpers =====
  const $ = (id) => document.getElementById(id);

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function prepareQuestions(list, count, shuffleChoices = true) {
    const picked = shuffle(list).slice(0, Math.min(count, list.length));
    return picked.map((q) => {
      const indexed = q.choices.map((text, idx) => ({
        text,
        isCorrect: idx === q.answer
      }));
      const finalChoices = shuffleChoices ? shuffle(indexed) : indexed;
      return {
        ...q,
        displayChoices: finalChoices.map((c) => c.text),
        correctIndex: finalChoices.findIndex((c) => c.isCorrect)
      };
    });
  }

  function getWrongIds() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_WRONG) || "[]");
    } catch {
      return [];
    }
  }

  function saveWrongIds(ids) {
    const unique = Array.from(new Set(ids));
    localStorage.setItem(STORAGE_WRONG, JSON.stringify(unique));
  }

  function addWrongId(id) {
    const ids = getWrongIds();
    if (!ids.includes(id)) {
      ids.push(id);
      saveWrongIds(ids);
    }
  }

  function removeWrongId(id) {
    const ids = getWrongIds().filter((x) => x !== id);
    saveWrongIds(ids);
  }

  function getHistory() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_HISTORY) || "[]");
    } catch {
      return [];
    }
  }

  function addHistory(entry) {
    const list = getHistory();
    list.unshift(entry);
    localStorage.setItem(STORAGE_HISTORY, JSON.stringify(list.slice(0, 12)));
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  // ===== View Switching =====
  function showView(viewName) {
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    const target = $(`view-${viewName}`);
    if (target) target.classList.add("active");

    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });

    if (viewName === "home") {
      stopTimer();
      renderHome();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ===== Render Home =====
  function renderHome() {
    const history = getHistory();
    const wrongIds = getWrongIds();

    $("statTotalBank").textContent = `${ALL_BANK.length} ข้อ`;
    $("statAttempts").textContent = `${history.length} ครั้ง`;
    $("statPassed").textContent = `${history.filter((h) => h.passed).length} ครั้ง`;
    $("statWrongCount").textContent = `${wrongIds.length} ข้อ`;

    // แบนเนอร์ข้อที่เคยตอบผิด
    const wrongBanner = $("wrongBankBanner");
    if (wrongIds.length > 0) {
      wrongBanner.style.display = "flex";
      $("wrongBannerCount").textContent = wrongIds.length;
    } else {
      wrongBanner.style.display = "none";
    }

    // หมวดหมู่แยกติว
    const catMap = new Map();
    ALL_BANK.forEach((q) => {
      const isPublic = q.id.startsWith("P");
      if (!catMap.has(q.category)) {
        catMap.set(q.category, { name: q.category, count: 0, isPublic });
      }
      catMap.get(q.category).count += 1;
    });

    const catGrid = $("categoryGrid");
    catGrid.innerHTML = "";
    catMap.forEach((info) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cat-card";
      btn.innerHTML = `
        <div class="cat-card-top">
          <span class="cat-tag ${info.isPublic ? "cat-tag-public" : "cat-tag-general"}">
            ${info.isPublic ? "เฉพาะสาธารณะ" : "ทฤษฎีมาตรฐาน"}
          </span>
          <span class="cat-count">${info.count} ข้อ</span>
        </div>
        <strong>${info.name}</strong>
      `;
      btn.addEventListener("click", () => {
        const list = ALL_BANK.filter((q) => q.category === info.name);
        startSession({
          title: `ติวหมวด: ${info.name}`,
          mode: "study",
          questions: list,
          count: list.length,
          timeLimitSec: 0
        });
      });
      catGrid.appendChild(btn);
    });

    // ประวัติการสอบ
    const historySection = $("historySection");
    const historyList = $("historyList");
    if (history.length > 0) {
      historySection.style.display = "block";
      historyList.innerHTML = history
        .map(
          (h) => `
          <div class="history-item">
            <div class="history-left">
              <strong>${h.title}</strong>
              <small>${h.date} • ใช้เวลา ${formatTime(h.elapsedSec)}</small>
            </div>
            <div class="history-right">
              <strong>${h.score} / ${h.total} (${h.percent}%)</strong>
              <span class="${h.passed ? "pill-pass" : "pill-fail"}">${h.passed ? "ผ่าน 90%" : "ไม่ผ่าน"}</span>
            </div>
          </div>`
        )
        .join("");
    } else {
      historySection.style.display = "none";
    }
  }

  // ===== Start Session =====
  function startSession(config) {
    lastSessionConfig = config;
    const prepared = prepareQuestions(config.questions, config.count, true);
    if (prepared.length === 0) return;

    session = {
      title: config.title,
      mode: config.mode, // "exam" | "study"
      questions: prepared,
      answers: new Array(prepared.length).fill(null),
      flagged: new Array(prepared.length).fill(false),
      currentIndex: 0,
      timeLimitSec: config.timeLimitSec || 0,
      remainingSec: config.timeLimitSec || 0,
      startedAt: Date.now()
    };

    $("examModeTag").textContent =
      session.mode === "exam" ? "จำลองสอบ E-Exam (ผ่าน 90%)" : "โหมดติว (เฉลยทันที)";
    $("examTitle").textContent = session.title;
    $("btnSubmitExam").textContent = session.mode === "exam" ? "ส่งข้อสอบ" : "ดูสรุปผล";

    const timerPill = $("timerPill");
    if (session.mode === "exam" && session.timeLimitSec > 0) {
      timerPill.style.display = "flex";
      timerPill.classList.remove("warning");
      $("timerDisplay").textContent = formatTime(session.remainingSec);
      startTimer();
    } else {
      timerPill.style.display = "none";
      stopTimer();
    }

    showView("exam");
    renderQuestion();
    renderNavigator();
  }

  function startTimer() {
    stopTimer();
    timerInterval = setInterval(() => {
      if (!session) return;
      session.remainingSec -= 1;
      $("timerDisplay").textContent = formatTime(Math.max(0, session.remainingSec));
      if (session.remainingSec <= 300) {
        $("timerPill").classList.add("warning");
      }
      if (session.remainingSec <= 0) {
        stopTimer();
        alert("หมดเวลาทำข้อสอบ ระบบจะทำการส่งข้อสอบอัตโนมัติ");
        finishSession();
      }
    }, 1000);
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  // ===== Render Question =====
  function renderQuestion() {
    if (!session) return;
    const idx = session.currentIndex;
    const q = session.questions[idx];
    const total = session.questions.length;
    const chosen = session.answers[idx];

    $("qNumberLabel").textContent = `ข้อที่ ${idx + 1} / ${total}`;
    $("qCategoryLabel").textContent = q.category;
    $("qText").textContent = q.question;

    // ปุ่มปักธง
    const flagBtn = $("btnFlagQuestion");
    flagBtn.classList.toggle("flagged", session.flagged[idx]);
    flagBtn.textContent = session.flagged[idx] ? "⚑ ปักธงแล้ว" : "⚑ ปักธงทวน";

    // ภาพป้ายจราจร SVG (ถ้ามี)
    const signBox = $("qSignContainer");
    if (q.sign && SIGNS[q.sign]) {
      signBox.style.display = "flex";
      signBox.innerHTML = SIGNS[q.sign];
    } else {
      signBox.style.display = "none";
      signBox.innerHTML = "";
    }

    // ตัวเลือก
    const listEl = $("choicesList");
    listEl.innerHTML = "";
    const isStudyAnswered = session.mode === "study" && chosen !== null;

    q.displayChoices.forEach((text, cIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-btn";

      if (session.mode === "exam") {
        if (chosen === cIdx) btn.classList.add("selected");
      } else if (isStudyAnswered) {
        btn.disabled = true;
        if (cIdx === q.correctIndex) btn.classList.add("correct");
        else if (cIdx === chosen) btn.classList.add("wrong");
      }

      btn.innerHTML = `
        <span class="choice-key">${CHOICE_LABELS[cIdx]}</span>
        <span>${text}</span>
      `;
      btn.addEventListener("click", () => selectChoice(cIdx));
      listEl.appendChild(btn);
    });

    // เฉลยทันที (โหมดติว)
    const fb = $("instantFeedback");
    if (isStudyAnswered) {
      const ok = chosen === q.correctIndex;
      fb.style.display = "block";
      fb.className = `instant-feedback ${ok ? "is-correct" : "is-wrong"}`;
      $("feedbackTitle").textContent = ok
        ? "✓ ตอบถูกต้อง!"
        : `✗ ตอบผิด — คำตอบที่ถูกคือข้อ ${CHOICE_LABELS[q.correctIndex]}`;
      $("feedbackExp").textContent = q.explanation;
    } else {
      fb.style.display = "none";
    }

    // ปุ่มนำทาง
    $("btnPrevQ").disabled = idx === 0;
    const nextBtn = $("btnNextQ");
    if (idx === total - 1) {
      nextBtn.textContent = session.mode === "exam" ? "ส่งข้อสอบ ✓" : "ดูสรุปผล ✓";
    } else {
      nextBtn.textContent = "ข้อถัดไป →";
    }

    // Progress bar
    const answeredCount = session.answers.filter((a) => a !== null).length;
    $("examProgressFill").style.width = `${(answeredCount / total) * 100}%`;
    $("answeredCounter").textContent = `ตอบแล้ว ${answeredCount}/${total}`;
  }

  function selectChoice(choiceIdx) {
    if (!session) return;
    const idx = session.currentIndex;
    if (session.mode === "study" && session.answers[idx] !== null) return;

    session.answers[idx] = choiceIdx;

    if (session.mode === "study") {
      const q = session.questions[idx];
      if (choiceIdx === q.correctIndex) removeWrongId(q.id);
      else addWrongId(q.id);
    }

    renderQuestion();
    renderNavigator();
  }

  function renderNavigator() {
    if (!session) return;
    const grid = $("qGrid");
    grid.innerHTML = "";

    session.questions.forEach((q, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "q-dot";
      btn.textContent = idx + 1;

      const ans = session.answers[idx];
      if (idx === session.currentIndex) btn.classList.add("current");
      if (session.flagged[idx]) btn.classList.add("flagged");

      if (ans !== null) {
        if (session.mode === "study") {
          btn.classList.add(ans === q.correctIndex ? "study-correct" : "study-wrong");
        } else {
          btn.classList.add("answered");
        }
      }

      btn.addEventListener("click", () => {
        session.currentIndex = idx;
        renderQuestion();
        renderNavigator();
      });
      grid.appendChild(btn);
    });
  }

  // ===== Finish & Result =====
  function handleSubmitClick() {
    if (!session) return;
    const unanswered = session.answers.filter((a) => a === null).length;
    if (unanswered > 0) {
      const ok = confirm(`คุณยังไม่ได้ตอบอีก ${unanswered} ข้อ ต้องการส่งข้อสอบเลยหรือไม่?`);
      if (!ok) return;
    }
    finishSession();
  }

  function finishSession() {
    if (!session) return;
    stopTimer();

    const elapsedSec = Math.max(1, Math.round((Date.now() - session.startedAt) / 1000));
    const total = session.questions.length;
    let score = 0;
    const wrongQuestions = [];
    const catStats = {};

    const items = session.questions.map((q, idx) => {
      const chosen = session.answers[idx];
      const isCorrect = chosen === q.correctIndex;
      if (isCorrect) {
        score += 1;
        removeWrongId(q.id);
      } else {
        addWrongId(q.id);
        wrongQuestions.push(q);
      }

      if (!catStats[q.category]) catStats[q.category] = { correct: 0, total: 0 };
      catStats[q.category].total += 1;
      if (isCorrect) catStats[q.category].correct += 1;

      return { q, chosen, isCorrect, number: idx + 1 };
    });

    const passReq = Math.ceil(total * 0.9);
    const percent = Number(((score / total) * 100).toFixed(1));
    const passed = score >= passReq;

    if (session.mode === "exam") {
      const now = new Date();
      const dateStr = now.toLocaleString("th-TH", {
        dateStyle: "short",
        timeStyle: "short"
      });
      addHistory({
        title: session.title,
        score,
        total,
        percent,
        passed,
        elapsedSec,
        date: dateStr
      });
    }

    lastResultData = { items, wrongQuestions, score, total, passReq, percent, passed, elapsedSec, catStats };
    renderResult();
    showView("result");
  }

  function renderResult() {
    const d = lastResultData;
    if (!d) return;

    const hero = $("resultHero");
    hero.className = `result-hero ${d.passed ? "passed" : "failed"}`;
    $("resultBadge").textContent = d.passed ? "✓ สอบผ่านเกณฑ์ 90%" : "✗ ยังไม่ผ่านเกณฑ์ 90%";
    $("resultHeadline").textContent = d.passed
      ? "ยินดีด้วย! คุณพร้อมเข้าห้องสอบจริงแล้ว"
      : `ขาดอีก ${d.passReq - d.score} ข้อ จะผ่านเกณฑ์ ลองทวนข้อที่ผิดดูนะครับ`;
    $("resultSubtext").textContent = `${session.title} • ตอบถูก ${d.score} ข้อ ผิด/ไม่ตอบ ${d.total - d.score} ข้อ`;

    $("resScore").textContent = `${d.score} / ${d.total}`;
    $("resPercent").textContent = `${d.percent}%`;
    $("resPassReq").textContent = `${d.passReq} ข้อ (90%)`;
    $("resTime").textContent = `${formatTime(d.elapsedSec)} นาที`;

    const drillBtn = $("btnDrillResultWrong");
    if (d.wrongQuestions.length > 0) {
      drillBtn.style.display = "inline-flex";
      drillBtn.textContent = `ติวเฉพาะข้อที่ผิด (${d.wrongQuestions.length} ข้อ)`;
    } else {
      drillBtn.style.display = "none";
    }

    // คะแนนแยกหมวดหมู่
    const bd = $("catBreakdown");
    bd.innerHTML = Object.entries(d.catStats)
      .map(([cat, st]) => {
        const pct = Math.round((st.correct / st.total) * 100);
        const color = pct >= 90 ? "#16a34a" : pct >= 70 ? "#f59e0b" : "#dc2626";
        return `
          <div>
            <div class="cat-row-head">
              <strong>${cat}</strong>
              <span>${st.correct}/${st.total} (${pct}%)</span>
            </div>
            <div class="cat-bar">
              <div class="cat-bar-fill" style="width:${pct}%; background:${color};"></div>
            </div>
          </div>`;
      })
      .join("");

    // ตั้งแท็บเริ่มต้น: ถ้ามีข้อผิดแสดงเฉพาะข้อผิด ถ้าถูกหมดแสดงทั้งหมด
    const defaultFilter = d.wrongQuestions.length > 0 ? "wrong" : "all";
    document.querySelectorAll(".filter-tab").forEach((t) => {
      t.classList.toggle("active", t.dataset.filter === defaultFilter);
    });
    renderReviewList(defaultFilter);
  }

  function renderReviewList(filter) {
    if (!lastResultData) return;
    const filtered = lastResultData.items.filter((it) => {
      if (filter === "wrong") return !it.isCorrect;
      if (filter === "correct") return it.isCorrect;
      return true;
    });

    const container = $("reviewList");
    if (filtered.length === 0) {
      container.innerHTML = `<p style="color:#64748b; text-align:center; padding:18px;">ไม่มีรายการในหมวดนี้</p>`;
      return;
    }

    container.innerHTML = filtered
      .map(({ q, chosen, isCorrect, number }) => {
        const chosenText =
          chosen !== null
            ? `${CHOICE_LABELS[chosen]}. ${q.displayChoices[chosen]}`
            : "ไม่ได้เลือกคำตอบ";
        const correctText = `${CHOICE_LABELS[q.correctIndex]}. ${q.displayChoices[q.correctIndex]}`;
        const signHtml = q.sign && SIGNS[q.sign] ? `<div class="sign-container">${SIGNS[q.sign]}</div>` : "";
        return `
          <div class="review-item ${isCorrect ? "rev-correct" : "rev-wrong"}">
            <div class="rev-head">
              <strong>ข้อที่ ${number} • ${q.category}</strong>
              <span class="${isCorrect ? "pill-pass" : "pill-fail"}">${isCorrect ? "ตอบถูก" : "ตอบผิด"}</span>
            </div>
            ${signHtml}
            <div class="rev-q">${q.question}</div>
            <div class="rev-ans"><strong>คำตอบของคุณ:</strong> <span style="color:${isCorrect ? "#166534" : "#b91c1c"}">${chosenText}</span></div>
            ${!isCorrect ? `<div class="rev-ans"><strong>คำตอบที่ถูก:</strong> <span style="color:#166534">${correctText}</span></div>` : ""}
            <div class="rev-exp"><strong>คำอธิบาย:</strong> ${q.explanation}</div>
          </div>`;
      })
      .join("");
  }

  // ===== Cheat Sheet Signs Gallery =====
  function renderSignsGallery() {
    const gallery = $("signsGallery");
    const items = [
      { key: "stop", title: "หยุด", sub: "ป้ายบังคับ • หยุดรถสนิทก่อนไป" },
      { key: "yield", title: "ให้ทาง", sub: "ป้ายบังคับ • ให้รถทางขวางไปก่อน" },
      { key: "no_entry", title: "ห้ามเข้า", sub: "ป้ายบังคับ • ห้ามรถทุกชนิดผ่าน" },
      { key: "no_right_turn", title: "ห้ามเลี้ยวขวา", sub: "ป้ายบังคับ" },
      { key: "no_u_turn", title: "ห้ามกลับรถ", sub: "ป้ายบังคับ" },
      { key: "no_overtaking", title: "ห้ามแซง", sub: "ป้ายบังคับ" },
      { key: "no_parking", title: "ห้ามจอดรถ", sub: "1 ขีดแดง • หยุดรับ-ส่งชั่วคราวได้" },
      { key: "no_stopping", title: "ห้ามหยุดรถ", sub: "กากบาทแดง • ห้ามแม้หยุดรับ-ส่ง" },
      { key: "one_way_ahead", title: "เดินรถทางเดียว", sub: "ป้ายบังคับ • ตรงไปเท่านั้น" },
      { key: "roundabout", title: "วงเวียน", sub: "วนซ้าย • ให้รถในวงเวียนทางขวาไปก่อน" },
      { key: "no_motorcycle", title: "ห้ามรถจักรยานยนต์", sub: "ป้ายบังคับ" },
      { key: "warn_curve_right", title: "ทางโค้งขวา", sub: "ป้ายเตือน • ข้าวหลามตัดเหลือง-ดำ" },
      { key: "warn_narrow_road", title: "ทางแคบทั้งสองด้าน", sub: "ป้ายเตือน • ลดความเร็ว งดแซง" },
      { key: "warn_slippery", title: "ถนนลื่น", sub: "ป้ายเตือน • ระวังเบรกกะทันหัน" },
      { key: "warn_pedestrian", title: "ระวังคนข้ามถนน", sub: "ป้ายเตือน • พร้อมหยุดให้คนข้าม" },
      { key: "warn_crossroad", title: "ทางแยก (สี่แยก)", sub: "ป้ายเตือน" },
      { key: "warn_railway", title: "ทางรถไฟ", sub: "ป้ายเตือน • หยุดห่างอย่างน้อย 5 ม." },
      { key: "road_double_yellow", title: "เส้นทึบคู่สีเหลือง", sub: "ห้ามแซง/คร่อมเส้นเด็ดขาด" },
      { key: "road_yellow_box", title: "เส้นทแยงลายรังผึ้ง", sub: "ห้ามหยุดรถภายในกรอบ" },
      { key: "road_curb_red_white", title: "ขอบทางขาว-แดง", sub: "ห้ามหยุดและห้ามจอดรถ" },
      { key: "road_curb_yellow_white", title: "ขอบทางขาว-เหลือง", sub: "ห้ามจอด • หยุดรับ-ส่งชั่วคราวได้" }
    ];

    gallery.innerHTML = items
      .map(
        (it) => `
        <div class="sign-tile">
          ${SIGNS[it.key] || ""}
          <strong>${it.title}</strong>
          <small>${it.sub}</small>
        </div>`
      )
      .join("");
  }

  // ===== Event Bindings =====
  function bindEvents() {
    $("btnHomeLogo").addEventListener("click", () => {
      if ($("view-exam").classList.contains("active")) {
        if (!confirm("ต้องการออกจากการทำข้อสอบกลับหน้าหลักหรือไม่?")) return;
      }
      showView("home");
    });

    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if ($("view-exam").classList.contains("active")) {
          if (!confirm("ต้องการออกจากการทำข้อสอบหรือไม่?")) return;
        }
        showView(btn.dataset.view);
      });
    });

    // ชุด 30 ข้อ เฉพาะ จยย.สาธารณะ
    $("btnStartExam30").addEventListener("click", () => {
      startSession({
        title: "ชุด 30 ข้อ เฉพาะ จยย.สาธารณะ",
        mode: "exam",
        questions: PUBLIC_BANK,
        count: 30,
        timeLimitSec: 60 * 60
      });
    });

    $("btnStudyPublicAll").addEventListener("click", () => {
      startSession({
        title: "โหมดติว: เฉพาะ จยย.สาธารณะทั้งหมด",
        mode: "study",
        questions: PUBLIC_BANK,
        count: PUBLIC_BANK.length,
        timeLimitSec: 0
      });
    });

    // ชุด 50 ข้อ ทฤษฎีมาตรฐานครบทุกหมวด (ผสมทั่วไป 35 + สาธารณะ 15 = 50 ข้อ)
    $("btnStartExam50").addEventListener("click", () => {
      const mix = [...shuffle(GENERAL_BANK).slice(0, 35), ...shuffle(PUBLIC_BANK).slice(0, 15)];
      startSession({
        title: "ชุด 50 ข้อ ทฤษฎีมาตรฐานครบทุกหมวด",
        mode: "exam",
        questions: mix,
        count: 50,
        timeLimitSec: 60 * 60
      });
    });

    $("btnStudyGeneralAll").addEventListener("click", () => {
      startSession({
        title: "โหมดติว: ทฤษฎีมาตรฐานและป้ายจราจรทั้งหมด",
        mode: "study",
        questions: GENERAL_BANK,
        count: GENERAL_BANK.length,
        timeLimitSec: 0
      });
    });

    // ทวนข้อที่เคยตอบผิด
    $("btnStartWrongDrill").addEventListener("click", () => {
      const wrongIds = getWrongIds();
      const list = ALL_BANK.filter((q) => wrongIds.includes(q.id));
      if (list.length === 0) return;
      startSession({
        title: `ทบทวนข้อที่เคยตอบผิด (${list.length} ข้อ)`,
        mode: "study",
        questions: list,
        count: list.length,
        timeLimitSec: 0
      });
    });

    $("btnClearWrongBank").addEventListener("click", () => {
      if (confirm("ต้องการล้างรายการข้อที่เคยตอบผิดทั้งหมดหรือไม่?")) {
        saveWrongIds([]);
        renderHome();
      }
    });

    $("btnClearHistory").addEventListener("click", () => {
      if (confirm("ต้องการล้างประวัติการสอบทั้งหมดหรือไม่?")) {
        localStorage.removeItem(STORAGE_HISTORY);
        renderHome();
      }
    });

    // ควบคุมในหน้าสอบ
    $("btnFlagQuestion").addEventListener("click", () => {
      if (!session) return;
      const idx = session.currentIndex;
      session.flagged[idx] = !session.flagged[idx];
      renderQuestion();
      renderNavigator();
    });

    $("btnPrevQ").addEventListener("click", () => {
      if (!session || session.currentIndex <= 0) return;
      session.currentIndex -= 1;
      renderQuestion();
      renderNavigator();
    });

    $("btnNextQ").addEventListener("click", () => {
      if (!session) return;
      if (session.currentIndex < session.questions.length - 1) {
        session.currentIndex += 1;
        renderQuestion();
        renderNavigator();
      } else {
        handleSubmitClick();
      }
    });

    $("btnSubmitExam").addEventListener("click", handleSubmitClick);
    $("btnExitExam").addEventListener("click", () => {
      if (confirm("ต้องการออกจากการทำข้อสอบกลับหน้าหลักหรือไม่?")) {
        showView("home");
      }
    });

    // หน้าผลสอบ
    $("btnRetrySameMode").addEventListener("click", () => {
      if (lastSessionConfig) startSession(lastSessionConfig);
    });

    $("btnDrillResultWrong").addEventListener("click", () => {
      if (!lastResultData || lastResultData.wrongQuestions.length === 0) return;
      startSession({
        title: `ติวเฉพาะข้อที่ผิด (${lastResultData.wrongQuestions.length} ข้อ)`,
        mode: "study",
        questions: lastResultData.wrongQuestions,
        count: lastResultData.wrongQuestions.length,
        timeLimitSec: 0
      });
    });

    $("btnResultHome").addEventListener("click", () => showView("home"));

    document.querySelectorAll(".filter-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll(".filter-tab").forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        renderReviewList(tab.dataset.filter);
      });
    });

    // คีย์ลัดในหน้าทำข้อสอบ
    document.addEventListener("keydown", (e) => {
      if (!$("view-exam").classList.contains("active") || !session) return;
      if (["1", "2", "3", "4"].includes(e.key)) {
        selectChoice(Number(e.key) - 1);
      } else if (e.key === "ArrowLeft") {
        if (session.currentIndex > 0) {
          session.currentIndex -= 1;
          renderQuestion();
          renderNavigator();
        }
      } else if (e.key === "ArrowRight") {
        if (session.currentIndex < session.questions.length - 1) {
          session.currentIndex += 1;
          renderQuestion();
          renderNavigator();
        }
      }
    });
  }

  // ===== Init =====
  renderHome();
  renderSignsGallery();
  bindEvents();
})();
