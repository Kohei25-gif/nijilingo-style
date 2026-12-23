// Nothing from the fragment is rendered or submitted as free text.
const kinds = {
  application: ['応募書類', 'Application'], paper: ['論文', 'Paper'],
  report: ['報告書', 'Report'], post: ['SNSの投稿', 'Social post'], other: ['その他', 'Other']
};
const ratings = {
  ready: ['そのまま使えた', 'I could use it as is'],
  edited: ['少し手を加えれば使えた', 'It needed a few edits'],
  unused: ['使えなかった', 'I couldn’t use it']
};
const strengths = {
  voice: ['自分らしい', 'Sounds like me'], natural: ['自然な表現', 'Natural wording'],
  accurate: ['内容が正確', 'Accurate'], length: ['ちょうどいい長さ', 'Right length']
};
const issues = {
  unlike: ['自分らしくない', 'Doesn’t sound like me'], ai: ['AIっぽい', 'Sounds like AI'],
  content: ['内容が違う', 'Inaccurate'], long: ['長すぎる', 'Too long'], short: ['短すぎる', 'Too short']
};

const byId = id => document.getElementById(id);
const [version, lang, kind, initial, ...extra] = location.hash.slice(1).split('/');
const en = lang === 'en' || (lang !== 'ja' && navigator.language.startsWith('en'));
const label = pair => pair[Number(en)];
const words = (id, text) => { byId(id).textContent = text; };
document.documentElement.lang = en ? 'en' : 'ja';

function option(type, key, pair) {
  const input = document.createElement('input');
  input.type = type;
  input.name = type === 'radio' ? 'rating' : 'reason';
  input.value = key;
  const row = document.createElement('label');
  row.append(input, label(pair));
  return row;
}

function showForm() {
  const form = document.querySelector('form');
  const button = form.querySelector('button');
  const submitText = en ? 'Send my feedback' : '同意して評価を送る';
  words('question', en ? 'How was this draft?' : 'この文章はどうでしたか？');
  words('document', label(kinds[kind]) + '　v' + version);
  words('optional', en ? 'Optional · Select any' : '任意・複数選択可');
  words('privacy', en
    ? 'We receive your rating, selected reasons, document type and version through Google Forms.\nYour draft and name stay private.\nAfter you send, Google shows a confirmation page in Japanese.'
    : '評価・理由・文章の種類・版番号をGoogleフォームで運営に送ります。\n本文や名前は送りません。');
  button.textContent = submitText;

  let rating, reasons;
  function select(key) {
    rating = key;
    const good = rating === 'ready';
    const group = good ? strengths : issues;
    if (group !== reasons) {
      reasons = group;
      words('why', good ? (en ? 'What worked?' : 'よかった点') : (en ? 'What felt off?' : '気になった点'));
      byId('options').replaceChildren(...Object.entries(group).map(([k, pair]) => option('checkbox', k, pair)));
    }
  }
  for (const [key, pair] of Object.entries(ratings)) {
    const row = option('radio', key, pair);
    const input = row.firstElementChild;
    input.addEventListener('change', () => select(key));
    input.checked = key === initial;
    byId('ratings').append(row);
  }
  select(initial);
  byId('choices').hidden = false;
  // The browser shows Google's receipt. A click alone is not proof of delivery.
  form.addEventListener('submit', () => {
    const picked = Array.from(byId('options').querySelectorAll(':checked'), input => input.value);
    form.querySelector('input').value = JSON.stringify({product:'nijilingo-style', version, kind, rating, reasons:picked});
    button.disabled = true;
    button.textContent = en ? 'Sending…' : '送信中…';
  });
  window.addEventListener('pageshow', () => {
    button.disabled = false;
    button.textContent = submitText;
  });
}

if (/^\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(version) && ['ja', 'en'].includes(lang) &&
    Object.hasOwn(kinds, kind) && Object.hasOwn(ratings, initial) && !extra.length) {
  showForm();
} else {
  words('question', en ? 'Open the link below your draft' : '原稿の下のリンクから開いてください');
  words('document', en ? 'This link is incomplete. Nothing was sent.' : '評価に必要な情報が足りません。回答は送られていません。');
}
