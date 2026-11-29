// Dermaglow Voice prototype - app logic.
// No API keys, no network calls. All answers come from DEMO_DATA in data.js.
// The mic button shows "key not set" because live speech recognition would
// need a voice key; the tap prompts below it run the full demo instead.

"use strict";

// ---------------------------------------------------------------------
// UI text in both languages. Medicine and treatment names stay in
// English in both, exactly as the doctor prescribed.
// ---------------------------------------------------------------------
const UI = {
  te: {
    tagline: "మీ డాక్టర్ చెప్పినదే గుర్తుచేస్తుంది",
    demoNote: "డెమో మోడ్: API కీలు అవసరం లేదు. అన్ని సమాధానాలు ముందుగా సిద్ధం చేసిన డాక్టర్ సూచనల నుండే వస్తాయి.",
    navAsk: "అడగండి",
    navAnswer: "సమాధానం మరియు ఆధారం",
    navSchedule: "వేళలు మరియు లాగ్",
    chooseCase: "మీ సందర్శన ఎంచుకోండి",
    caseOutpatient: "క్లినిక్ సందర్శన",
    caseInpatient: "ఆసుపత్రిలో చేరిన రోగి",
    micLabel: "మాట్లాడటానికి నొక్కండి",
    micKeyNote: "లైవ్ వాయిస్ రికార్డింగ్‌కు కీ అవసరం. కీ సెట్ చేయలేదు. కింది బటన్లను నొక్కి డెమో చూడండి.",
    tapPromptTitle: "నొక్కి అడగండి",
    askHint: "ఏమీ టైప్ చేయనవసరం లేదు. ప్రశ్నను నొక్కండి, సమాధానం మీ భాషలో వస్తుంది.",
    showSummary: "నా డిశ్చార్జ్ సమ్మరీ చూడండి",
    noAnswerYet: "ముందు అడగండి వీక్షణలో ఒక ప్రశ్నను నొక్కండి.",
    scheduleTitle: "మందుల వేళలు",
    demoClock: "డెమో సమయం:",
    min: "నిమిషాలు",
    hour: "గంట",
    resetTime: "మళ్ళీ మొదలు",
    timeHint: "డెమో కోసం గడియారాన్ని ముందుకు జరపండి. వేళ అయినప్పుడు రిమైండర్ వస్తుంది.",
    remindersTitle: "రిమైండర్లు",
    noReminders: "ఇంకా రిమైండర్ రాలేదు. గడియారాన్ని 09:00 వరకు జరపండి.",
    logTitle: "రోజువారీ లాగ్",
    logEmpty: "లాగ్ ఖాళీగా ఉంది.",
    taken: "వేసుకున్నారు",
    skipped: "వేసుకోలేదు",
    today: "ఈరోజు",
    yesterday: "నిన్న",
    deleteData: "నా డేటా తొలగించండి",
    deleteConfirm: "మీ లాగ్ మరియు సమాధానాల చరిత్ర తొలగించాలా?",
    deleteDone: "మీ డేటా తొలగించబడింది.",
    footerNote: "ఇది డెమో మాత్రమే. నిజమైన రోగి సమాచారం లేదు. మీ డాక్టర్ సూచనలే ఎప్పుడూ గెలుస్తాయి.",
    proofTitle: "డాక్టర్ చెప్పిన మాటలు",
    playAudio: "డాక్టర్ మాటలు వినండి",
    audioNote: "ఈ ప్రోటోటైప్‌లో ఇది కృత్రిమ గొంతు. నిజమైన యాప్‌లో డాక్టర్ అసలు రికార్డింగ్ ప్లే అవుతుంది.",
    audioUnavailable: "ఈ బ్రౌజర్‌లో గొంతు అందుబాటులో లేదు.",
    callDoctor: "డాక్టర్‌కు ఫోన్ చేయండి",
    callNote: "డెమో: నిజమైన యాప్‌లో ఇది మీ డాక్టర్‌కు ఫోన్ చేస్తుంది. ఈ ప్రోటోటైప్‌లో కాల్ చేయబడదు.",
    redFlagTitle: "వెంటనే డాక్టర్‌ను సంప్రదించండి",
    redFlagList: "అపాయ సూచనలు: ముఖం బాగా వాచిపోవడం, చీము లేదా పుండు వ్యాపించడం, జ్వరం, ఊపిరి ఆడకపోవడం.",
    summaryTitle: "డిశ్చార్జ్ సమ్మరీ",
    summaryCondition: "స్థితి",
    summaryMedication: "మందులు",
    summaryDos: "చేయవలసినవి మరియు చేయకూడనివి",
    summaryFollowUps: "ఫాలో-అప్",
    summaryTests: "ఫాలో-అప్ ముందు పరీక్షలు",
    summaryNutrition: "ఆహారం",
    rulesTitle: "డాక్టర్ సూచనలు",
    reminderDue: "వేళ అయింది",
    reminderLogged: "లాగ్‌లో నమోదైంది"
  },
  en: {
    tagline: "Reminds you only of what your doctor said",
    demoNote: "Demo mode: no API keys needed. All answers come from the seeded doctor instructions.",
    navAsk: "Ask",
    navAnswer: "Answer and Proof",
    navSchedule: "Schedule and Log",
    chooseCase: "Choose your visit",
    caseOutpatient: "Outpatient visit",
    caseInpatient: "Hospital stay",
    micLabel: "Tap to speak",
    micKeyNote: "Live voice recording needs a key. Key not set. Use the buttons below to try the demo.",
    tapPromptTitle: "Tap to ask",
    askHint: "No typing needed. Tap a question and the answer comes in your language.",
    showSummary: "View my discharge summary",
    noAnswerYet: "First tap a question in the Ask view.",
    scheduleTitle: "Medicine times",
    demoClock: "Demo time:",
    min: "min",
    hour: "hour",
    resetTime: "Reset",
    timeHint: "Move the demo clock forward. A reminder appears when the time comes.",
    remindersTitle: "Reminders",
    noReminders: "No reminder yet. Move the clock to 09:00.",
    logTitle: "Day-by-day log",
    logEmpty: "The log is empty.",
    taken: "Taken",
    skipped: "Skipped",
    today: "Today",
    yesterday: "Yesterday",
    deleteData: "Delete My Data",
    deleteConfirm: "Delete your log and answer history?",
    deleteDone: "Your data has been deleted.",
    footerNote: "Demo only. No real patient data. Your doctor's instructions always win.",
    proofTitle: "The doctor's exact words",
    playAudio: "Listen to the doctor's words",
    audioNote: "This is a synthetic voice in this prototype. The real app plays the doctor's recorded audio.",
    audioUnavailable: "Voice is not available in this browser.",
    callDoctor: "Call Doctor",
    callNote: "Demo: in the real app this calls your doctor. No call is made in this prototype.",
    redFlagTitle: "Contact your doctor right now",
    redFlagList: "Red-flag signs: severe swelling, spreading rash or pus, fever, breathing trouble.",
    summaryTitle: "Discharge summary",
    summaryCondition: "Condition",
    summaryMedication: "Medication",
    summaryDos: "Do's and don'ts",
    summaryFollowUps: "Follow-up",
    summaryTests: "Tests before follow-up",
    summaryNutrition: "Food",
    rulesTitle: "Doctor's instructions",
    reminderDue: "Time is up",
    reminderLogged: "Saved in the log"
  }
};

// ---------------------------------------------------------------------
// State
// ---------------------------------------------------------------------
const state = {
  lang: "te",
  view: "ask",
  activeCase: "outpatient",
  demoMinutes: 8 * 60 + 45, // demo starts at 08:45, just before 09:00
  fired: {},                 // reminder id -> true once shown
  log: loadLog(),            // today entries, kept in localStorage
  lastAnswer: null
};

const LOG_KEY = "dermaglow-voice-demo-log";

function loadLog() {
  try {
    const raw = localStorage.getItem(LOG_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function saveLog() {
  try {
    localStorage.setItem(LOG_KEY, JSON.stringify(state.log));
  } catch (e) {
    // Storage may be unavailable in some browsers; the log still works in memory.
  }
}

// ---------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------
function t(key) {
  return UI[state.lang][key];
}

function text(pair) {
  return pair[state.lang];
}

function $(id) {
  return document.getElementById(id);
}

function el(tag, cls, content) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (content !== undefined && content !== null) node.textContent = content;
  return node;
}

function formatMinutes(minutes) {
  const h = Math.floor(minutes / 60) % 24;
  const m = minutes % 60;
  const hh = h < 10 ? "0" + h : "" + h;
  const mm = m < 10 ? "0" + m : "" + m;
  return hh + ":" + mm;
}

// ---------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------
function renderAll() {
  document.documentElement.lang = state.lang;
  document.querySelectorAll("[data-i18n]").forEach(function (node) {
    const key = node.getAttribute("data-i18n");
    if (UI[state.lang][key] !== undefined) node.textContent = UI[state.lang][key];
  });
  $("langTe").classList.toggle("active", state.lang === "te");
  $("langEn").classList.toggle("active", state.lang === "en");
  renderNav();
  renderAsk();
  renderAnswer();
  renderSchedule();
}

function renderNav() {
  document.querySelectorAll(".view-btn").forEach(function (btn) {
    btn.classList.toggle("active", btn.getAttribute("data-view") === state.view);
  });
  ["ask", "answer", "schedule"].forEach(function (name) {
    $("view-" + name).hidden = state.view !== name;
  });
}

function renderAsk() {
  const c = DEMO_DATA.cases[state.activeCase];
  $("consentLine").textContent = text(c.consent);
  $("caseOutpatient").textContent = text(DEMO_DATA.cases.outpatient.label) + " - " + DEMO_DATA.cases.outpatient.patient.name + ", " + DEMO_DATA.cases.outpatient.patient.age;
  $("caseInpatient").textContent = text(DEMO_DATA.cases.inpatient.label) + " - " + DEMO_DATA.cases.inpatient.patient.name + ", " + DEMO_DATA.cases.inpatient.patient.age;
  $("caseOutpatient").classList.toggle("active", state.activeCase === "outpatient");
  $("caseInpatient").classList.toggle("active", state.activeCase === "inpatient");
  $("caseVisit").textContent = text(c.visit);
  $("showSummaryBtn").hidden = state.activeCase !== "inpatient";

  const list = $("promptList");
  list.innerHTML = "";
  c.prompts.forEach(function (prompt) {
    const btn = el("button", "prompt-btn", text(prompt.label));
    btn.type = "button";
    btn.addEventListener("click", function () { askPrompt(prompt); });
    list.appendChild(btn);
  });
  const redBtn = el("button", "prompt-btn redflag", text(DEMO_DATA.redFlagPrompt.label));
  redBtn.type = "button";
  redBtn.addEventListener("click", function () { askPrompt(DEMO_DATA.redFlagPrompt); });
  list.appendChild(redBtn);
}

// ---------------------------------------------------------------------
// Answer engine: red-flag check first, then answer only from the
// doctor's seeded instructions. Anything else is refused, never guessed.
// ---------------------------------------------------------------------
function askPrompt(prompt) {
  if (prompt.type === "redflag") {
    state.lastAnswer = { kind: "redflag", prompt: prompt };
  } else if (prompt.type === "refuse" || prompt.type === "clarify") {
    state.lastAnswer = { kind: prompt.type, prompt: prompt };
  } else {
    state.lastAnswer = { kind: "answer", prompt: prompt };
  }
  state.view = "answer";
  renderAll();
  window.scrollTo(0, 0);
}

function renderAnswer() {
  const area = $("answerArea");
  area.innerHTML = "";
  const last = state.lastAnswer;
  if (!last) {
    area.appendChild(el("p", "empty", t("noAnswerYet")));
    return;
  }

  const c = DEMO_DATA.cases[state.activeCase];
  const prompt = last.prompt;

  if (last.kind === "summary") {
    // Discharge summary view (inpatient case). Re-rendered here so a
    // language switch or view change does not lose it.
    const inC = DEMO_DATA.cases.inpatient;
    const summaryCard = el("div", "answer-card");
    summaryCard.appendChild(el("h2", null, t("summaryTitle")));
    summaryCard.appendChild(el("p", null, text(inC.doctorInstructions)));
    area.appendChild(summaryCard);
    area.appendChild(dischargeSummaryCard());
    area.appendChild(callDoctorBlock());
    return;
  }

  if (last.kind === "redflag") {
    // No normal answer, no reassurance, no home remedy. Urgent alert only.
    const card = el("div", "answer-card red-alert");
    card.appendChild(el("h2", null, t("redFlagTitle")));
    card.appendChild(el("p", "answer-text", text(prompt.answer)));
    card.appendChild(el("p", null, t("redFlagList")));
    area.appendChild(card);
    area.appendChild(callDoctorBlock());
    return;
  }

  const card = el("div", "answer-card");
  card.appendChild(el("h2", null, t("navAnswer")));
  card.appendChild(el("p", "answer-text", text(prompt.answer)));
  area.appendChild(card);

  if (prompt.proofQuote) {
    area.appendChild(proofCard(prompt.proofQuote));
  }

  if (state.activeCase === "inpatient") {
    area.appendChild(dischargeSummaryCard());
  }

  area.appendChild(callDoctorBlock());
}

function proofCard(quote) {
  const card = el("div", "proof-card");
  card.appendChild(el("h3", null, t("proofTitle")));
  card.appendChild(el("p", "proof-quote", "\u201C" + text(quote) + "\u201D"));
  const play = el("button", "play-btn", t("playAudio"));
  play.type = "button";
  play.addEventListener("click", function () { speak(text(quote)); });
  card.appendChild(play);
  card.appendChild(el("p", "audio-note", t("audioNote")));
  return card;
}

function callDoctorBlock() {
  const wrap = document.createElement("div");
  const btn = el("button", "call-btn", t("callDoctor"));
  btn.type = "button";
  btn.addEventListener("click", function () {
    const note = $("callNoteLine");
    if (note) note.hidden = false;
  });
  wrap.appendChild(btn);
  const note = el("p", "call-note", t("callNote"));
  note.id = "callNoteLine";
  note.hidden = true;
  wrap.appendChild(note);
  return wrap;
}

function dischargeSummaryCard() {
  const s = DEMO_DATA.cases.inpatient.dischargeSummary;
  const card = el("div", "summary-card");
  card.appendChild(el("h3", null, t("summaryTitle") + ": " + DEMO_DATA.cases.inpatient.patient.name + ", " + DEMO_DATA.cases.inpatient.patient.age));
  card.appendChild(el("p", null, t("summaryCondition") + ": " + text(s.condition)));

  const sections = [
    [t("summaryMedication"), s.medication],
    [t("summaryDos"), s.dosAndDonts],
    [t("summaryFollowUps"), s.followUps],
    [t("summaryTests"), s.testsBeforeFollowUp],
    [t("summaryNutrition"), s.nutrition]
  ];
  sections.forEach(function (pair) {
    card.appendChild(el("h4", null, pair[0]));
    const ul = document.createElement("ul");
    pair[1].forEach(function (item) {
      ul.appendChild(el("li", null, text(item)));
    });
    card.appendChild(ul);
  });
  return card;
}

function showDischargeSummary() {
  state.lastAnswer = { kind: "summary", prompt: null };
  state.view = "answer";
  renderAll();
  window.scrollTo(0, 0);
}

// ---------------------------------------------------------------------
// Speech: browser built-in speech synthesis only. Synthetic voice is
// labelled honestly as a stand-in for the recorded audio.
// ---------------------------------------------------------------------
function speak(textToSpeak) {
  if (!("speechSynthesis" in window)) {
    alert(t("audioUnavailable"));
    return;
  }
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(textToSpeak);
  utter.lang = state.lang === "te" ? "te-IN" : "en-IN";
  utter.rate = 0.9;
  window.speechSynthesis.speak(utter);
}

// ---------------------------------------------------------------------
// Demo time, reminders and log
// ---------------------------------------------------------------------
function renderSchedule() {
  $("clockLabel").textContent = formatMinutes(state.demoMinutes);
  renderReminders();
  renderLog();
}

function activeCaseData() {
  return DEMO_DATA.cases[state.activeCase];
}
function dueReminders() {
  return activeCaseData().reminders.filter(function (r) {
    return state.demoMinutes >= r.minutes;
  });
}
function renderReminders() {
  const area = $("reminderArea");
  area.innerHTML = "";
  const due = dueReminders();
  if (due.length === 0) {
    area.appendChild(el("p", "empty", t("noReminders")));
    return;
  }
  due.forEach(function (r) {
    const logged = state.log.some(function (entry) {
      return (
        entry.day === "today" &&
        (entry.caseId || "inpatient") === state.activeCase &&
        entry.reminderId === r.id
      );
    });
    const card = el("div", "reminder-card" + (logged ? " done" : ""));
    card.appendChild(el("p", "reminder-time", r.timeLabel + " - " + t("reminderDue")));
    card.appendChild(el("p", null, text(r.label)));
    if (logged) {
      card.appendChild(el("p", null, t("reminderLogged")));
    } else {
      const actions = el("div", "reminder-actions");
      const taken = el("button", "taken-btn", t("taken"));
      taken.type = "button";
      taken.addEventListener("click", function () { logDose(r, "taken"); });
      const skipped = el("button", "skipped-btn", t("skipped"));
      skipped.type = "button";
      skipped.addEventListener("click", function () { logDose(r, "skipped"); });
      actions.appendChild(taken);
      actions.appendChild(skipped);
      card.appendChild(actions);
    }
    area.appendChild(card);
  });
}
function logDose(reminder, status) {
  const already = state.log.some(function (entry) {
    return (
      entry.day === "today" &&
      (entry.caseId || "inpatient") === state.activeCase &&
      entry.reminderId === reminder.id
    );
  });
  if (already) return;
  state.log.push({
    caseId: state.activeCase,
    day: "today",
    reminderId: reminder.id,
    timeLabel: reminder.timeLabel,
    label: reminder.logLabel,
    status: status
  });
  saveLog();
  renderSchedule();
}
function renderLog() {
  const area = $("logArea");
  area.innerHTML = "";
  const caseTodayLog = state.log.filter(function (entry) {
    return (entry.caseId || "inpatient") === state.activeCase;
  });
  const entries = activeCaseData().seededLog.concat(caseTodayLog);
  if (entries.length === 0) {
    area.appendChild(el("p", "empty", t("logEmpty")));
    return;
  }
  const ul = el("ul", "log-list");
  entries.forEach(function (entry) {
    const dayLabel = entry.day === "today" ? t("today") : t("yesterday");
    const statusLabel = entry.status === "taken" ? t("taken") : t("skipped");
    const li = el("li", null, dayLabel + " " + entry.timeLabel + " - " + text(entry.label) + " - ");
    const span = el("span", entry.status === "taken" ? "status-taken" : "status-skipped", statusLabel);
    li.appendChild(span);
    ul.appendChild(li);
  });
  area.appendChild(ul);
}
function setDemoTime(minutes) {
  state.demoMinutes = minutes;
  activeCaseData().reminders.forEach(function (r) {
    if (state.demoMinutes >= r.minutes) state.fired[r.id] = true;
  });
  renderSchedule();
}

// ---------------------------------------------------------------------
// Wiring
// ---------------------------------------------------------------------
document.querySelectorAll(".view-btn").forEach(function (btn) {
  btn.addEventListener("click", function () {
    state.view = btn.getAttribute("data-view");
    renderAll();
    window.scrollTo(0, 0);
  });
});

document.querySelectorAll(".case-btn").forEach(function (btn) {
  btn.addEventListener("click", function () {
    state.activeCase = btn.getAttribute("data-case");
    state.lastAnswer = null;
    renderAll();
  });
});

$("langTe").addEventListener("click", function () {
  state.lang = "te";
  renderAll();
});
$("langEn").addEventListener("click", function () {
  state.lang = "en";
  renderAll();
});

$("micBtn").addEventListener("click", function () {
  const note = $("micNote");
  note.textContent = t("micKeyNote");
  note.hidden = false;
});

$("showSummaryBtn").addEventListener("click", function () {
  showDischargeSummary();
});

document.querySelectorAll(".time-btn[data-jump]").forEach(function (btn) {
  btn.addEventListener("click", function () {
    setDemoTime(state.demoMinutes + parseInt(btn.getAttribute("data-jump"), 10));
  });
});
document.querySelectorAll(".time-btn[data-jump-to]").forEach(function (btn) {
  btn.addEventListener("click", function () {
    setDemoTime(parseInt(btn.getAttribute("data-jump-to"), 10));
  });
});
$("resetTime").addEventListener("click", function () {
  state.demoMinutes = 8 * 60 + 45;
  state.fired = {};
  renderSchedule();
});

$("deleteDataBtn").addEventListener("click", function () {
  if (!window.confirm(t("deleteConfirm"))) return;
  state.log = [];
  state.lastAnswer = null;
  try {
    localStorage.removeItem(LOG_KEY);
  } catch (e) {
    // Storage may be unavailable; in-memory data is already cleared.
  }
  renderAll();
  alert(t("deleteDone"));
});

renderAll();
