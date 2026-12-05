/* ===== LINGUA DASTURI ===== */

// --- ПОДКЛЮЧЕНИЕ SUPABASE БЕЗ БИБЛИОТЕК ---
const supabaseUrl = 'https://cmchoaklrnahrhkcjzbz.supabase.co';
const supabaseKey = 'sb_publishable_2CsIMcXqe6cfEWOO1fKeKw_wgpwPJ9e';

async function supabaseRequest(table, method = 'GET', body = null, query = '') {
  const res = await fetch(`${supabaseUrl}/rest/v1/${table}${query}`, {
    method: method,
    headers: {
      'apikey': supabaseKey,
      'Authorization': `Bearer ${supabaseKey}`,
      'Content-Type': 'application/json',
      'Prefer': 'return=representation'
    },
    body: body ? JSON.stringify(body) : null
  });
  return await res.json();
}
// -------------------------------------------




const languages = {
  en: {
    name: "Ingliz tili", flag: "🇬🇧", native: "English", voice: "en-US",
    sentences: [
      ["Hello! How are you today?", "Salom! Bugun qalaysiz?"],
      ["My name is Samira. Nice to meet you.", "Mening ismim Samira. Tanishganimdan xursandman."],
      ["Could you help me, please?", "Iltimos, menga yordam bera olasizmi?"],
      ["I would like a cup of tea, please.", "Iltimos, menga bir piyola choy bering."],
      ["How do I get to the train station?", "Vokzalga qanday borsam bo‘ladi?"]
    ],
    quiz: [
      ["“Could you help me, please?” gapining tarjimasi qaysi?", ["Iltimos, menga yordam bera olasizmi?", "Men choy ichishni xohlayman.", "Bugun havo juda yaxshi."], 0],
      ["“Where is the nearest bus stop?” nimani anglatadi?", ["Eng yaqin avtobus bekati qayerda?", "Siz qayerda yashaysiz?", "Avtobus qachon keladi?"], 0],
      ["“Nice to meet you.” tarjimasini tanlang.", ["Tanishganimdan xursandman.", "Sizni kutyapman.", "Yaxshi dam oling."], 0],
      ["“I would like a cup of tea.” nimani anglatadi?", ["Bir piyola choy xohlayman.", "Choy juda issiq.", "Sizga choy yoqadimi?"], 0],
      ["“How are you today?” tarjimasi qaysi?", ["Bugun qalaysiz?", "Bugun nima qilasiz?", "Bugun qayerga borasiz?"], 0]
    ],
    cert: ["Certificate of Achievement", "This certificate is proudly presented to", "for successfully completing the monthly language learning goal in", "Issued on", "English"],
    video: ["Inglizcha tanishuv", "Sayohat uchun iboralar", "Kundalik suhbat", "Talaffuz mashqi"]
  },
  it: {
    name: "IT ingliz tili", flag: "💻", native: "IT English", voice: "en-US",
    sentences: [
      ["Could you share the project repository?", "Loyihaning kod repozitoriysini ulasha olasizmi?"],
      ["The server is down, so the website is unavailable.", "Server ishlamayapti, shuning uchun veb-sayt ochilmayapti."],
      ["Please update the software to the latest version.", "Iltimos, dasturiy ta’minotni eng so‘nggi versiyaga yangilang."],
      ["I found a bug in the login process.", "Kirish jarayonida xatolik topdim."],
      ["Let's review the code before deployment.", "Joylashdan oldin kodni ko‘rib chiqaylik."]
    ],
    quiz: [
      ["“Could you share the project repository?” nimani anglatadi?", ["Loyihaning kod repozitoriysini ulasha olasizmi?", "Serverni qayta yoqa olasizmi?", "Parolni o‘zgartirib bera olasizmi?"], 0],
      ["“The server is down.” tarjimasi qaysi?", ["Server ishlamayapti.", "Server yangilandi.", "Server juda tez."], 0],
      ["“Please update the software.” nimani anglatadi?", ["Iltimos, dasturiy ta’minotni yangilang.", "Iltimos, dasturni o‘chirib tashlang.", "Dastur yaxshi ishlayapti."], 0],
      ["“I found a bug in the login process.” tarjimasini tanlang.", ["Kirish jarayonida xatolik topdim.", "Parolimni unutib qo‘ydim.", "Hisobimga muvaffaqiyatli kirdim."], 0],
      ["“Let's review the code before deployment.” nimani anglatadi?", ["Joylashdan oldin kodni ko‘rib chiqaylik.", "Kod allaqachon o‘chirildi.", "Dasturni hozir yuklab olaylik."], 0]
    ],
    cert: ["Certificate of IT English", "This certificate is proudly presented to", "for successfully completing the monthly IT English learning goal in", "Issued on", "IT English"],
    video: ["Texnik ingliz tili", "Git va dasturlash atamalari", "IT ish suhbatiga tayyorgarlik", "Texnik hujjatlarni o‘qish"]
  },
  tr: {
    name: "Turk tili", flag: "🇹🇷", native: "Türkçe", voice: "tr-TR",
    sentences: [
      ["Merhaba! Bugün nasılsınız?", "Salom! Bugun qalaysiz?"],
      ["Benim adım Samira. Tanıştığıma memnun oldum.", "Mening ismim Samira. Tanishganimdan xursandman."],
      ["Bana yardım edebilir misiniz, lütfen?", "Iltimos, menga yordam bera olasizmi?"],
      ["Bir fincan çay istiyorum, lütfen.", "Iltimos, menga bir piyola choy bering."],
      ["Tren istasyonuna nasıl gidebilirim?", "Vokzalga qanday borsam bo‘ladi?"]
    ],
    quiz: [
      ["“Bana yardım edebilir misiniz?” gapining tarjimasi qaysi?", ["Iltimos, menga yordam bera olasizmi?", "Men uyga ketyapman.", "Bugun havo sovuq."], 0],
      ["“En yakın otobüs durağı nerede?” nimani anglatadi?", ["Eng yaqin avtobus bekati qayerda?", "Siz qayerda ishlaysiz?", "Avtobus qimmatmi?"], 0],
      ["“Tanıştığıma memnun oldum.” tarjimasini tanlang.", ["Tanishganimdan xursandman.", "Sizni ko‘rmayapman.", "Yaxshi dam oling."], 0],
      ["“Bir fincan çay istiyorum.” nimani anglatadi?", ["Bir piyola choy xohlayman.", "Choy juda achchiq.", "Siz choy ichasizmi?"], 0],
      ["“Bugün nasılsınız?” tarjimasi qaysi?", ["Bugun qalaysiz?", "Bugun qayerga borasiz?", "Bugun nima pishirdingiz?"], 0]
    ],
    cert: ["Başarı Sertifikası", "Bu sertifika gururla sunulmuştur:", "aylık dil öğrenme hedefini başarıyla tamamladığı için:", "Veriliş tarihi", "Türkçe"],
    video: ["Türkçe tanışma", "Seyahat ifadeleri", "Günlük konuşma", "Telaffuz alıştırması"]
  },
  ru: {
    name: "Rus tili", flag: "🇷🇺", native: "Русский", voice: "ru-RU",
    sentences: [
      ["Здравствуйте! Как у вас сегодня дела?", "Salom! Bugun qalaysiz?"],
      ["Меня зовут Самира. Очень приятно.", "Mening ismim Samira. Tanishganimdan xursandman."],
      ["Не могли бы вы мне помочь, пожалуйста?", "Iltimos, menga yordam bera olasizmi?"],
      ["Мне, пожалуйста, чашку чая.", "Iltimos, menga bir piyola choy bering."],
      ["Как добраться до вокзала?", "Vokzalga qanday borsam bo‘ladi?"]
    ],
    quiz: [
      ["“Не могли бы вы мне помочь?” gapining tarjimasi qaysi?", ["Iltimos, menga yordam bera olasizmi?", "Men choy ichyapman.", "Bu yer qayerda?"], 0],
      ["“Где ближайшая автобусная остановка?” nimani anglatadi?", ["Eng yaqin avtobus bekati qayerda?", "Avtobus qachon ketadi?", "Bekat uzoqdami?"], 0],
      ["“Очень приятно.” tarjimasini tanlang.", ["Tanishganimdan xursandman.", "Juda chiroyli.", "Iltimos, kuting."], 0],
      ["“Мне чашку чая, пожалуйста.” nimani anglatadi?", ["Iltimos, menga bir piyola choy.", "Choyni yoqtiraman.", "Choy sovib qoldi."], 0],
      ["“Как у вас сегодня дела?” tarjimasi qaysi?", ["Bugun qalaysiz?", "Bugun nima bo‘ldi?", "Bugun havo qanday?"], 0]
    ],
    cert: ["Сертификат достижений", "Настоящий сертификат вручается", "за успешное выполнение ежемесячной цели по изучению языка:", "Дата выдачи", "Русский язык"],
    video: ["Знакомство на русском", "Фразы для путешествий", "Повседневный разговор", "Практика произношения"]
  },
  ko: {
    name: "Koreys tili", flag: "🇰🇷", native: "한국어", voice: "ko-KR",
    sentences: [
      ["안녕하세요! 오늘 어떻게 지내세요?", "Salom! Bugun qalaysiz?"],
      ["제 이름은 사미라예요. 만나서 반가워요.", "Mening ismim Samira. Tanishganimdan xursandman."],
      ["도와주시겠어요?", "Iltimos, menga yordam bera olasizmi?"],
      ["차 한 잔 주세요.", "Iltimos, menga bir piyola choy bering."],
      ["기차역에 어떻게 가요?", "Vokzalga qanday borsam bo‘ladi?"]
    ],
    quiz: [
      ["“도와주시겠어요?” gapining tarjimasi qaysi?", ["Iltimos, menga yordam bera olasizmi?", "Men choy ichaman.", "Uyingiz qayerda?"], 0],
      ["“가장 가까운 버스 정류장이 어디예요?” nimani anglatadi?", ["Eng yaqin avtobus bekati qayerda?", "Avtobus necha pul?", "Bekat bugun ochiqmi?"], 0],
      ["“만나서 반가워요.” tarjimasini tanlang.", ["Tanishganimdan xursandman.", "Sizni sog‘indim.", "Yaxshi boring."], 0],
      ["“차 한 잔 주세요.” nimani anglatadi?", ["Iltimos, bir piyola choy bering.", "Choy ichishni yoqtiraman.", "Choy juda issiq."], 0],
      ["“오늘 어떻게 지내세요?” tarjimasi qaysi?", ["Bugun qalaysiz?", "Bugun qayerga borasiz?", "Bugun kim bilan keldingiz?"], 0]
    ],
    cert: ["성취 인증서", "이 인증서를 다음 분께 드립니다", "월간 언어 학습 목표를 성공적으로 달성하였습니다:", "발급일", "한국어"],
    video: ["한국어로 자기소개", "여행에 필요한 표현", "일상 회화", "발음 연습"]
  },
  zh: {
    name: "Xitoy tili", flag: "🇨🇳", native: "中文", voice: "zh-CN",
    sentences: [
      ["你好！你今天过得怎么样？", "Salom! Bugun qalaysiz?"],
      ["我叫萨米拉。很高兴认识你。", "Mening ismim Samira. Tanishganimdan xursandman."],
      ["请问，你能帮我一下吗？", "Iltimos, menga yordam bera olasizmi?"],
      ["请给我一杯茶。", "Iltimos, menga bir piyola choy bering."],
      ["请问，火车站怎么走？", "Vokzalga qanday borsam bo‘ladi?"]
    ],
    quiz: [
      ["“请问，你能帮我一下吗？” gapining tarjimasi qaysi?", ["Iltimos, menga yordam bera olasizmi?", "Men choy ichmoqchiman.", "Bugun qayerga borasiz?"], 0],
      ["“最近的公交车站在哪里？” nimani anglatadi?", ["Eng yaqin avtobus bekati qayerda?", "Avtobus qachon keladi?", "Bekat uzoqmi?"], 0],
      ["“很高兴认识你。” tarjimasini tanlang.", ["Tanishganimdan xursandman.", "Sizni kutib olaman.", "Ko‘rishguncha."], 0],
      ["“请给我一杯茶。” nimani anglatadi?", ["Iltimos, menga bir piyola choy bering.", "Choyni qayerdan olaman?", "Siz choy ichasizmi?"], 0],
      ["“你今天过得怎么样？” tarjimasi qaysi?", ["Bugun qalaysiz?", "Bugun nima yedingiz?", "Bugun qayerda ishlaysiz?"], 0]
    ],
    cert: ["成就证书", "特此授予", "以表彰其成功完成本月语言学习目标：", "颁发日期", "中文"],
    video: ["中文自我介绍", "旅行常用表达", "日常对话", "发音练习"]
  }
};

const viewNames = { home: "Bosh sahifa", lessons: "Gaplar bilan dars", videos: "Videolar", quiz: "Test", cert: "Sertifikat" };
const learningStoragePrefix = "lingua-learning-v1-";
const authAccountsKey = "lingua-local-accounts-v1";
const authSessionKey = "lingua-local-session-v1";
const authIterations = 120000;
let storageKey = "lingua-learning-v1";
let data = loadData();
let authMode = "login";
let currentView = "home";
let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;
let quizQuestions = [];
let toastTimer;

let currentAccountEmail = "";

function loadData() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
    return {
      language: languages[saved.language] ? saved.language : "en",
      name: typeof saved.name === "string" ? saved.name : "O‘quvchi",
      lessons: saved.lessons && typeof saved.lessons === "object" ? saved.lessons : {},
      bestScores: saved.bestScores && typeof saved.bestScores === "object" ? saved.bestScores : {},
      usage: saved.usage && typeof saved.usage === "object" ? saved.usage : {},
      days: Array.isArray(saved.days) ? saved.days : []
    };
  } catch (error) {
    return { language: "en", name: "O‘quvchi", lessons: {}, bestScores: {}, usage: {}, days: [] };
  }
}

// Сохраняет локально для мгновенной работы И отправляет весь прогресс в Supabase
function saveData() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(data));
  } catch (error) {
    console.warn("Lingua: lokal saqlash xatosi", error);
  }

  if (currentAccountEmail) {
    supabaseRequest(
      "lingua_accounts",
      "PATCH",
      {
        name: data.name,
        progress_data: data,
        updated_at: new Date().toISOString()
      },
      `?email=eq.${encodeURIComponent(currentAccountEmail)}`
    ).catch(err => console.warn("Supabase sinxronizatsiya xatosi:", err));
  }
}

function showAuthMessage(message, success) {
  const element = document.getElementById("auth-message");
  element.textContent = message;
  element.classList.toggle("success", Boolean(success));
}

function setAuthMode(mode) {
  authMode = mode;
  const registering = mode === "register";
  document.getElementById("login-tab").classList.toggle("active", !registering);
  document.getElementById("login-tab").setAttribute("aria-selected", String(!registering));
  document.getElementById("register-tab").classList.toggle("active", registering);
  document.getElementById("register-tab").setAttribute("aria-selected", String(registering));
  document.getElementById("name-field").hidden = !registering;
  document.getElementById("confirm-field").hidden = !registering;
  document.getElementById("auth-name").required = registering;
  document.getElementById("auth-confirm").required = registering;
  document.getElementById("auth-password").autocomplete = registering ? "new-password" : "current-password";
  document.getElementById("auth-title").textContent = registering ? "Hisob yarating" : "Xush kelibsiz!";
  document.getElementById("auth-subtitle").textContent = registering
    ? "O‘rganishni boshlash uchun ma’lumotlaringizni kiriting."
    : "Hisobingizga kiring va o‘rganishni davom ettiring.";
  document.getElementById("auth-submit").textContent = registering ? "Ro‘yxatdan o‘tish" : "Kirish";
  document.getElementById("auth-name").value = "";
  document.getElementById("auth-confirm").value = "";
  showAuthMessage("", false);
}

function createSalt() {
  return Array.from(crypto.getRandomValues(new Uint8Array(16)), byte => byte.toString(16).padStart(2, "0")).join("");
}

async function hashPassword(password, saltHex) {
  const salt = new Uint8Array(saltHex.match(/.{2}/g).map(value => parseInt(value, 16)));
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({
    name: "PBKDF2",
    salt: salt,
    iterations: authIterations,
    hash: "SHA-256"
  }, key, 256);
  return Array.from(new Uint8Array(bits), byte => byte.toString(16).padStart(2, "0")).join("");
}

function hashesMatch(left, right) {
  if (typeof left !== "string" || typeof right !== "string" || left.length !== right.length) return false;
  let difference = 0;
  for (let index = 0; index < left.length; index += 1) difference |= left.charCodeAt(index) ^ right.charCodeAt(index);
  return difference === 0;
}

function openAccount(account) {
  currentAccountEmail = account.email;
  storageKey = learningStoragePrefix + encodeURIComponent(account.email);

  if (account.progress_data && typeof account.progress_data === "object" && Object.keys(account.progress_data).length > 0) {
    localStorage.setItem(storageKey, JSON.stringify(account.progress_data));
  }

  data = loadData();
  data.name = account.name;
  saveData();
  document.getElementById("app-shell").classList.add("authenticated");
  document.getElementById("auth-screen").hidden = true;
  render();
}

async function restoreLocalSession() {
  try {
    const email = localStorage.getItem(authSessionKey);
    if (!email) return;
    const rows = await supabaseRequest("lingua_accounts", "GET", null, `?email=eq.${encodeURIComponent(email)}`);
    if (Array.isArray(rows) && rows.length > 0) {
      openAccount(rows[0]);
    } else {
      localStorage.removeItem(authSessionKey);
    }
  } catch (error) {
    console.error("Lingua: Supabase sessiyani tiklab bo‘lmadi.", error);
  }
}

async function submitAuth(event) {
  event.preventDefault();
  showAuthMessage("", false);
  const submit = document.getElementById("auth-submit");
  const email = document.getElementById("auth-email").value.trim().toLowerCase();
  const password = document.getElementById("auth-password").value;
  const name = document.getElementById("auth-name").value.trim();
  submit.disabled = true;
  try {
    const existing = await supabaseRequest("lingua_accounts", "GET", null, `?email=eq.${encodeURIComponent(email)}`);
    let account;

    if (authMode === "register") {
      if (name.length < 2) {
        showAuthMessage("Ismingizni kamida 2 ta harf bilan kiriting.", false);
        return;
      }
      if (password.length < 8) {
        showAuthMessage("Parol kamida 8 ta belgidan iborat bo‘lsin.", false);
        return;
      }
      if (password !== document.getElementById("auth-confirm").value) {
        showAuthMessage("Kiritilgan parollar bir-biriga mos emas.", false);
        return;
      }
      if (Array.isArray(existing) && existing.length > 0) {
        showAuthMessage("Bu email bilan akkaunt mavjud. Kirish bo‘limidan foydalaning.", false);
        return;
      }
      const salt = createSalt();
      const passwordHash = await hashPassword(password, salt);
      const created = await supabaseRequest("lingua_accounts", "POST", {
        email: email,
        name: name,
        salt: salt,
        password_hash: passwordHash,
        progress_data: {}
      });
      if (!Array.isArray(created) || created.length === 0) {
        throw new Error(created?.message || "Supabase yaratish xatosi");
      }
      account = created[0];
    } else {
      account = Array.isArray(existing) ? existing[0] : null;
      if (!account || !hashesMatch(await hashPassword(password, account.salt), account.password_hash)) {
        showAuthMessage("Email yoki parol noto‘g‘ri.", false);
        return;
      }
    }
    localStorage.setItem(authSessionKey, account.email);
    openAccount(account);
  } catch (error) {
    console.error("Lingua: Supabase auth xatosi:", error);
    showAuthMessage("Server bilan bog‘lanib bo‘lmadi. Internetni tekshiring.", false);
  } finally {
    submit.disabled = false;
  }
}

function signOut() {
  currentAccountEmail = "";
  localStorage.removeItem(authSessionKey);
  document.getElementById("app-shell").classList.remove("authenticated");
  document.getElementById("auth-screen").hidden = false;
  document.getElementById("auth-form").reset();
  setAuthMode("login");
}


function currentLanguage() { return languages[data.language]; }
function todayKey() {
  const date = new Date();
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
}
function monthKey() { return todayKey().slice(0, 7); }
function langState() {
  if (!data.lessons[data.language]) data.lessons[data.language] = { completed: [], days: {} };
  const state = data.lessons[data.language];
  if (!Array.isArray(state.completed)) state.completed = [];
  if (!state.days || typeof state.days !== "object") state.days = {};
  return state;
}
function recordStudy() {
  const state = langState();
  state.days[todayKey()] = true;
  if (!data.days.includes(todayKey())) data.days.push(todayKey());
  saveData();
}
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}
function updateView(view) {
  currentView = view;
  document.querySelectorAll(".view").forEach(el => el.classList.toggle("active", el.id === view + "-view"));
  document.querySelectorAll(".nav button").forEach(button => button.classList.toggle("active", button.dataset.view === view));
  document.getElementById("crumb").textContent = viewNames[view];
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (view === "quiz") startQuiz();
  if (view === "cert") renderCertificate();
}
function render() {
  const lang = currentLanguage();
  const today = todayKey();
  const state = langState();
  document.getElementById("language").value = data.language;
  document.getElementById("profile-name").textContent = data.name;
  document.getElementById("greeting-name").textContent = data.name;
  document.getElementById("avatar").textContent = (data.name.trim()[0] || "O").toUpperCase();
  document.getElementById("hero-flag").textContent = lang.flag;
  document.getElementById("hero-language").textContent = lang.name;
  document.getElementById("home-phrase").textContent = lang.sentences[0][0];
  document.getElementById("home-translation").textContent = lang.sentences[0][1];
  const todayCount = state.days[today] ? Math.min(5, Number(state.days[today + "-count"] || 1)) : 0;
  document.getElementById("today-count").textContent = todayCount;
  document.getElementById("daily-progress").style.width = Math.min(100, todayCount * 20) + "%";
  document.getElementById("goal-percent").textContent = Math.min(100, todayCount * 20) + "%";
  document.getElementById("total-count").textContent = state.completed.length;
  document.getElementById("ai-minutes").textContent = (data.usage[data.language] || 0) + " marta";
  document.getElementById("streak-count").textContent = calculateStreak(state.days) + " kun";
  document.getElementById("home-lesson-title").textContent = data.language === "en" ? "Tanishuv va salomlashish" : lang.name + "da tanishuv va salomlashish";
  document.getElementById("ai-note").hidden = true;
  renderLessons();
  renderVideos();
  renderCertificate();
  if (currentView === "quiz") renderQuestion();
}
function calculateStreak(days) {
  let count = 0;
  const date = new Date();
  while (true) {
    const key = [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
    if (!days[key]) break;
    count += 1;
    date.setDate(date.getDate() - 1);
  }
  return count;
}
function renderLessons() {
  const list = document.getElementById("sentence-list");
  const lang = currentLanguage();
  const state = langState();
  list.innerHTML = lang.sentences.map((sentence, index) => {
    const done = Boolean(state.days[monthKey() + "-lesson-" + index]);
    return `<article class="card sentence-item">
      <div class="phrase-top"><div><span class="phrase-label">GAP ${index + 1} · ${done ? "BAJARILDI ✓" : "YANGI IBORA"}</span><div class="phrase-original">${escapeHTML(sentence[0])}</div><p class="phrase-translation">${escapeHTML(sentence[1])}</p></div>
      <button class="sound-button speak-button" data-index="${index}" aria-label="Gapni eshitish">🔊</button></div>
      <div class="phrase-actions"><button class="${done ? "outline-button" : "primary-button"} complete-lesson" data-index="${index}" ${done ? "disabled" : ""}>${done ? "Bajarildi ✓" : "Darsni tugatdim"}</button><button class="outline-button speak-button" data-index="${index}">Tinglash</button></div>
    </article>`;
  }).join("");
}
function renderVideos() {
  const lang = currentLanguage();
  const topics = lang.video;
  const icons = ["👋", "🧳", "☕", "🎧"];
  document.getElementById("video-grid").innerHTML = topics.map((topic, index) => {
    const query = encodeURIComponent(topic + " " + lang.native + " beginner");
    return `<article class="card video-card"><div class="video-art" aria-hidden="true">${icons[index]}</div><div class="video-info"><h3>${escapeHTML(topic)}</h3><p>${lang.name} · Boshlang‘ich daraja</p><a class="outline-button" href="https://www.youtube.com/results?search_query=${query}" target="_blank" rel="noopener noreferrer">YouTube’da ko‘rish ↗</a></div></article>`;
  }).join("");
}
function renderCertificate() {
  const lang = currentLanguage();
  const cert = lang.cert;
  const state = langState();
  const monthLessons = state.completed.filter(index => state.days[monthKey() + "-lesson-" + index]);
  const monthCount = monthLessons.length;
  const score = data.bestScores[data.language + "-" + monthKey()] || 0;
  const unlocked = monthCount >= 5 && score >= 80;
  document.getElementById("lesson-progress").textContent = monthCount;
  document.getElementById("lesson-progress-bar").style.width = Math.min(100, monthCount * 20) + "%";
  document.getElementById("best-score").textContent = score ? score + "%" : "Hali topshirilmagan";
  document.getElementById("cert-status").textContent = unlocked
    ? "Tabriklaymiz! Oylik sertifikatingiz tayyor."
    : "Sertifikat uchun " + Math.max(0, 5 - monthCount) + " ta dars va kamida 80% test natijasi kerak.";
  document.getElementById("cert-title").textContent = cert[0];
  document.getElementById("cert-intro").textContent = cert[1];
  document.getElementById("cert-body").textContent = cert[2];
  document.getElementById("cert-language").textContent = cert[4];
  document.getElementById("cert-date").textContent = cert[3] + ": " + new Date().toLocaleDateString(data.language === "zh" ? "zh-CN" : data.language === "ko" ? "ko-KR" : data.language === "ru" ? "ru-RU" : data.language === "tr" ? "tr-TR" : "en-GB", { year: "numeric", month: "long", day: "numeric" });
  document.getElementById("print-certificate").disabled = !unlocked;
  document.getElementById("student-name").value = data.name;
}
function markLesson(index) {
  const state = langState();
  if (state.days[monthKey() + "-lesson-" + index]) return;
  if (!state.completed.includes(index)) state.completed.push(index);
  recordStudy();
  state.days[monthKey() + "-lesson-" + index] = true;
  state.days[todayKey() + "-count"] = Math.min(5, Number(state.days[todayKey() + "-count"] || 0) + 1);
  saveData();
  render();
  showToast("Dars bajarildi — ajoyib! 🎉");
}
function speak(index) {
  if (!("speechSynthesis" in window)) {
    showToast("Bu brauzer ovoz chiqarib o‘qishni qo‘llab-quvvatlamaydi.");
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(currentLanguage().sentences[index][0]);
  utterance.lang = currentLanguage().voice;
  window.speechSynthesis.speak(utterance);
}
function startQuiz() {
  quizIndex = 0;
  quizScore = 0;
  quizAnswered = false;
  quizQuestions = currentLanguage().quiz.map(question => {
    const answers = question[1].map((text, index) => ({ text: text, correct: index === question[2] }));
    for (let index = answers.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [answers[index], answers[swapIndex]] = [answers[swapIndex], answers[index]];
    }
    return [question[0], answers.map(answer => answer.text), answers.findIndex(answer => answer.correct)];
  });
  document.getElementById("quiz-next").hidden = true;
  renderQuestion();
}
function renderQuestion() {
  const questions = quizQuestions;
  if (quizIndex >= questions.length) {
    const score = Math.round(quizScore / questions.length * 100);
    const scoreKey = data.language + "-" + monthKey();
    data.bestScores[scoreKey] = Math.max(data.bestScores[scoreKey] || 0, score);
    saveData();
    document.getElementById("question-count").textContent = "Test yakunlandi";
    document.getElementById("quiz-score").textContent = "Natija: " + score + "%";
    document.getElementById("quiz-progress").style.width = "100%";
    document.getElementById("quiz-question").textContent = score >= 80 ? "Ajoyib natija! 🎉 Sertifikat maqsadingizga yaqinlashdingiz." : "Yaxshi urinish! Gaplarni takrorlab, testni yana topshiring.";
    document.getElementById("answer-list").innerHTML = "";
    document.getElementById("quiz-feedback").textContent = score >= 80 ? "Testdan " + score + "% oldingiz." : "Sertifikat uchun kamida 80% kerak. Qayta urinib ko‘ring!";
    const next = document.getElementById("quiz-next");
    next.textContent = "Testni qayta topshirish ↻";
    next.hidden = false;
    next.dataset.restart = "true";
    renderCertificate();
    return;
  }
  const question = questions[quizIndex];
  document.getElementById("question-count").textContent = "Savol " + (quizIndex + 1) + " / " + questions.length;
  document.getElementById("quiz-score").textContent = "To‘g‘ri: " + quizScore;
  document.getElementById("quiz-progress").style.width = (quizIndex / questions.length * 100) + "%";
  document.getElementById("quiz-question").textContent = question[0];
  document.getElementById("quiz-feedback").textContent = "";
  document.getElementById("quiz-next").hidden = true;
  document.getElementById("quiz-next").dataset.restart = "false";
  quizAnswered = false;
  document.getElementById("answer-list").innerHTML = question[1].map((answer, index) => `<button class="answer-option" data-answer="${index}">${escapeHTML(answer)}</button>`).join("");
}
function answerQuestion(index) {
  if (quizAnswered) return;
  quizAnswered = true;
  const correct = quizQuestions[quizIndex][2];
  const buttons = Array.from(document.querySelectorAll(".answer-option"));
  buttons.forEach((button, buttonIndex) => {
    if (buttonIndex === correct) button.classList.add("correct");
    else if (buttonIndex === index) button.classList.add("incorrect");
    button.disabled = true;
  });
  if (index === correct) {
    quizScore += 1;
    document.getElementById("quiz-feedback").textContent = "To‘g‘ri javob! Barakalla. ✓";
  } else {
    document.getElementById("quiz-feedback").textContent = "Bu safar xato. To‘g‘ri javob yashil rangda ko‘rsatildi.";
  }
  document.getElementById("quiz-score").textContent = "To‘g‘ri: " + quizScore;
  recordStudy();
  const next = document.getElementById("quiz-next");
  next.hidden = false;
  next.textContent = quizIndex === quizQuestions.length - 1 ? "Natijani ko‘rish →" : "Keyingi savol →";
}

document.querySelectorAll(".nav button").forEach(button => button.addEventListener("click", () => updateView(button.dataset.view)));
document.querySelectorAll("[data-go]").forEach(button => button.addEventListener("click", () => updateView(button.dataset.go)));
document.getElementById("language").addEventListener("change", event => {
  data.language = event.target.value;
  saveData();
  render();
});
document.getElementById("home-speak").addEventListener("click", () => speak(0));
document.getElementById("home-learn").addEventListener("click", () => {
  const state = langState();
  const next = currentLanguage().sentences.findIndex((sentence, index) => !state.days[monthKey() + "-lesson-" + index]);
  if (next === -1) showToast("Bu oy uchun barcha darslar bajarildi. Zo‘r!");
  else markLesson(next);
});
document.getElementById("sentence-list").addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  const index = Number(button.dataset.index);
  if (button.classList.contains("speak-button")) speak(index);
  if (button.classList.contains("complete-lesson")) markLesson(index);
});
document.getElementById("ai-coach").addEventListener("click", () => {
  const lang = currentLanguage();
  const note = document.getElementById("ai-note");
  note.innerHTML = "<strong>AI murabbiy · demo:</strong> “" + escapeHTML(lang.sentences[0][0]) + "” — " + escapeHTML(lang.sentences[0][1]) + " Gapni tinglang va ovoz chiqarib takrorlang. Bu izoh avtomatik demo, tashqi AI xizmatiga ulanmagan.";
  note.hidden = false;
  data.usage[data.language] = (data.usage[data.language] || 0) + 1;
  recordStudy();
  render();
  document.getElementById("ai-note").hidden = false;
  showToast("Mashq faolligi ushbu qurilmada qayd etildi.");
});
document.getElementById("answer-list").addEventListener("click", event => {
  const button = event.target.closest(".answer-option");
  if (button) answerQuestion(Number(button.dataset.answer));
});
document.getElementById("quiz-next").addEventListener("click", event => {
  if (event.currentTarget.dataset.restart === "true") startQuiz();
  else { quizIndex += 1; renderQuestion(); }
});
document.getElementById("student-name").addEventListener("input", event => {
  data.name = event.target.value;
  document.getElementById("profile-name").textContent = data.name || "O‘quvchi";
  document.getElementById("greeting-name").textContent = data.name || "O‘quvchi";
  document.getElementById("avatar").textContent = (data.name.trim()[0] || "O").toUpperCase();
  saveData();
  try {
    const email = localStorage.getItem(authSessionKey);
    const accounts = readLocalAccounts();
    const account = accounts.find(item => item.email === email);
    if (account) {
      account.name = data.name || "O‘quvchi";
      writeLocalAccounts(accounts);
    }
  } catch (error) {
    console.error("Lingua: akkaunt nomini yangilab bo‘lmadi.", error);
    showToast("Ism akkauntga saqlanmadi.");
  }
});
document.getElementById("print-certificate").addEventListener("click", () => window.print());
document.getElementById("login-tab").addEventListener("click", () => setAuthMode("login"));
document.getElementById("register-tab").addEventListener("click", () => setAuthMode("register"));
document.getElementById("auth-form").addEventListener("submit", submitAuth);
document.getElementById("logout-button").addEventListener("click", signOut);
document.getElementById("toggle-password").addEventListener("click", event => {
  const input = document.getElementById("auth-password");
  input.type = input.type === "password" ? "text" : "password";
  event.currentTarget.textContent = input.type === "password" ? "Ko‘rsatish" : "Yashirish";
});
document.getElementById("toggle-confirm").addEventListener("click", event => {
  const input = document.getElementById("auth-confirm");
  input.type = input.type === "password" ? "text" : "password";
  event.currentTarget.textContent = input.type === "password" ? "Ko‘rsatish" : "Yashirish";
});
render();
restoreLocalSession();


/* ============================================================
   LANDING ⇄ AUTH ⇄ APP o‘tishlari
   ============================================================ */
(function () {
  const landing = document.getElementById('landing');
  const authScreen = document.getElementById('auth-screen');
  const appShell = document.getElementById('app-shell');

  function showLanding() {
    landing.hidden = false;
    authScreen.hidden = true;
    document.body.classList.add('on-landing');
    window.scrollTo(0, 0);
  }
  function showAuth(mode) {
    landing.hidden = true;
    authScreen.hidden = false;
    document.body.classList.remove('on-landing');
    if (mode) setAuthMode(mode);
    window.scrollTo(0, 0);
    const email = document.getElementById('auth-email');
    if (email) email.focus({ preventScroll: true });
  }

  // Landingdagi barcha "Bepul boshlash / Kirish / Platformaga o‘tish" tugmalari
  document.querySelectorAll('[data-open-auth]').forEach((el) => {
    el.addEventListener('click', (e) => { e.preventDefault(); showAuth('register'); });
  });
  // "Kirish" (nav) — login oynasini ochadi
  const navLogin = document.querySelector('#landing nav [data-open-auth]');
  if (navLogin) navLogin.addEventListener('click', (e) => { e.stopImmediatePropagation(); showAuth('login'); }, true);

  document.getElementById('auth-back').addEventListener('click', showLanding);

  // Kirgandan keyin landing yashirinadi (openAccount ichidan keyin kuzatamiz)
  new MutationObserver(() => {
    if (appShell.classList.contains('authenticated')) {
      landing.hidden = true;
      document.body.classList.remove('on-landing');
    } else if (authScreen.hidden && landing.hidden) {
      showLanding(); // chiqib ketganda — landingga qaytadi
    }
  }).observe(appShell, { attributes: true, attributeFilter: ['class'] });

  // Avval kirgan foydalanuvchi bo‘lsa, landing ko‘rinmasin
  try {
    if (localStorage.getItem(authSessionKey)) {
      landing.hidden = true;
      document.body.classList.remove('on-landing');
    }
  } catch (e) {}

  // Pufakchalar
  const box = document.getElementById('bubbles');
  for (let i = 0; i < 12; i++) {
    const d = document.createElement('div');
    const s = 20 + Math.random() * 70;
    d.className = 'b';
    d.style.cssText =
      `width:${s}px;height:${s}px;left:${Math.random() * 100}%;` +
      `animation-duration:${8 + Math.random() * 12}s;animation-delay:-${Math.random() * 14}s`;
    box.appendChild(d);
  }

  // Scroll qilganda elementlar paydo bo‘lishi
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('#landing .rev').forEach((el) => io.observe(el));
})();
