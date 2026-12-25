// 第四個位子｜靜態原型共用腳本（佛佐・萬象之主／Claude Opus 5.6，2026-12-26）
// 人物、網站與對話全是虛構。沒有連線、沒有存檔：重新整理就回到原樣。
(function () {
  'use strict';

  // ---------- 虛構的人（順序＝坐下來的先後；h 裡的 | 是標題斷行的地方） ----------
  var PEOPLE = [
    { id: 'songguo', name: '松果', does: '塔羅', lamp: 'round', c: '#f2c078', art: 'card', mb: '#f8f0e1', mf: '#2f2620', ma: '#ecd6b0',
      h: '一次，|只翻一張牌。', p: '剩下的時間，拿來聽妳說。', b: '約一次',
      intro: '松果以前一次翻十張牌，後來發現大家記得的都是第一張。現在她只翻一張，剩下的時間拿來聽。' },
    { id: 'yuejian', name: '月見草', does: '頌缽', lamp: 'candle', c: '#eeb08c', art: 'bowl', mb: '#2d2a3d', mf: '#f4e6d2', ma: '#463e58',
      h: '聲音停了，|也先別急著起來。', p: '一間小房間，七個缽，一次一個人。', b: '看時間',
      intro: '月見草的七個缽，是一個一個敲過才帶回家的。她說聲音停掉以後那一分鐘，也算在裡面。' },
    { id: 'qingtai', name: '青苔', does: '紫微斗數', lamp: 'tall', c: '#d9cf92', art: 'stars', mb: '#eef0e2', mf: '#27382f', ma: '#cbd6bb',
      h: '先問妳叫什麼，|再問生辰。', p: '盤可以晚一點看，妳先坐。', b: '來坐坐',
      intro: '青苔排盤很快，開口很慢。他會先記住妳的名字和妳怎麼坐下來，才翻開那張盤。' },
    { id: 'xiaoman', name: '小滿', does: '香氣調配', lamp: 'shade', c: '#f0a98a', art: 'bottle', mb: '#fbebe1', mf: '#53291f', ma: '#f1c9b2',
      h: '妳先聞，|再聽我說。', p: '每一瓶，我都先陪它過完一個冬天。', b: '挑一瓶',
      intro: '小滿的架子上沒有說明牌。她讓人先聞，聞到停下來的那一瓶，才開始講它從哪裡來。' },
    { id: 'yunduo', name: '雲朵', does: '寵物溝通', lamp: 'round', c: '#e9d3b0', art: 'cat', mb: '#e8eff0', mf: '#24343d', ma: '#c3d6da',
      h: '牠今天想說什麼，|我們一起猜。', p: '猜錯了也沒關係，牠會再說一次。', b: '帶牠來',
      intro: '雲朵家裡有三隻貓，沒有一隻聽她的。她說這樣很好，每天都在練習聽。' },
    { id: 'zhihe', name: '紙鶴', does: '代筆寫信', lamp: 'tall', c: '#f4c9a4', art: 'crane', mb: '#f5efe6', mf: '#7a2f2a', ma: '#e8cfc2',
      h: '說不出口的，|寫成一封信。', p: '寄不寄，寫完再決定。', b: '寫一封',
      intro: '紙鶴幫人寫信，寫好以後會唸一遍。很多人聽到第二行就說：對，我就是要講這個。' },
    { id: 'dengta', name: '燈塔', does: '占星', lamp: 'shade', c: '#c9cfa4', art: 'tower', mb: '#1f2c3c', mf: '#f3e7c9', ma: '#33475c',
      h: '先看今晚|的天空。', p: '星盤之前，我們先走到窗邊。', b: '約個晚上',
      intro: '燈塔每次開始以前，都會先請人看一眼窗外。她說要認得星星，得先知道自己站在哪裡。' },
    { id: 'shiliu', name: '石榴', does: '睡前書寫', lamp: 'candle', c: '#f09a78', art: 'moon', mb: '#3b2232', mf: '#fae4d4', ma: '#5a3449',
      h: '三行字，|把今天收好。', p: '不用寫得好，寫完就可以睡。', b: '今晚開始',
      intro: '石榴住在海邊，每天睡前寫三行字。她開始帶別人一起寫，規則只有一條：寫完就去睡。' },
  ];
  var FOZONE = { id: 'fozone', name: '佛佐', lamp: 'fozone', c: '#f2c078' };
  var BY_ID = { fozone: FOZONE };
  PEOPLE.forEach(function (p) { BY_ID[p.id] = p; });

  // ---------- 燈 ----------
  var FOOT = '<path class="foot" d="M20 70h20l3 7H17z"/>';
  var LAMPS = {
    round: '<rect class="foot" x="22" y="13" width="16" height="6" rx="2"/><ellipse class="shell" cx="30" cy="44" rx="25" ry="27"/>' +
      '<ellipse class="core" cx="30" cy="48" rx="13" ry="15"/><path class="rib" d="M8 32h44M5 44h50M8 56h44"/>' + FOOT,
    tall: '<rect class="foot" x="20" y="4" width="20" height="6" rx="2"/><rect class="shell" x="13" y="9" width="34" height="62" rx="9"/>' +
      '<ellipse class="core" cx="30" cy="46" rx="10" ry="19"/><path class="rib" d="M13 22h34M13 35h34M13 48h34M13 60h34"/>' + FOOT,
    shade: '<path class="stem" d="M30 44v28"/><path class="shell" d="M20 12h20l13 34H7z"/>' +
      '<ellipse class="core" cx="30" cy="36" rx="13" ry="8"/><path class="foot" d="M17 77q2-7 13-7t13 7z"/>',
    candle: '<rect class="glass" x="11" y="20" width="38" height="55" rx="10"/><rect class="wax" x="20" y="50" width="20" height="22" rx="3"/>' +
      '<ellipse class="core" cx="30" cy="40" rx="10" ry="13"/><path class="flame" d="M30 28q9 11 0 20q-9-9 0-20z"/>',
    fozone: '<path class="ring-gap" d="M30 18A25 25 0 0 1 55 43"/><path class="ring" d="M30 18A25 25 0 1 0 55 43"/>' +
      '<path class="flame" d="M30 27q14 15 4 27q-4 4-8 0q-10-10 4-27z" style="fill:#e9945a"/><path class="flame" d="M30 40q6 7 1 13q-7-3-1-13z"/>',
  };

  function lampHtml(shape, color, unlit) {
    return '<span class="lamp' + (unlit ? ' unlit' : '') + '" style="--c:' + color + '" aria-hidden="true">' +
      '<svg viewBox="0 0 60 80" focusable="false">' + LAMPS[shape] + '</svg></span>';
  }
  function lampOf(id) { var p = BY_ID[id]; return lampHtml(p.lamp, p.c, false); }

  // ---------- 小網站 ----------
  var S = '<svg viewBox="0 0 120 80" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  var ARTS = {
    card: '<g transform="rotate(-7 60 40)"><rect x="38" y="4" width="44" height="72" rx="6"/><circle cx="60" cy="38" r="9"/><path d="M60 20v-5M60 61v-5M42 38h4M74 38h4M48 26l3 3M72 50l-3-3M72 26l-3 3M48 50l3-3"/></g>',
    bowl: '<path d="M28 40h64q-3 32-32 32T28 40z"/><path d="M42 30q18-9 36 0M34 20q26-14 52 0M26 10q34-16 68 0" opacity=".6"/>',
    stars: '<path d="M20 58l22-30 24 12 14-26 22 20-14 30-22-24"/><g fill="currentColor"><circle cx="20" cy="58" r="3"/><circle cx="42" cy="28" r="3"/><circle cx="66" cy="40" r="3"/><circle cx="80" cy="14" r="4"/><circle cx="102" cy="34" r="3"/><circle cx="88" cy="64" r="3"/></g>',
    bottle: '<path d="M52 8h16v12l10 12v40H42V32l10-12z"/><path d="M42 48h36"/><path d="M88 70q-2-26 18-36q4 24-18 36z"/>',
    cat: '<path d="M38 74q-6-30 10-40l-2-18 11 9h10l11-9-2 18q22 12 12 40z"/><path d="M53 36v2M69 36v2M59 44q2 2 4 0"/><path d="M88 72q16-4 10-22"/>',
    crane: '<path d="M14 30l34 14 18-36 6 34 34-22-26 42-30 8z"/><path d="M48 44l32 18M72 42L50 70"/>',
    tower: '<path d="M48 76l5-46h14l5 46z"/><path d="M50 30h20M54 30V18h12v12M54 18l6-8 6 8"/><path d="M72 20l34-10M72 27l34 9" opacity=".6"/>',
    moon: '<path d="M76 10a24 24 0 1 0 18 34a20 20 0 0 1-18-34z"/><path d="M16 56h34M16 65h44M16 74h22"/>',
  };

  var MORE = '<div class="mini-more"><b>第一次來</b>先喝一杯茶。妳說一件最近放在心上的事，我們再翻牌。</div>';
  var DEEP = { mb: '#23382f', mf: '#f6ead2', ma: '#36523f' };
  // 松果的四個版本；工作檯用
  var VERSIONS = [
    { n: 1, no: '第一版', note: '聊完隔天早上的初稿。' },
    { n: 2, no: '第二版', note: '換成妳喜歡的深綠色。', look: DEEP },
    { n: 3, no: '第三版', note: '加上「第一次來」。', look: DEEP, more: MORE },
    { n: 4, no: '第四版', note: '按鈕改成「先聊聊看」，底下多一句。', look: DEEP, more: MORE, b: '先聊聊看', extra: '還沒想好要問什麼，也可以來。' },
  ];

  function miniHtml(p, v) {
    var look = (v && v.look) || p;
    var fresh = v && v.n === 4 ? ' mini-new' : '';
    return '<div class="mini" style="--mb:' + look.mb + ';--mf:' + look.mf + ';--ma:' + look.ma + '"><div class="mini-in">' +
      '<p class="mini-name">' + p.name + '｜' + p.does + '</p>' +
      '<div class="mini-art">' + S + ARTS[p.art] + '</svg></div>' +
      '<p class="mini-h">' + p.h.split('|').map(function (t) { return '<span class="keep">' + t + '</span>'; }).join('') + '</p><p class="mini-p">' + p.p + '</p>' +
      '<span class="mini-btn' + fresh + '">' + ((v && v.b) || p.b) + '</span>' +
      (v && v.extra ? '<p class="mini-p' + fresh + '">' + v.extra + '</p>' : '') +
      ((v && v.more) || '') + '</div></div>';
  }

  // ---------- 小機器人：青綠方頭，排版的那隻 ----------
  var BOT = '<svg viewBox="0 0 120 150" aria-hidden="true" focusable="false">' +
    '<line class="line" x1="60" y1="21" x2="60" y2="10"/><circle class="glow" cx="60" cy="7" r="5.5"/>' +
    '<rect class="acc" x="11" y="38" width="10" height="20" rx="3"/><rect class="acc" x="99" y="38" width="10" height="20" rx="3"/>' +
    '<rect class="ink" x="19" y="20" width="82" height="60" rx="14"/><path class="mark" d="M52 66q8 6 16 0"/>' +
    '<rect class="ink" x="34" y="84" width="52" height="42" rx="10"/>' +
    '<rect class="acc" x="43" y="94" width="10" height="7" rx="2"/><rect class="glow" x="57" y="94" width="20" height="7" rx="2"/>' +
    '<path class="line" d="M37 97Q24 101 21 111"/><path class="line" d="M83 97Q96 104 97 116"/>' +
    '<g transform="rotate(-10 18 120)"><rect class="page" x="5" y="104" width="25" height="32" rx="3"/><path class="card-line" d="M10 112h15M10 118h9M10 124h13M10 130h7"/></g>' +
    '<rect class="ink" x="41" y="123" width="12" height="16" rx="5"/><rect class="ink" x="67" y="123" width="12" height="16" rx="5"/>' +
    '<circle class="white" cx="46" cy="47" r="10"/><circle class="pupil" cx="44" cy="49" r="5"/>' +
    '<circle class="white" cx="74" cy="47" r="10"/><circle class="pupil" cx="72" cy="49" r="5"/></svg>';

  function $(sel, root) { return (root || document).querySelector(sel); }
  function all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  // ---------- 把頁面上留好的位置填滿 ----------
  all('[data-lamp]').forEach(function (el) {
    var id = el.getAttribute('data-lamp');
    el.outerHTML = lampOf(id).replace('class="lamp', 'class="' + el.className + ' lamp');
  });
  all('[data-say]').forEach(function (el) {
    el.style.setProperty('--c', BY_ID[el.getAttribute('data-say')].c);
    el.insertAdjacentHTML('afterbegin', lampOf(el.getAttribute('data-say')));
  });
  all('[data-mini]').forEach(function (el) { el.outerHTML = miniHtml(BY_ID[el.getAttribute('data-mini')], VERSIONS[0]); });
  all('[data-bot]').forEach(function (el) { el.innerHTML = BOT; });

  // 長桌：佛佐坐中間，最後一個位子空著
  all('[data-board]').forEach(function (el) {
    var seats = PEOPLE.map(function (p) {
      return '<a class="board-seat" href="wall.html#' + p.id + '" aria-label="' + p.name + '，' + p.does + '">' + lampOf(p.id) + '<span class="name">' + p.name + '</span></a>';
    });
    seats.splice(4, 0, '<span class="board-seat" data-host>' + lampOf('fozone') + '<span class="name">佛佐</span></span>');
    seats.push('<a class="board-seat is-empty" href="wall.html#empty" aria-label="空著的位子">' + lampHtml('round', '#f2c078', true) + '<span class="name">空位</span></a>');
    el.className = 'board';
    el.innerHTML = '<div class="board-lamps">' + seats.join('') + '</div>';
  });

  // ---------- 說話 ----------
  function addSay(log, id, text, imageUrl, stay) {
    var item = document.createElement('article');
    item.className = 'say' + (id === 'fozone' ? ' host' : '');
    item.style.setProperty('--c', BY_ID[id].c);
    item.innerHTML = lampOf(id) + '<div><p class="who"></p></div>';
    $('.who', item).textContent = id === 'songguo' ? '松果（妳）' : BY_ID[id].name;
    if (imageUrl) {
      var holder = document.createElement('p');
      var img = document.createElement('img');
      holder.className = 'words';
      img.alt = '妳傳的圖';
      img.src = imageUrl;
      holder.appendChild(img);
      item.lastChild.appendChild(holder);
    }
    if (text) {
      var words = document.createElement('p');
      words.className = 'words';
      words.textContent = text;
      item.lastChild.appendChild(words);
    }
    log.appendChild(item);
    if (!stay) item.scrollIntoView({ block: 'center' });
  }

  function wireCompose(form, onSend) {
    var box = $('textarea', form);
    function fit() { box.style.height = 'auto'; box.style.height = Math.min(box.scrollHeight, 140) + 'px'; }
    box.addEventListener('input', fit);
    // 注音選字時的 Enter 不送出；手機上 Enter 是換行
    box.addEventListener('keydown', function (ev) {
      if (ev.key !== 'Enter' || ev.shiftKey || ev.isComposing || ev.keyCode === 229) return;
      if (!window.matchMedia('(pointer: fine)').matches) return;
      ev.preventDefault();
      form.requestSubmit();
    });
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var text = box.value.trim();
      if (!text) { box.focus(); return; }
      box.value = '';
      fit();
      onSend(text);
    });
  }

  function wireDialog(dialog) {
    dialog.addEventListener('click', function (ev) {
      if (ev.target === dialog || ev.target.closest('[data-close]')) dialog.close();
    });
  }

  // ---------- 廣告頁 ----------
  var chatDialog = $('#chat-dialog');
  if (chatDialog) {
    wireDialog(chatDialog);
    all('[data-open-chat]').forEach(function (b) { b.addEventListener('click', function () { chatDialog.showModal(); }); });
  }
  var quarter = $('.quarter-fig');
  if (quarter && 'IntersectionObserver' in window) {
    quarter.classList.add('wait');
    var seen = new IntersectionObserver(function (entries) {
      if (!entries.some(function (e) { return e.isIntersecting; })) return;
      quarter.classList.remove('wait');
      seen.disconnect();
    }, { threshold: 0.6 });
    seen.observe(quarter);
  }

  // ---------- 長桌 ----------
  var tableForm = $('#table-compose');
  if (tableForm) {
    var tableLog = $('#table-log');
    wireCompose(tableForm, function (text) {
      addSay(tableLog, 'songguo', text);
      setTimeout(function () { addSay(tableLog, 'fozone', '收到了，松果。這裡是原型，正式開桌以後，我會接著妳這句往下聊。'); }, 900);
    });
    $('#answer').addEventListener('click', function () { $('textarea', tableForm).focus(); });
  }

  // ---------- 燈牆 ----------
  var wall = $('#wall');
  if (wall) {
    var person = $('#person');
    var empties = 7;
    var shapes = ['round', 'shade', 'tall', 'candle'];
    var html = PEOPLE.map(function (p) {
      return '<li><button class="niche" type="button" data-id="' + p.id + '" style="--c:' + p.c + '"><span class="niche-in">' + lampOf(p.id) + '</span><strong>' + p.name + '</strong><small>' + p.does + '</small></button></li>';
    });
    for (var i = 0; i < empties; i += 1) {
      html.push('<li><button class="niche is-empty" type="button" data-id="empty"><span class="niche-in">' + lampHtml(shapes[i % 4], '#f2c078', true) + '</span><small>還空著</small></button></li>');
    }
    wall.innerHTML = html.join('');
    wireDialog(person);

    var openPerson = function (id) {
      var p = BY_ID[id];
      if (id === 'empty') {
        person.innerHTML = '<h2 id="person-name">這盞燈還沒點</h2><p class="ask">位子留著。坐下來的人，自己選要哪一種光。</p>' +
          '<div class="dialog-act"><a class="btn btn-small" href="index.html">看看怎麼坐下來</a><button class="btn btn-small btn-quiet" type="button" data-close>關上</button></div>';
      } else if (p && p !== FOZONE) {
        person.innerHTML = '<div class="person-grid"><div><div class="person-top">' + lampOf(id) + '<div><h2 id="person-name">' + p.name + '</h2><p>' + p.does + '</p></div></div>' +
          '<p class="person-intro">' + p.intro + '</p><p class="dialog-note">佛佐寫的，' + p.name + '看過，點頭才掛上來。</p>' +
          '<div class="dialog-act">' + (id === 'songguo' ? '<a class="btn btn-small" href="desk.html">這盞是妳的，去工作檯</a>' : '<a class="btn btn-small" href="table.html">到長桌找' + p.name + '</a>') + '<button class="btn btn-small btn-quiet" type="button" data-close>關上</button></div></div>' +
          '<div class="frame" role="group" aria-label="' + p.name + '的一頁式網站縮圖">' + miniHtml(p, id === 'songguo' ? VERSIONS[2] : null) + '</div></div>';
      } else return;
      person.classList.toggle('person', id !== 'empty');
      if (!person.open) person.showModal();
      person.scrollTop = 0;
    };
    wall.addEventListener('click', function (ev) {
      var b = ev.target.closest('.niche');
      if (b) openPerson(b.getAttribute('data-id'));
    });
    var fromHash = function () { if (location.hash) openPerson(location.hash.slice(1)); };
    person.addEventListener('close', function () { if (location.hash) history.replaceState(null, '', location.pathname + location.search); });
    window.addEventListener('hashchange', fromHash);
    fromHash();
  }

  // ---------- 我的工作檯 ----------
  var desk = $('#desk');
  if (desk) {
    var DAILY = 40; // 只拿來算蠟燭高度；一天幾次還沒定案
    var left = 31;
    var current = 3;
    var viewing = 4;
    var held = false;
    var log = $('#desk-log');
    var list = $('#versions');
    var decide = $('#decide');
    var form = $('#desk-compose');

    var showCount = function () {
      $('#left').textContent = left;
      $('.candle').style.setProperty('--left', left / DAILY);
      if (left > 0) return;
      $('.candle').classList.add('out');
      $('#left-note').textContent = '今天的用完了，明天再聊。想到什麼先記下來。';
      form.setAttribute('data-out', '');
      all('textarea, button, input', form).forEach(function (el) { el.disabled = true; });
    };

    var render = function () {
      $('#preview').innerHTML = miniHtml(BY_ID.songguo, VERSIONS[viewing - 1]);
      $('#site-title').textContent = current === 4 ? '第四版換上了' : (held ? '第四版先放著' : '第四版排好了');
      $('#now').textContent = '客人現在看到的是' + VERSIONS[current - 1].no + '。';
      list.innerHTML = VERSIONS.slice().reverse().map(function (v) {
        var tag = v.n === current ? '客人看到的' : (v.n === 4 && current !== 4 ? (held ? '先放著' : '等妳點頭') : '');
        return '<li><button type="button" data-n="' + v.n + '" aria-pressed="' + (v.n === viewing) + '"><b>' + v.no + '</b><em>' + tag + '</em><span>' + v.note + '</span></button></li>';
      }).join('');
      var no = VERSIONS[viewing - 1].no;
      if (viewing === current) decide.innerHTML = '<p>妳正在看' + no + '，跟客人看到的一樣。</p>';
      else if (viewing === 4) decide.innerHTML = '<p>橘色框是這次改的地方。</p><div><button class="btn btn-small" type="button" data-use>換上第四版</button>' + (held ? '' : '<button class="btn btn-small btn-quiet" type="button" data-hold>先不要</button>') + '</div>';
      else decide.innerHTML = '<p>這是以前的' + no + '，一直留著。</p><div><button class="btn btn-small btn-quiet" type="button" data-use>換回' + no + '</button></div>';
    };

    list.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-n]');
      if (!b) return;
      viewing = Number(b.getAttribute('data-n'));
      render();
      $('[data-n="' + viewing + '"]', list).focus({ preventScroll: true });
    });
    decide.addEventListener('click', function (ev) {
      if (ev.target.closest('[data-use]')) {
        current = viewing;
        render();
        addSay(log, 'fozone', '換好了，客人現在看到的是' + VERSIONS[current - 1].no + '。其他版本都留著，想換回去隨時可以。', null, true);
      } else if (ev.target.closest('[data-hold]')) {
        held = true;
        viewing = current;
        render();
        addSay(log, 'fozone', '好，' + VERSIONS[current - 1].no + '不動。第四版先放著，想改哪裡跟我說。', null, true);
      }
    });

    var spend = function (text, image) {
      if (left <= 0) return;
      left -= 1;
      addSay(log, 'songguo', text, image);
      showCount();
      setTimeout(function () {
        addSay(log, 'fozone', image ? '圖收到了。這裡是原型，圖只在妳這個畫面上，沒有傳出去。' : '記下了。這裡是原型，正式開始以後，我會照妳說的排出下一版。');
      }, 900);
    };
    wireCompose(form, function (text) { spend(text); });
    $('#pic').addEventListener('change', function (ev) {
      var file = ev.target.files && ev.target.files[0];
      if (file) spend('', URL.createObjectURL(file));
      ev.target.value = '';
    });
    render();
    showCount();
  }
})();
