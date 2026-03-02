// Navigatsiya: sidebar va yuqori menyu
const sections = document.querySelectorAll(".section");
const sidebarItems = document.querySelectorAll(".sidebar__item");
const navItems = document.querySelectorAll(".nav__item");
const heroCards = document.querySelectorAll(".hero-card");
const protoCards = document.querySelectorAll(".proto-card");
const codeRunButtons = document.querySelectorAll(".code-run");

function showSection(id) {
  sections.forEach((sec) => {
    sec.classList.toggle("section--active", sec.id === id);
  });
  sidebarItems.forEach((item) => {
    item.classList.toggle(
      "sidebar__item--active",
      item.getAttribute("data-section") === id,
    );
  });
}

sidebarItems.forEach((item) => {
  item.addEventListener("click", () => {
    const id = item.getAttribute("data-section");
    showSection(id);
  });
});

navItems.forEach((btn) => {
  btn.addEventListener("click", () => {
    const id = btn.getAttribute("data-section");
    showSection(id);
  });
});

heroCards.forEach((card) => {
  card.addEventListener("click", () => {
    const id = card.getAttribute("data-section");
    showSection(id);
  });
});

// Protokol kartalari (faqat matnni almashtiradi)
const protoPanel = document.getElementById("proto-panel");
const protoDiagram = document.getElementById("proto-diagram");
const protoDescriptions = {
  tls:
    "TLS/HTTPS — brauzer va server orasidagi aloqani shifrlovchi protokol. Siz login sahifasiga parol kiritganingizda, TLS parolni tarmoq orqali o'qib olishdan himoya qiladi. Lekin agar parolning o'zi juda oddiy bo'lsa, brute-force va credential stuffing baribir xavf tug'diradi.",
  pake:
    "PAKE (Password Authenticated Key Exchange) va SRP — parolni to'g'ridan-to'g'ri yubormasdan, ikkala tomon ham bir xil parolga ega ekanini matematik isbotlashga harakat qiladi. Serverda parolning o'zi emas, maxsus \"verifier\" saqlanadi, bu offline hujumlarni sezilarli darajada qiyinlashtiradi.",
  kerberos:
    "Kerberos — ko'plab universitet va korporativ tarmoqlarda ishlatiladigan autentifikatsiya protokoli. Siz bir marta parol bilan tizimga kirasiz, so'ng maxsus kriptografik \"tiket\"lar orqali boshqa xizmatlarga parolsiz kirishingiz mumkin. Bunda vaqt tamg'alari va maxfiy kalitlar hisobiga qayta ishlatish (replay) hujumlari cheklanadi.",
  ssh:
    "SSH — serverga masofadan xavfsiz ulanadigan protokol. Dastlab ko'p joyda parol bilan kirish ishlatilgan, hozir esa ko'pincha ochiq/yopiq kalitli autentifikatsiya tavsiya etiladi. Bu parolni butunlay olib tashlab, kalitni o'g'irlashni juda qiyinlashtiradi.",
};

function setProto(proto) {
  if (!protoPanel) return;
  protoCards.forEach((card) => {
    card.classList.toggle(
      "proto-card--active",
      card.getAttribute("data-proto") === proto,
    );
  });
  protoPanel.textContent = protoDescriptions[proto] || "";

  if (protoDiagram) {
    if (proto === "tls") {
      protoDiagram.innerHTML = `
        <div class="proto-diagram__lanes">
          <div>
            <div class="proto-diagram__lane-title">Brauzer (klient)</div>
            <div class="proto-diagram__step">1. ClientHello (qo'llab-quvvatlanadigan shifrlash usullari)</div>
            <div class="proto-diagram__step">3. Sertifikatni tekshiradi, maxfiy kalit yaratadi</div>
            <div class="proto-diagram__step">5. HTTPS orqali login va parol xeshini yuboradi</div>
          </div>
          <div>
            <div class="proto-diagram__lane-title">Server</div>
            <div class="proto-diagram__step">2. ServerHello + sertifikat (ochiq kalit)</div>
            <div class="proto-diagram__step">4. Umumiy sessiya kalitini hisoblaydi</div>
            <div class="proto-diagram__step">6. Parol xeshini bazadagi xesh bilan solishtiradi</div>
          </div>
          <div>
            <div class="proto-diagram__lane-title">Natija</div>
            <div class="proto-diagram__step">Shifrlangan kanal ustida parol tekshirildi, tarmoqdan ochiq ko'rinmaydi</div>
          </div>
        </div>`;
    } else if (proto === "pake") {
      protoDiagram.innerHTML = `
        <div class="proto-diagram__lanes">
          <div>
            <div class="proto-diagram__lane-title">Klient</div>
            <div class="proto-diagram__step">1. Parol asosida matematik qiymat A ni hisoblaydi</div>
            <div class="proto-diagram__step">3. Serverdan B qiymatini oladi</div>
            <div class="proto-diagram__step">5. Parolni yubormasdan sessiya kalitini hisoblaydi</div>
          </div>
          <div>
            <div class="proto-diagram__lane-title">Server</div>
            <div class="proto-diagram__step">2. Bazada saqlangan \"verifier\" asosida B ni yuboradi</div>
            <div class="proto-diagram__step">4. Klient yuborgan A va verifier asosida sessiya kalitini hisoblaydi</div>
            <div class="proto-diagram__step">6. Tomonlar bir xil kalitga ega ekanini isbot qilishadi</div>
          </div>
          <div>
            <div class="proto-diagram__lane-title">Afzallik</div>
            <div class="proto-diagram__step">Parol hech qachon to'g'ridan-to'g'ri tarmoq orqali yuborilmaydi</div>
          </div>
        </div>`;
    } else if (proto === "kerberos") {
      protoDiagram.innerHTML = `
        <div class="proto-diagram__lanes">
          <div>
            <div class="proto-diagram__lane-title">Klient</div>
            <div class="proto-diagram__step">1. Parol asosida AS ga kirish so'rovi yuboradi</div>
            <div class="proto-diagram__step">4. TGT yordamida xizmat (server) uchun tiket oladi</div>
            <div class="proto-diagram__step">6. Xizmat tiketini serverga taqdim etadi</div>
          </div>
          <div>
            <div class="proto-diagram__lane-title">Auth Server (KDC)</div>
            <div class="proto-diagram__step">2. Parol xeshini tekshiradi va TGT (Ticket Granting Ticket) qaytaradi</div>
            <div class="proto-diagram__step">5. Talab qilingan xizmat uchun maxsus tiket yaratadi</div>
          </div>
          <div>
            <div class="proto-diagram__lane-title">Xizmat serveri</div>
            <div class="proto-diagram__step">3/7. Tiketni tekshiradi va parolni bilmasdan foydalanuvchini tanib oladi</div>
          </div>
        </div>`;
    } else if (proto === "ssh") {
      protoDiagram.innerHTML = `
        <div class="proto-diagram__lanes">
          <div>
            <div class="proto-diagram__lane-title">SSH klient</div>
            <div class="proto-diagram__step">1. Serverga ulanish va qo'llab-quvvatlanadigan algoritmlarni yuborish</div>
            <div class="proto-diagram__step">3. Ochiq/yopiq kalit juftligi bilan autentifikatsiya so'rovi</div>
          </div>
          <div>
            <div class="proto-diagram__lane-title">SSH server</div>
            <div class="proto-diagram__step">2. Serverning ochiq kalitini yuboradi</div>
            <div class="proto-diagram__step">4. Klient yuborgan imzoni tekshiradi va sessiya ochadi</div>
          </div>
          <div>
            <div class="proto-diagram__lane-title">Xulosa</div>
            <div class="proto-diagram__step">Parol ishlatilmasligi mumkin, kalit o'g'irlash ancha qiyinlashadi</div>
          </div>
        </div>`;
    } else {
      protoDiagram.textContent = "";
    }
  }
}

if (protoCards.length && protoPanel) {
  protoCards.forEach((card) => {
    card.addEventListener("click", () => {
      const id = card.getAttribute("data-proto");
      setProto(id);
    });
  });
  setProto("tls");
}

// Brute-force simulyatori
const bfLengthInput = document.getElementById("bf-length");
const bfLengthValue = document.getElementById("bf-length-value");
const bfAlphabetSelect = document.getElementById("bf-alphabet");
const bfSpaceEl = document.getElementById("bf-space");
const bfTimeEl = document.getElementById("bf-time");
const attackPanel = document.getElementById("attack-flow-panel");
const attackSteps = document.querySelectorAll(".attack-step");

function formatBigInt(num) {
  const s = num.toString();
  if (s.length <= 12) return s.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  // taxminiy ko'rinish, ilmiy format
  const first = s[0];
  const second = s[1];
  const exp = s.length - 1;
  return `${first}.${second} × 10^${exp}`;
}

function humanizeSeconds(sec) {
  if (sec < 60) return `${sec.toFixed(1)} soniya`;
  const minutes = sec / 60;
  if (minutes < 60) return `${minutes.toFixed(1)} daqiqa`;
  const hours = minutes / 60;
  if (hours < 48) return `${hours.toFixed(1)} soat`;
  const days = hours / 24;
  if (days < 365) return `${days.toFixed(1)} kun`;
  const years = days / 365;
  if (years < 1_000_000) return `${years.toFixed(1)} yil`;
  return `taxminan ${years.toExponential(2)} yil`;
}

function estimateTime() {
  const length = Number(bfLengthInput.value);
  const alphabet = Number(bfAlphabetSelect.value);
  const combinations = BigInt(alphabet) ** BigInt(length);
  const guessesPerSecond = 1_000_000_000n; // 10^9
  const seconds = combinations / guessesPerSecond;

  bfLengthValue.textContent = length.toString();
  bfSpaceEl.textContent = formatBigInt(combinations);

  let secondsNumber = Number(
    seconds > BigInt(Number.MAX_SAFE_INTEGER)
      ? BigInt(Number.MAX_SAFE_INTEGER)
      : seconds,
  );

  bfTimeEl.textContent = humanizeSeconds(secondsNumber);
}

if (bfLengthInput && bfAlphabetSelect) {
  bfLengthInput.addEventListener("input", estimateTime);
  bfAlphabetSelect.addEventListener("change", estimateTime);
  estimateTime();
}

// Hujum oqimi simulyatori
const attackDescriptions = {
  user:
    "Foydalanuvchi ko'pincha eslab qolish oson bo'lgan parol tanlaydi. Agar parol qisqa yoki bir nechta sayt uchun qayta ishlatilsa, keyingi bosqichlarda bu katta muammoga aylanadi.",
  storage:
    "To'g'ri amaliyotda server parolni matn ko'rinishida emas, balki sekin xesh funksiyasi (masalan, bcrypt) va har bir foydalanuvchi uchun alohida sol bilan saqlashi kerak. Aks holda xeshlar qo'lga kiritilganda offline bruteforce juda tezlashadi.",
  offline:
    "Ma'lumot sizib chiqishi bo'lsa, hujumchi xeshlar bazasini o'z kompyuterida ko'plab GPU yoki maxsus qurilmalar yordamida bruteforce va lug'at hujumlari bilan buzishga harakat qiladi. Server buni seza olmaydi.",
  online:
    "Hujumchi tizim login formasiga bevosita so'rov yuborib parolni topishga urinadi. Bu yerda rate-limit, bloklash va 2FA juda katta rol o'ynaydi: ular hujumchiga bir necha urinishdan keyin to'siq bo'ladi.",
};

function setAttackStep(step) {
  if (!attackPanel) return;
  attackSteps.forEach((btn) => {
    btn.classList.toggle(
      "attack-step--active",
      btn.getAttribute("data-step") === step,
    );
  });
  attackPanel.textContent = attackDescriptions[step] || "";
}

if (attackPanel && attackSteps.length) {
  attackSteps.forEach((btn) => {
    btn.addEventListener("click", () => {
      const step = btn.getAttribute("data-step");
      setAttackStep(step);
    });
  });
  setAttackStep("user");
}

// Parol kuchini baholash laboratoriyasi
const pwInput = document.getElementById("pw-input");
const pwBar = document.getElementById("pw-meter-bar");
const pwLabel = document.getElementById("pw-meter-label");
const pwTime = document.getElementById("pw-meter-time");
const policyCheckboxes = document.querySelectorAll(".policy-builder__options input[type='checkbox']");
const policyLabel = document.getElementById("policy-score-label");
const policyDetail = document.getElementById("policy-score-detail");
const matrixCanvas = document.getElementById("matrix-canvas");
const statNumbers = document.querySelectorAll(".stat-card__number");
const pwGenerateBtn = document.getElementById("pw-generate");
const pwGeneratedField = document.getElementById("pw-generated");
const pwGeneratedExplain = document.getElementById("pw-generated-explain");
const pwCopyBtn = document.getElementById("pw-copy");

// Statistika kartalarini animatsiya qilish
function animateStats() {
  const duration = 2200;
  const start = performance.now();

  statNumbers.forEach((el) => {
    const target = Number(el.getAttribute("data-target") || "0");
    el._targetValue = target;
  });

  function frame(now) {
    const progress = Math.min(1, (now - start) / duration);
    statNumbers.forEach((el) => {
      const target = el._targetValue || 0;
      const value = Math.floor(target * progress);
      el.textContent = value.toLocaleString("en-US");
    });
    if (progress < 1) requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}

if (statNumbers.length) {
  animateStats();
}

// Python misollariga mos JS "runner"lar
function runBfPythonDemo() {
  const alphabet = "abc123";
  const maxLen = 4;
  const targetPassword = "a1c";
  let tries = 0;
  let found = null;

  outer: for (let length = 1; length <= maxLen; length += 1) {
    const total = alphabet.length ** length;
    for (let index = 0; index < total; index += 1) {
      let n = index;
      let candidate = "";
      for (let pos = 0; pos < length; pos += 1) {
        const charIndex = n % alphabet.length;
        candidate = alphabet[charIndex] + candidate;
        n = Math.floor(n / alphabet.length);
      }
      tries += 1;
      if (candidate === targetPassword) {
        found = candidate;
        break outer;
      }
    }
  }

  return `Topilgan parol: '${found}', jami urinishlar: ${tries}`;
}

function runDictPythonDemo() {
  const commonPasswords = [
    "123456",
    "password",
    "qwerty",
    "iloveyou",
    "admin",
    "welcome",
  ];
  const target = "qwerty";
  const lines = [];

  for (const p of commonPasswords) {
    lines.push(`Tekshirilmoqda: ${p}`);
    if (p === target) {
      lines.push(`Topildi! Zaif parol: ${p}`);
      return lines.join("\n");
    }
  }

  lines.push("Lug'atdagi parollar orasida topilmadi.");
  return lines.join("\n");
}

codeRunButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const demo = btn.getAttribute("data-demo");
    if (!demo) return;

    let output = "";
    if (demo === "bf-python") {
      output = runBfPythonDemo();
    } else if (demo === "dict-python") {
      output = runDictPythonDemo();
    }

    const outEl = document.getElementById(`${demo}-output`);
    if (outEl) {
      outEl.textContent = output;
    }
  });
});

// Matrix-style fon animatsiyasi
if (matrixCanvas) {
  const ctx = matrixCanvas.getContext("2d");
  let width = (matrixCanvas.width = window.innerWidth);
  let height = (matrixCanvas.height = window.innerHeight);
  const fontSize = 16;
  let columns = Math.floor(width / fontSize);
  let drops = new Array(columns).fill(1);
  const chars = "01ABCDEFGHIJKLMNOPQRSTUVWXYZ";

  function drawMatrix() {
    if (!ctx) return;
    ctx.fillStyle = "rgba(0, 0, 0, 0.08)";
    ctx.fillRect(0, 0, width, height);

    ctx.font = `${fontSize}px monospace`;

    for (let i = 0; i < drops.length; i += 1) {
      const text = chars.charAt(Math.floor(Math.random() * chars.length));
      const x = i * fontSize;
      const y = drops[i] * fontSize;
      // Matrix uslubidagi yashil ranglar
      const green = 180 + Math.floor(Math.random() * 75);
      ctx.fillStyle = `rgb(0, ${green}, 70)`;
      ctx.fillText(text, x, y);

      if (y > height && Math.random() > 0.98) {
        drops[i] = 0;
      }
      drops[i] += 0.4;
    }

    requestAnimationFrame(drawMatrix);
  }

  window.addEventListener("resize", () => {
    width = matrixCanvas.width = window.innerWidth;
    height = matrixCanvas.height = window.innerHeight;
    columns = Math.floor(width / fontSize);
    drops = new Array(columns).fill(1);
  });

  requestAnimationFrame(drawMatrix);
}

function estimateAlphabetSize(value) {
  let size = 0;
  if (/[a-z]/.test(value)) size += 26;
  if (/[A-Z]/.test(value)) size += 26;
  if (/\d/.test(value)) size += 10;
  if (/[^A-Za-z0-9]/.test(value)) size += 33; // taxminan belgilar soni
  return size || 26;
}

function estimateCrackTime(length, alphabetSize) {
  const combinations = BigInt(alphabetSize) ** BigInt(length);
  const guessesPerSecond = 1_000_000_000n;
  const seconds = combinations / guessesPerSecond;
  const secondsNumber = Number(
    seconds > BigInt(Number.MAX_SAFE_INTEGER)
      ? BigInt(Number.MAX_SAFE_INTEGER)
      : seconds,
  );
  return humanizeSeconds(secondsNumber);
}

function updatePasswordMeter() {
  if (!pwInput || !pwBar || !pwLabel || !pwTime) return;
  const value = pwInput.value;
  if (!value) {
    pwBar.style.width = "0";
    pwBar.style.background =
      "linear-gradient(90deg, #f97316, #ef4444)";
    pwLabel.textContent = "Holat: parol kiritilmagan";
    pwTime.textContent = "";
    return;
  }

  const length = value.length;
  const alphabetSize = estimateAlphabetSize(value);
  let score = 0;
  const hasLower = /[a-z]/.test(value);
  const hasUpper = /[A-Z]/.test(value);
  const hasDigit = /\d/.test(value);
  const hasSymbol = /[^A-Za-z0-9]/.test(value);
  const variety = [hasLower, hasUpper, hasDigit, hasSymbol].filter(Boolean)
    .length;

  if (length >= 8) score += 1;
  if (length >= 12) score += 1;
  if (variety >= 3) score += 1;
  if (variety === 4 && length >= 12) score += 1;

  let label = "";
  let color = "";
  let width = "";

  switch (score) {
    case 0:
      label = "Holat: juda kuchsiz parol";
      color = "linear-gradient(90deg, #f97316, #ef4444)";
      width = "20%";
      break;
    case 1:
      label = "Holat: kuchsiz parol";
      color = "linear-gradient(90deg, #f97316, #facc15)";
      width = "40%";
      break;
    case 2:
      label = "Holat: o'rtacha parol";
      color = "linear-gradient(90deg, #eab308, #4ade80)";
      width = "65%";
      break;
    case 3:
      label = "Holat: kuchli parol";
      color = "linear-gradient(90deg, #22c55e, #22d3ee)";
      width = "85%";
      break;
    default:
      label = "Holat: juda kuchli parol";
      color = "linear-gradient(90deg, #22c55e, #38bdf8)";
      width = "100%";
  }

  pwBar.style.width = width;
  pwBar.style.background = color;
  pwLabel.textContent = label;
  pwTime.textContent = `Teoretik offline brute-force uchun taxminiy vaqt: ${estimateCrackTime(
    length,
    alphabetSize,
  )}`;
}

if (pwInput) {
  pwInput.addEventListener("input", updatePasswordMeter);
}

// Parol siyosati konstruktori
function updatePolicyScore() {
  if (!policyCheckboxes.length || !policyLabel || !policyDetail) return;
  let score = 0;
  policyCheckboxes.forEach((cb) => {
    if (cb.checked) {
      score += Number(cb.getAttribute("data-score") || "0");
    }
  });

  let label;
  let detail;

  if (score === 0) {
    label = "Kuch darajasi: belgilanmagan siyosat";
    detail =
      "Hujumchi uchun juda qulay sharoit: qisqa va bir xil parollar, 2FA yo'q, offline va online hujumlar osonlashadi.";
  } else if (score <= 2) {
    label = "Kuch darajasi: juda zaif siyosat";
    detail =
      "Ba'zi cheklovlar mavjud, lekin parollar hali ham qisqa bo'lishi yoki bir nechta servisda qayta ishlatilishi mumkin.";
  } else if (score <= 4) {
    label = "Kuch darajasi: o'rtacha siyosat";
    detail =
      "Bruteforce va lug'at hujumlari biroz qiyinlashadi, lekin credential stuffing va parol o'g'irlanishi xavfi yuqori bo'lib qoladi.";
  } else if (score <= 6) {
    label = "Kuch darajasi: kuchli siyosat";
    detail =
      "Uzun va murakkab, har xil servislar uchun noyob parollar hamda 2FA bor. Offline hujumlar juda sekinlashadi, online hujumlar esa amalda foydasiz.";
  } else {
    label = "Kuch darajasi: juda kuchli siyosat";
    detail =
      "Talabalarga real hayot uchun tavsiya qilinadigan daraja: parol menejeri + 2FA + minimal uzunlik va murakkablik talab qilinadi.";
  }

  policyLabel.textContent = label;
  policyDetail.textContent = detail;
}

if (policyCheckboxes.length) {
  policyCheckboxes.forEach((cb) => {
    cb.addEventListener("change", updatePolicyScore);
  });
  updatePolicyScore();
}

// Xavfsiz parol generatori
function generateSecurePassword() {
  // Siyosatga qarab parametrlarni belgilash
  const lenChecked = document.getElementById("pb-len")?.checked;
  const varietyChecked = document.getElementById("pb-variety")?.checked;
  const uniqueChecked = document.getElementById("pb-unique")?.checked;

  let length = lenChecked ? 14 : 10;
  if (uniqueChecked) length += 2;

  const lower = "abcdefghijkmnopqrstuvwxyz";
  const upper = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  const digits = "23456789";
  const symbols = "!@#$%^&*?_";

  let alphabet = lower;
  const mustInclude = [];

  if (varietyChecked) {
    alphabet += upper + digits + symbols;
    mustInclude.push(
      lower[Math.floor(Math.random() * lower.length)],
      upper[Math.floor(Math.random() * upper.length)],
      digits[Math.floor(Math.random() * digits.length)],
      symbols[Math.floor(Math.random() * symbols.length)],
    );
  } else {
    alphabet += digits;
    mustInclude.push(
      lower[Math.floor(Math.random() * lower.length)],
      digits[Math.floor(Math.random() * digits.length)],
    );
  }

  const chars = [];
  // Avval majburiy belgilar
  mustInclude.forEach((c) => chars.push(c));
  // Qolganlarini tasodifiy to'ldiramiz
  while (chars.length < length) {
    const c = alphabet[Math.floor(Math.random() * alphabet.length)];
    chars.push(c);
  }

  // Belgilarni aralashtirish
  for (let i = chars.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }

  const password = chars.join("");

  let explain =
    `Uzunlik: ${length} belgi. Tarkibida kichik va katta harflar, raqamlar`;
  if (varietyChecked) {
    explain += " va maxsus belgilar";
  }
  explain +=
    " mavjud. Bunday parol offline brute-force va lug'at hujumlarini sezilarli darajada qiyinlashtiradi.";

  return { password, explain };
}

if (pwGenerateBtn && pwGeneratedField && pwGeneratedExplain) {
  pwGenerateBtn.addEventListener("click", () => {
    const { password, explain } = generateSecurePassword();
    pwGeneratedField.value = password;
    pwGeneratedExplain.textContent = explain;
  });
}

if (pwCopyBtn && pwGeneratedField) {
  pwCopyBtn.addEventListener("click", async () => {
    if (!pwGeneratedField.value) return;
    try {
      await navigator.clipboard.writeText(pwGeneratedField.value);
      pwCopyBtn.textContent = "Nusxa olindi";
      setTimeout(() => {
        pwCopyBtn.textContent = "Nusxa olish";
      }, 1500);
    } catch {
      // Clipboard bo'lmasa, hech narsa qilmaymiz
    }
  });
}

// Rate-limit simulyatori
const rlAttempts = document.getElementById("rl-attempts");
const rlAttacker = document.getElementById("rl-attacker");
const rlRun = document.getElementById("rl-run");
const rlBlocked = document.getElementById("rl-blocked");
const rlExplain = document.getElementById("rl-explain");

if (rlRun) {
  rlRun.addEventListener("click", () => {
    const allowed = Math.max(1, Number(rlAttempts.value) || 1);
    const planned = Math.max(allowed, Number(rlAttacker.value) || allowed);
    const blockedCount = Math.max(0, planned - allowed);
    const blockedPercent = (blockedCount / planned) * 100;
    const delivered = planned - blockedCount;
    rlBlocked.textContent = `${blockedPercent.toFixed(1)} % urinish bloklanadi.`;
    if (rlExplain) {
      rlExplain.textContent =
        `Agar hujumchi ${planned} marta urinsa, faqat ${delivered} ta urinish servergacha yetadi, ` +
        `${blockedCount} ta urinish esa rate-limit tufayli bekor qilinadi.`;
    }
  });
}

// Phishing senariy
const scenarioButtons = document.querySelectorAll(".scenario-btn");
const scenarioFeedback = document.getElementById("scenario-feedback");

scenarioButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const answer = btn.getAttribute("data-answer");
    if (!scenarioFeedback) return;
    if (answer === "phishing") {
      scenarioFeedback.textContent =
        "To'g'ri! Xabar phishing. Domen shubhali, shoshilinchlik mavjud va parol so'ralmoqda.";
      scenarioFeedback.style.color = "#4ade80";
    } else {
      scenarioFeedback.textContent =
        "Noto'g'ri. Bu xabar phishingga juda o'xshaydi. Domena va xabar ohangiga e'tibor bering.";
      scenarioFeedback.style.color = "#fb7185";
    }
  });
});

// Demo login formasi
const labForm = document.getElementById("lab-login");
const labMessage = document.getElementById("lab-message");

if (labForm) {
  labForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!labMessage) return;
    labMessage.classList.remove("login-form__message--ok", "login-form__message--bad");
    labMessage.textContent =
      "Bu faqat demo forma. Parol tekshiruvi backendda sodir bo'ladi. Tahlil savollariga e'tibor bering.";
    labMessage.classList.add("login-form__message--ok");
  });
}

// Mini test savollari
const quizData = [
  {
    q: "Offline brute-force hujumining asosiy afzalligi nima?",
    options: [
      "Server rate-limitidan cheklangan",
      "Hujumchi xeshlar ustida cheksiz marta sinov o'tkazishi mumkin",
      "Faqat bitta parolni tekshira oladi",
    ],
    correct: 1,
  },
  {
    q: "Qaysi holatda credential stuffing hujumi muvaffaqiyatli bo'lishi ehtimoli yuqori?",
    options: [
      "Foydalanuvchi har sayt uchun alohida parol ishlatsa",
      "Foydalanuvchi bir xil parolni bir nechta servisda ishlatsa",
      "Server faqat HTTPS ishlatsa",
    ],
    correct: 1,
  },
  {
    q: "Phishing xatlarining odatiy belgilaridan biri:",
    options: [
      "Rasmiy domen va hech qanday link yo'q",
      "Shoshilinch chorlov va shubhali domen",
      "Faqat rasmiy ilova orqali xabar yuboriladi",
    ],
    correct: 1,
  },
  {
    q: "Parollarni xavfsiz saqlash uchun serverda nima qilish kerak?",
    options: [
      "Oddiy matn ko'rinishida bazada saqlash",
      "MD5 bilan xeshlab, sol ishlatmaslik",
      "Zamonaviy sekin xesh funksiyasi va sol bilan saqlash",
    ],
    correct: 2,
  },
  {
    q: "Online bruteforce hujumiga qarshi eng samarali choralar qaysi?",
    options: [
      "Parollarni 4 belgigacha qisqartirish",
      "Rate-limit va vaqtinchalik bloklash",
      "Foydalanuvchilarni bir xil parol tanlashga majbur qilish",
    ],
    correct: 1,
  },
];

const quizContainer = document.getElementById("quiz-container");
const quizCheckBtn = document.getElementById("quiz-check");
const quizResult = document.getElementById("quiz-result");

function renderQuiz() {
  if (!quizContainer) return;
  quizContainer.innerHTML = "";
  quizData.forEach((item, idx) => {
    const div = document.createElement("div");
    div.className = "quiz-question";
    const title = document.createElement("h4");
    title.textContent = `${idx + 1}. ${item.q}`;
    const optionsDiv = document.createElement("div");
    optionsDiv.className = "quiz-options";

    item.options.forEach((opt, i) => {
      const label = document.createElement("label");
      const input = document.createElement("input");
      input.type = "radio";
      input.name = `q${idx}`;
      input.value = String(i);
      label.appendChild(input);
      const span = document.createElement("span");
      span.textContent = opt;
      label.appendChild(span);
      optionsDiv.appendChild(label);
    });

    div.appendChild(title);
    div.appendChild(optionsDiv);
    quizContainer.appendChild(div);
  });
}

if (quizContainer) {
  renderQuiz();
}

if (quizCheckBtn) {
  quizCheckBtn.addEventListener("click", () => {
    if (!quizResult) return;
    let score = 0;
    quizData.forEach((item, idx) => {
      const selected = document.querySelector(
        `input[name="q${idx}"]:checked`,
      );
      if (selected && Number(selected.value) === item.correct) {
        score += 1;
      }
    });
    quizResult.textContent = `Natija: ${score} / ${quizData.length} ta to'g'ri javob.`;
    quizResult.style.color = score >= 4 ? "#4ade80" : "#fde047";
  });
}

