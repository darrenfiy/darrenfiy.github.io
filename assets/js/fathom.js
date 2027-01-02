// 瑪雅點燈的靜態版：只在這個瀏覽器裡算，不送出、不記住生日。
// 算法原樣搬自 Three-Realms-Academy apps/fathom/src/lib/dreamspell.js。
(() => {
const DAY_MS = 24 * 60 * 60 * 1000;

const ANCHOR_DATE = '2012-12-21';
const ANCHOR_KIN = 207;

const SEALS = [
  { id: 1, zh: '紅龍', en: 'Red Dragon', color: 'red' },
  { id: 2, zh: '白風', en: 'White Wind', color: 'white' },
  { id: 3, zh: '藍夜', en: 'Blue Night', color: 'blue' },
  { id: 4, zh: '黃種子', en: 'Yellow Seed', color: 'yellow' },
  { id: 5, zh: '紅蛇', en: 'Red Serpent', color: 'red' },
  { id: 6, zh: '白世界橋', en: 'White World-Bridger', color: 'white' },
  { id: 7, zh: '藍手', en: 'Blue Hand', color: 'blue' },
  { id: 8, zh: '黃星星', en: 'Yellow Star', color: 'yellow' },
  { id: 9, zh: '紅月', en: 'Red Moon', color: 'red' },
  { id: 10, zh: '白狗', en: 'White Dog', color: 'white' },
  { id: 11, zh: '藍猴', en: 'Blue Monkey', color: 'blue' },
  { id: 12, zh: '黃人', en: 'Yellow Human', color: 'yellow' },
  { id: 13, zh: '紅天行者', en: 'Red Skywalker', color: 'red' },
  { id: 14, zh: '白巫師', en: 'White Wizard', color: 'white' },
  { id: 15, zh: '藍鷹', en: 'Blue Eagle', color: 'blue' },
  { id: 16, zh: '黃戰士', en: 'Yellow Warrior', color: 'yellow' },
  { id: 17, zh: '紅地球', en: 'Red Earth', color: 'red' },
  { id: 18, zh: '白鏡', en: 'White Mirror', color: 'white' },
  { id: 19, zh: '藍風暴', en: 'Blue Storm', color: 'blue' },
  { id: 20, zh: '黃太陽', en: 'Yellow Sun', color: 'yellow' },
];

const TONES = [
  { id: 1, zh: '磁性', en: 'Magnetic', question: '我的目的是什麼？', theme: '探索初衷' },
  { id: 2, zh: '月亮', en: 'Lunar', question: '我的挑戰是什麼？', theme: '面對挑戰' },
  { id: 3, zh: '電力', en: 'Electric', question: '我如何給予最好的服務？', theme: '啟動行動' },
  { id: 4, zh: '自我存在', en: 'Self-Existing', question: '我該以什麼方式服務？', theme: '建立形式' },
  { id: 5, zh: '超頻', en: 'Overtone', question: '我的最佳力量是什麼？', theme: '獲取資源' },
  { id: 6, zh: '韻律', en: 'Rhythmic', question: '我如何達到平等？', theme: '組織平衡' },
  { id: 7, zh: '共振', en: 'Resonant', question: '我如何校準於最大的服務？', theme: '頻道校準' },
  { id: 8, zh: '銀河', en: 'Galactic', question: '我是否活出我所相信的？', theme: '整合一致' },
  { id: 9, zh: '太陽', en: 'Solar', question: '我如何實現我的目的？', theme: '意圖實現' },
  { id: 10, zh: '行星', en: 'Planetary', question: '我如何完美我的行動？', theme: '顯化與完美' },
  { id: 11, zh: '光譜', en: 'Spectral', question: '我該如何釋放與放下？', theme: '蛻變與釋放' },
  { id: 12, zh: '水晶', en: 'Crystal', question: '我如何奉獻自己與他人？', theme: '合作與分享' },
  { id: 13, zh: '宇宙', en: 'Cosmic', question: '我如何散播我的喜悅與愛？', theme: '圓滿與超越' },
];

function positiveMod(value, divisor) {
  return ((value % divisor) + divisor) % divisor;
}

function parseDateOnly(date) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (!match) {
    throw new Error(`Expected YYYY-MM-DD date, received: ${date}`);
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const parsed = new Date(Date.UTC(year, month - 1, day));

  if (
    parsed.getUTCFullYear() !== year ||
    parsed.getUTCMonth() !== month - 1 ||
    parsed.getUTCDate() !== day
  ) {
    throw new Error(`Invalid Gregorian date: ${date}`);
  }

  return parsed;
}

function formatDateOnly(date) {
  return date.toISOString().slice(0, 10);
}

function isLeapYear(year) {
  return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
}

function countLeapDaysBetween(a, b) {
  const start = a < b ? a : b;
  const end = a < b ? b : a;
  let count = 0;

  for (let year = start.getUTCFullYear(); year <= end.getUTCFullYear(); year += 1) {
    if (!isLeapYear(year)) continue;
    const leapDay = new Date(Date.UTC(year, 1, 29));
    if (leapDay > start && leapDay < end) {
      count += 1;
    }
  }

  return count;
}

function adjustedDreamspellDays(fromDate, toDate) {
  const gregorianDays = Math.round((toDate.getTime() - fromDate.getTime()) / DAY_MS);
  const skippedLeapDays = countLeapDaysBetween(fromDate, toDate);

  if (gregorianDays > 0) {
    return gregorianDays - skippedLeapDays;
  }

  if (gregorianDays < 0) {
    return gregorianDays + skippedLeapDays;
  }

  return 0;
}

function kinFromDate(date) {
  const target = parseDateOnly(date);
  const anchor = parseDateOnly(ANCHOR_DATE);
  const dreamspellDays = adjustedDreamspellDays(anchor, target);
  return positiveMod(ANCHOR_KIN - 1 + dreamspellDays, 260) + 1;
}

function sealIdFromKin(kin) {
  return positiveMod(kin - 1, 20) + 1;
}

function toneIdFromKin(kin) {
  return positiveMod(kin - 1, 13) + 1;
}

function sealById(id) {
  const seal = SEALS[id - 1];
  if (!seal) throw new Error(`Unknown seal id: ${id}`);
  return seal;
}

function toneById(id) {
  const tone = TONES[id - 1];
  if (!tone) throw new Error(`Unknown tone id: ${id}`);
  return tone;
}

function kinFromSealTone(sealId, toneId) {
  for (let kin = 1; kin <= 260; kin += 1) {
    if (sealIdFromKin(kin) === sealId && toneIdFromKin(kin) === toneId) {
      return kin;
    }
  }

  throw new Error(`No kin found for seal ${sealId}, tone ${toneId}`);
}

function describeKin(kin) {
  const seal = sealById(sealIdFromKin(kin));
  const tone = toneById(toneIdFromKin(kin));

  return {
    kin,
    seal,
    tone,
    zh: `${tone.zh}${seal.zh}`,
    en: `${tone.en} ${seal.en}`,
  };
}

function guideSealOffsetForTone(toneId) {
  if ([1, 6, 11].includes(toneId)) return 0;
  if ([2, 7, 12].includes(toneId)) return 12;
  if ([3, 8, 13].includes(toneId)) return 4;
  if ([4, 9].includes(toneId)) return -4;
  if ([5, 10].includes(toneId)) return 8;

  throw new Error(`Unknown tone id for guide offset: ${toneId}`);
}

function fiveOracle(kin) {
  const main = describeKin(kin);
  const sealId = main.seal.id;
  const toneId = main.tone.id;

  const supportSealId = positiveMod(19 - sealId - 1, 20) + 1;
  const challengeSealId = positiveMod(sealId + 10 - 1, 20) + 1;
  const guideSealId = positiveMod(sealId + guideSealOffsetForTone(toneId) - 1, 20) + 1;

  return {
    guide: describeKin(kinFromSealTone(guideSealId, toneId)),
    challenge: describeKin(kinFromSealTone(challengeSealId, toneId)),
    main,
    support: describeKin(kinFromSealTone(supportSealId, toneId)),
    occult: describeKin(261 - kin),
  };
}

function wavespell(kin) {
  const toneId = toneIdFromKin(kin);
  const startKin = kin - (toneId - 1);

  return Array.from({ length: 13 }, (_, index) => {
    const currentKin = positiveMod(startKin + index - 1, 260) + 1;
    const current = describeKin(currentKin);
    const tone = toneById(index + 1);

    return {
      step: index + 1,
      kin: currentKin,
      tone,
      seal: current.seal,
      question: tone.question,
      theme: tone.theme,
      isBirthKin: currentKin === kin,
    };
  });
}

function profileFromDate(date) {
  const kin = kinFromDate(date);

  return {
    date: formatDateOnly(parseDateOnly(date)),
    kin: describeKin(kin),
    oracle: fiveOracle(kin),
    wavespell: wavespell(kin),
  };
}


const TEXT = window.FATHOM_TEXT;
const $ = (id) => document.getElementById(id);
const el = (tag, text, cls) => { const n = document.createElement(tag); if (text) n.textContent = text; if (cls) n.className = cls; return n; };

function koan(sealId) {
  const k = TEXT.seals[sealId - 1].koan; const box = el('details', '', 'lamp-koan');
  box.append(el('summary', `${SEALS[sealId - 1].zh}的公案：${k.title}`), ...k.story.map((p) => el('p', p)), el('p', k.reflection, 'lamp-reflection'));
  return box;
}
function cell(tone, sealId, mark) {
  const li = el('li', '', mark ? 'is-you' : '');
  li.append(el('small', `第 ${tone.id} 問 · ${tone.zh} · ${SEALS[sealId - 1].zh}${mark ? ' · 你在這裡' : ''}`), el('h3', tone.question), el('p', TEXT.seals[sealId - 1].lines[tone.id - 1]));
  return li;
}
function show(date) {
  const me = profileFromDate(date); const { seal, tone } = me.kin; const text = TEXT.seals[seal.id - 1];
  const head = el('div', '', `lamp-head lamp-${seal.color}`);
  head.append(el('small', `Kin ${me.kin.kin}`), el('h2', me.kin.zh), el('p', text.copy), el('p', TEXT.tones[tone.id]));
  const list = el('ol', '', 'lamp-cells'); me.wavespell.forEach((s) => list.append(cell(s.tone, s.seal.id, s.isBirthKin)));
  $('lamp-result').replaceChildren(head, koan(seal.id), el('h2', '陪你往內看的十三個問題'), list);
  $('lamp-result').hidden = false; head.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
$('lamp-form').addEventListener('submit', (event) => {
  event.preventDefault();
  try { show($('lamp-date').value); $('lamp-error').textContent = ''; } catch { $('lamp-error').textContent = '請填完整的生日，年、月、日都要。'; }
});
SEALS.forEach((seal) => {
  const box = el('details', '', 'lamp-seal'); box.append(el('summary', `${seal.zh} · ${TEXT.seals[seal.id - 1].essence}`));
  box.addEventListener('toggle', () => {
    if (!box.open || box.childElementCount > 1) return;
    const list = el('ol', '', 'lamp-cells'); TONES.forEach((tone) => list.append(cell(tone, seal.id, false)));
    box.append(el('p', TEXT.seals[seal.id - 1].copy), koan(seal.id), list);
  });
  $('lamp-all').append(box);
});
})();
