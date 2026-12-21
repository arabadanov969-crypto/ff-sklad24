var U = 'https://' + 'zqlfsytvpxxyftbzqbop' + '.supabase.co';
var K = 'sb_publishable_CPbaDONyL4cZz1pz1-VkSw_3DG8oO4p';
var T = localStorage.getItem('t') || '', R = localStorage.getItem('r') || '', I = localStorage.getItem('i') || '';
var P = null, L = new Array(), C = new Array(), Q = '';
var CFG = JSON.parse(localStorage.getItem('cfg11') || 'null') || { acc: '#4f46e5', colLoc: true };

function save() { localStorage.setItem('cfg11', JSON.stringify(CFG)); app(); }
function el(t, s, txt) { var e = document.createElement(t); if (s) e.style.cssText = s; if (txt !== undefined) e.textContent = txt; return e; }

function q(p, m, b, cb, noRetry) {
  var x = new XMLHttpRequest(); x.open(m || 'GET', U + p, true);
  x.setRequestHeader('apikey', K); x.setRequestHeader('Authorization', 'Bearer ' + (T || K));
  x.setRequestHeader('Content-Type', 'application/json'); x.setRequestHeader('Prefer', 'return=representation');
  x.onload = function() {
    var d = null; try { d = JSON.parse(x.responseText); } catch(e) {}
    var msg = (d && (d.msg || d.message)) || ('Ошибка ' + x.status);
    if ((x.status === 401 || msg.indexOf('JWT') !== -1) && R && !noRetry && p.indexOf('/auth/v1/token') === -1) {
      var rx = new XMLHttpRequest(); rx.open('POST', U + '/auth/v1/token?grant_type=refresh_token', true);
      rx.setRequestHeader('apikey', K); rx.setRequestHeader('Content-Type', 'application/json');
      rx.onload = function() {
        var rd = null; try { rd = JSON.parse(rx.responseText); } catch(er) {}
        if (rd && rd.access_token) {
          T = rd.access_token; R = rd.refresh_token || R;
          localStorage.setItem('t', T); localStorage.setItem('r', R);
          q(p, m, b, cb, true);
        } else {
          localStorage.clear(); T = ''; R = ''; I = ''; login('Сессия истекла, войдите снова');
        }
      };
      rx.send(JSON.stringify({ refresh_token: R }));
      return;
    }
    if (x.status >= 200 && x.status < 300) cb(null, d); else cb(msg);
  };
  x.send(b ? JSON.stringify(b) : null);
}

function login(err) {
  document.body.innerHTML = '';
  document.body.style.cssText = 'margin:0;font-family:system-ui,sans-serif;background:linear-gradient(135deg,#0f172a,#1e1b4b);display:flex;align-items:center;justify-content:center;min-height:100vh';
  var box = el('div', 'background:#fff;padding:32px;border-radius:18px;width:350px;box-shadow:0 20px 40px rgba(0,0,0,0.4)');
  box.append(el('h2', 'margin:0 0 18px;text-align:center;color:#0f172a', '📦 WMS Фулфилмент'));
  var em = el('input', 'width:100%;box-sizing:border-box;padding:11px;margin-bottom:10px;border:1px solid #cbd5e1;border-radius:10px'); em.type = 'email'; em.placeholder = 'Email';
  var pw = el('input', 'width:100%;box-sizing:border-box;padding:11px;margin-bottom:14px;border:1px solid #cbd5e1;border-radius:10px'); pw.type = 'password'; pw.placeholder = 'Пароль';
  var btn = el('button', 'width:100%;padding:12px;background:' + CFG.acc + ';color:#fff;border:none;border-radius:10px;font-weight:700;cursor:pointer', 'Войти');
  var er = el('div', 'color:red;font-size:12px;margin-top:10px;text-align:center', err || '');
  btn.onclick = function() {
    btn.textContent = 'Вход...';
    q('/auth/v1/token?grant_type=password', 'POST', { email: em.value.trim(), password: pw.value }, function(e, d) {
      btn.textContent = 'Войти'; if (e) { er.textContent = e; return; }
      T = d.access_token; R = d.refresh_token || ''; I = d.user.id;
      localStorage.setItem('t', T); localStorage.setItem('r', R); localStorage.setItem('i', I);
      boot();
    }, true);
  };
  box.append(em, pw, btn, er); document.body.appendChild(box);
}

function app() {
  var adm = P.role === 'admin';
  document.body.innerHTML = '';
  document.body.style.cssText = 'margin:0;font-family:system-ui,sans-serif;background:#f1f5f9;color:#0f172a;padding-bottom:30px';

  var hd = el('div', 'background:#020617;color:#fff;padding:14px 20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px');
  hd.append(el('strong', '', '📦 WMS СКЛАД — ' + P.company_name));
  var bar = el('div', 'display:flex;gap:6px;flex-wrap:wrap;align-items:center');
  var b2 = el('button', 'background:' + CFG.acc + ';color:#fff;border:none;padding:7px 11px;border-radius:8px;cursor:pointer', '🎨 Кнопки');
  b2.onclick = function() { CFG.acc = CFG.acc === '#4f46e5' ? '#059669' : (CFG.acc === '#059669' ? '#e11d48' : '#4f46e5'); save(); };
  var b3 = el('button', 'background:#334155;color:#fff;border:none;padding:7px 11px;border-radius:8px;cursor:pointer', CFG.colLoc ? 'Скрыть ячейки' : 'Показать ячейки');
  b3.onclick = function() { CFG.colLoc = !CFG.colLoc; save(); };
  var b4 = el('button', 'background:#e11d48;color:#fff;border:none;padding:7px 11px;border-radius:8px;cursor:pointer', 'Выйти');
  b4.onclick = function() { localStorage.clear(); T = ''; R = ''; I = ''; login(); };
  bar.append(b2, b3, b4); hd.append(bar); document.body.appendChild(hd);

  var w = el('div', 'max-width:1150px;margin:20px auto;padding:0 16px;display:flex;flex-direction:column;gap:16px');
  var cSt = 'background:#ffffff;padding:18px;border-radius:14px;border:1px solid #e2e8f0';
  var iSt = 'padding:8px 10px;border-radius:8px;border:1px solid #cbd5e1;margin-right:6px;margin-bottom:6px';

  if (adm) {
    var p1 = el('div', cSt); p1.append(el('h4', 'margin:0 0 10px', '👤 Новый клиент'));
    var cn = el('input', iSt); cn.placeholder = 'Бренд (Kinder)';
    var cm = el('input', iSt); cm.placeholder = 'Email';
    var cp = el('input', iSt); cp.placeholder = 'Пароль (6+ симв)';
    var cb = el('button', 'padding:8px 14px;background:#059669;color:#fff;border:none;border-radius:8px;cursor:pointer', 'Создать');
    cb.onclick = function() {
      q('/auth/v1/signup', 'POST', { email: cm.value.trim(), password: cp.value }, function(e, d) {
        if (e) return alert(e);
        var uid = (d.user && d.user.id) || d.id;
        q('/rest/v1/profiles', 'POST', { id: uid, email: cm.value.trim(), company_name: cn.value, role: 'client' }, function(e2) { if (e2) return alert(e2); alert('Создан!'); boot(); });
      });
    };
    p1.append(cn, cm, cp, cb);

    var p2 = el('div', cSt); p2.append(el('h4', 'margin:0 0 10px', '👕 Добавить товар'));
    var sel = el('select', iSt); C.forEach(function(cl) { sel.add(new Option(cl.company_name, cl.id)); });
    var pa = el('input', iSt + ';width:100px'); pa.placeholder = 'Артикул';
    var pn = el('input', iSt + ';width:130px'); pn.placeholder = 'Название';
    var pc = el('input', iSt + ';width:80px'); pc.placeholder = 'Цвет';
    var ps = el('input', iSt + ';width:70px'); ps.placeholder = 'Размер';
    var pl = el('input', iSt + ';width:70px'); pl.placeholder = 'Ячейка';
    var pq = el('input', iSt + ';width:65px'); pq.type = 'number'; pq.value = '0';
    var pb = el('button', 'padding:8px 14px;background:' + CFG.acc + ';color:#fff;border:none;border-radius:8px;cursor:pointer', 'Добавить');
    pb.onclick = function() {
      if (!sel.value) return alert('Сначала выберите клиента из списка!');
      if (!pa.value.trim() && !pn.value.trim()) return alert('Введите хотя бы артикул или название товара!');
      pb.textContent = '⏳...';
      q('/rest/v1/products', 'POST', { client_id: sel.value, article: pa.value.trim() || '-', name: pn.value.trim() || 'Товар', color: pc.value.trim(), size: ps.value.trim(), location: pl.value.trim(), quantity: parseInt(pq.value) || 0 }, function(e) {
        pb.textContent = 'Добавить';
        if (e) return alert('Ошибка добавления товара: ' + e);
        boot();
      });
    };
    p2.append(sel, pa, pn, pc, ps, pl, pq, pb); w.append(p1, p2);
  }

  var ct = el('div', cSt + ';overflow-x:auto');
  var si = el('input', iSt); si.placeholder = '🔍 Поиск...'; si.value = Q; si.oninput = function() { Q = si.value; app(); };
  ct.append(si);
  var tbl = el('table', 'width:100%;border-collapse:collapse;font-size:14px;margin-top:8px');
  var hr = tbl.insertRow();
  new Array('Клиент', 'Артикул', 'Товар', 'Цвет', 'Размер', CFG.colLoc ? 'Ячейка' : '', 'Остаток', adm ? 'Действия' : '').forEach(function(h) {
    if (h) hr.append(el('th', 'text-align:left;padding:9px;border-bottom:2px solid #cbd5e1', h));
  });

  var cMap = {}; C.forEach(function(cl) { cMap[cl.id] = cl.company_name; });

  L.filter(function(p) { return (adm || p.client_id === I) && (!Q || (p.article + p.name + (p.size || '')).toLowerCase().indexOf(Q.toLowerCase()) !== -1); }).forEach(function(p) {
    var r = tbl.insertRow();
    var brandName = (p.profiles && p.profiles.company_name) || cMap[p.client_id] || '-';
    var arr = new Array(brandName, p.article, p.name, p.color || '-', p.size || '-');
    if (CFG.colLoc) arr.push(p.location || '-');
    arr.push(p.quantity + ' шт.');
    arr.forEach(function(v) { var td = r.insertCell(); td.textContent = v; td.style.cssText = 'padding:9px;border-bottom:1px solid #e2e8f0'; });
    if (adm) {
      var ca = r.insertCell(); ca.style.cssText = 'padding:9px;border-bottom:1px solid #e2e8f0';
      var plus = el('button', 'background:#059669;color:#fff;border:none;padding:4px 9px;border-radius:6px;margin-right:4px;cursor:pointer', '+');
      plus.onclick = function() { var n = parseInt(prompt('Приход:')); if (n > 0) q('/rest/v1/products?id=eq.' + p.id, 'PATCH', { quantity: p.quantity + n }, function() { boot(); }); };
      var min = el('button', 'background:#e11d48;color:#fff;border:none;padding:4px 9px;border-radius:6px;cursor:pointer', '-');
      min.onclick = function() { var n = parseInt(prompt('Отгрузка:')); if (n > 0 && n <= p.quantity) q('/rest/v1/products?id=eq.' + p.id, 'PATCH', { quantity: p.quantity - n }, function() { boot(); }); };
      ca.append(plus, min);
    }
  });
  ct.append(tbl); w.append(ct); document.body.appendChild(w);
}

function boot() {
  if (!T || !I) return login();
  q('/rest/v1/profiles?id=eq.' + I + '&select=*', 'GET', null, function(e, d) {
    if (e || !d || !d.length) {
localStorage.clear(); T = ''; R = ''; I = ''; return login(e || 'Профиль не найден');
}
P = d.shift();
q('/rest/v1/profiles?role=eq.client&select=', 'GET', null, function(e3, cl) {
C = cl || new Array();
q('/rest/v1/products?select=', 'GET', null, function(e2, pr) {
L = pr || new Array();
app();
});
});
});
}
boot();n;n(function() {
  var chOpen = false, chCid = '', chTmr = null;
  function mk(t, css, txt) { var e = document.createElement(t); if (css) e.style.cssText = css; if (txt !== undefined) e.textContent = txt; return e; }

  function getActiveClient() {
    var sel = Array.from(document.querySelectorAll('select')).find(function(s) {
      return s.options && s.options.length > 0 && Array.from(s.options).some(function(o) {
        return o.textContent && o.textContent.indexOf('Все клиенты') !== -1;
      });
    });
    if (sel && sel.value && sel.value !== 'all') {
      var opt = sel.options[sel.selectedIndex];
      return { id: sel.value, name: opt ? opt.textContent.trim() : 'выбранного клиента' };
    }
    return null;
  }

  function getHiddenHistory() {
    try { return JSON.parse(localStorage.getItem('wms_hidden_hist') || '[]'); } catch (e) { return []; }
  }

  function addHiddenHistory(texts) {
    var cur = getHiddenHistory();
    texts.forEach(function(t) { if (t && cur.indexOf(t) === -1) cur.push(t); });
    if (cur.length > 500) cur = cur.slice(cur.length - 500);
    localStorage.setItem('wms_hidden_hist', JSON.stringify(cur));
  }

  function kickIfBlocked() {
    if (typeof P === 'undefined' || !P || P.role === 'admin') return;
    if (P.role === 'blocked') {
      localStorage.removeItem('t'); localStorage.removeItem('r'); localStorage.removeItem('i');
      alert('⛔ Доступ к личному кабинету приостановлен администратором.');
      location.reload();
      return;
    }
    q('/rest/v1/profiles?id=eq.' + I + '&select=role', 'GET', null, function(e, d) {
      if (!e && d && d.length && d[0].role === 'blocked') {
        localStorage.removeItem('t'); localStorage.removeItem('r'); localStorage.removeItem('i');
        alert('⛔ Доступ к личному кабинету приостановлен администратором.');
        location.reload();
      }
    });
  }

  function renderAccessControls() {
    if (typeof P === 'undefined' || !P || P.role !== 'admin') return;
    var sideH = Array.from(document.querySelectorAll('h3,h4,div,strong')).find(function(el) {
      return el.textContent && el.textContent.trim().indexOf('Клиенты склада') === 0;
    });
    if (!sideH) return;
    var box = sideH.parentElement;
    if (!box || box.dataset.accBusy) return;
    box.dataset.accBusy = '1';

    q('/rest/v1/profiles?role=in.(client,blocked)&select=id,company_name,email,role', 'GET', null, function(e, list) {
      delete box.dataset.accBusy;
      if (e || !list) return;
      list.forEach(function(cl) {
        var row = Array.from(box.querySelectorAll('div')).find(function(d) {
          return d.textContent && d.textContent.indexOf(cl.company_name) !== -1 && d.children.length >= 1 && d.offsetHeight < 75;
        });
        if (!row) return;
        if (cl.email && !row.querySelector('.wms-cl-mail')) {
          var emTag = mk('div', 'font-size:10.5px;opacity:.7;font-weight:400;width:100%;margin-top:2px;word-break:break-all', '✉️ ' + cl.email);
          emTag.className = 'wms-cl-mail';
          row.style.flexWrap = 'wrap';
          row.appendChild(emTag);
        }
        var isRestricted = cl.role === 'blocked';
        var btn = row.querySelector('.wms-acc-btn');
        if (!btn) {
          btn = mk('button', 'border:none;border-radius:6px;padding:3px 7px;font-size:11px;font-weight:700;cursor:pointer;margin-left:4px');
          btn.className = 'wms-acc-btn';
          row.appendChild(btn);
        }
        btn.textContent = isRestricted ? '🔓' : '🚫';
        btn.title = isRestricted ? 'Восстановить доступ клиенту' : 'Приостановить доступ клиенту';
        btn.style.background = isRestricted ? '#059669' : '#dc2626';
        btn.style.color = '#fff';
        btn.onclick = function(ev) {
          ev.stopPropagation();
          var nextRole = isRestricted ? 'client' : 'blocked';
          var msg = isRestricted ? ('Восстановить доступ клиенту «' + cl.company_name + '»?') : ('Приостановить доступ клиенту «' + cl.company_name + '» и завершить его сессию?');
          if (!confirm(msg)) return;
          q('/rest/v1/profiles?id=eq.' + cl.id, 'PATCH', { role: nextRole }, function(err) {
            if (err) alert('Ошибка изменения статуса: ' + err);
            else renderAccessControls();
          });
        };
      });
    });
  }

  function openInviteModal() {
    if (document.getElementById('inv-modal')) return;
    var u = 'https://' + 'ff-sklad24' + '.ru/';
    var inviteTxt = 'Здравствуйте! Личный кабинет нашего фулфилмента для отслеживания остатков и заявок (вход и регистрация по одной ссылке): ' + u;
    var msg = encodeURIComponent(inviteTxt);
    var encU = encodeURIComponent(u);

    var bg = mk('div', 'position:fixed;inset:0;background:rgba(0,0,0,.65);display:flex;align-items:center;justify-content:center;padding:16px;z-index:99999');
    bg.id = 'inv-modal';
    var box = mk('div', 'background:#1e293b;color:#fff;padding:22px;border-radius:16px;width:100%;max-width:390px;border:1px solid #475569');
    box.appendChild(mk('h3', 'margin:0 0 10px', '🔗 Пригласить клиента'));
    box.appendChild(mk('p', 'margin:0 0 12px;font-size:13px;opacity:.8', 'Единая ссылка для входа и регистрации клиентов:'));

    var inp = mk('input', 'width:100%;box-sizing:border-box;padding:9px 10px;border-radius:8px;border:1px solid #475569;background:#0f172a;color:#38bdf8;font-size:12.5px;margin-bottom:14px');
    inp.value = u; inp.readOnly = true; inp.onclick = function() { inp.select(); };
    box.appendChild(inp);

    var grid = mk('div', 'display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px');
    var socials = [
      ['✈️ Telegram', '#0284c7', 'https://' + 't.me/share/url?url=' + encU + '&text=' + encodeURIComponent('Личный кабинет фулфилмента (вход и регистрация):')],
      ['⚡ MAX', '#6366f1', 'https://' + 'max.ru/share?url=' + encU + '&text=' + encodeURIComponent('Личный кабинет фулфилмента (вход и регистрация):')],
      ['💬 WhatsApp', '#16a34a', 'https://' + 'wa.me/?text=' + msg],
      ['🌐 ВКонтакте', '#2563eb', 'https://' + 'https://vk.com' + encU]
    ];

    socials.forEach(function(s) {
      var a = mk('a', 'display:block;text-align:center;background:' + s[1] + ';color:#fff;padding:10px;border-radius:8px;text-decoration:none;font-weight:600;font-size:13px', s[0]);
      a.href = s[2]; a.target = '_blank';
      a.onclick = function() { if (navigator.clipboard) navigator.clipboard.writeText(inviteTxt); };
      grid.appendChild(a);
    });
    box.appendChild(grid);

    var cp = mk('button', 'width:100%;padding:10px;background:#059669;color:#fff;border:none;border-radius:8px;font-weight:600;cursor:pointer;margin-bottom:8px;font-size:13px', '📋 Скопировать ссылку');
    cp.onclick = function() {
      if (navigator.clipboard) navigator.clipboard.writeText(u);
      else { inp.select(); document.execCommand('copy'); }
      cp.textContent = '✅ Ссылка скопирована!';
    };

    var cl = mk('button', 'width:100%;padding:8px;background:transparent;color:#94a3b8;border:none;cursor:pointer;font-size:13px', 'Закрыть');
    cl.onclick = function() { bg.remove(); };
    box.append(cp, cl); bg.appendChild(box); document.body.appendChild(bg);
  }

  function cleanLoginScreen(box) {
    if (!box || (typeof P !== 'undefined' && P)) return;
    Array.from(box.querySelectorAll('button')).forEach(function(b) {
      var txt = (b.textContent || '').trim();
      var isAllowed = txt === 'Войти' || txt === 'Зарегистрироваться' || txt.indexOf('Вход') !== -1 || txt.indexOf('Регистрация') !== -1;
      if (!isAllowed) {
        var wrap = b.parentElement;
        b.style.display = 'none';
        if (wrap && wrap !== box && wrap.id !== 'wms-auth-tabs' && !wrap.querySelector('input')) {
          wrap.style.display = 'none';
        }
      }
    });
    Array.from(document.querySelectorAll('body > button, body > div > button')).forEach(function(b) {
      if (!box.contains(b)) b.style.display = 'none';
    });
  }

  function enhanceLogin() {
    var btn = Array.from(document.querySelectorAll('button')).find(function(b) { return b.textContent === 'Войти' || b.textContent === 'Зарегистрироваться'; });
    if (!btn) return;
    var box = btn.parentElement;
    cleanLoginScreen(box);
    if (document.getElementById('wms-auth-tabs')) return;

    var inps = box.querySelectorAll('input'), emI = inps[0], pwI = inps[1], err = box.lastElementChild;
    var titleEl = box.querySelector('h2');

    var tabs = mk('div', 'display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:4px;border-radius:10px;margin-bottom:14px');
    tabs.id = 'wms-auth-tabs';
    var tLog = mk('button', '', '🔑 Вход');
    var tReg = mk('button', '', '📝 Регистрация');
    tabs.append(tLog, tReg);
    titleEl.parentNode.insertBefore(tabs, titleEl.nextSibling);

    var bInp = mk('input', emI.style.cssText + ';display:none'); bInp.placeholder = 'Название бренда / ИП';
    var nInp = mk('input', emI.style.cssText + ';display:none'); nInp.id = 'u-nm'; nInp.placeholder = 'Ваше имя';
    nInp.oninput = function() { localStorage.setItem('wms_uname', nInp.value.trim()); };
    box.insertBefore(bInp, emI);
    box.insertBefore(nInp, emI);

    var origLogin = btn.onclick;
    var isReg = false;

    function setMode(regMode) {
      isReg = regMode;
      err.textContent = '';
      tLog.style.cssText = 'padding:8px;border:none;border-radius:8px;font-weight:700;cursor:pointer;font-size:13px;' + (!regMode ? 'background:#4f46e5!important;color:#fff!important' : 'background:transparent!important;color:#94a3b8!important');
      tReg.style.cssText = 'padding:8px;border:none;border-radius:8px;font-weight:700;cursor:pointer;font-size:13px;' + (regMode ? 'background:#059669!important;color:#fff!important' : 'background:transparent!important;color:#94a3b8!important');
      bInp.style.display = regMode ? 'block' : 'none';
      nInp.style.display = regMode ? 'block' : 'none';
      btn.textContent = regMode ? 'Зарегистрироваться' : 'Войти';
btn.style.cssText = 'width:100%;padding:12px;color:#fff!important;border:none;border-radius:10px;font-weight:700;cursor:pointer;background:' + (regMode ? '#059669!important' : (((typeof CFG !== 'undefined' && CFG.acc) || '#4f46e5') + '!important'));
}
setMode(location.search.indexOf('reg=1') !== -1);
tLog.onclick = function(e) { e.preventDefault(); setMode(false); };
tReg.onclick = function(e) { e.preventDefault(); setMode(true); };
btn.onclick = function() {
if (!isReg) return origLogin && origLogin();
var bn = bInp.value.trim(), em = emI.value.trim(), pw = pwI.value;
if (!bn || !em || pw.length < 6) { err.style.color = 'red'; err.textContent = 'Заполните бренд, email и пароль (6+ симв.)'; return; }
btn.textContent = 'Создаём...';
q('/auth/v1/signup', 'POST', { email: em, password: pw }, function(e, d) {
if (e) {
if (e.indexOf('already registered') !== -1) {
setMode(false);
err.style.color = '#38bdf8';
err.textContent = 'Этот email уже зарегистрирован! Нажмите кнопку «Войти» ниже.';
return;
}
btn.textContent = 'Зарегистрироваться';
err.textContent = e;
return;
}
var uid = (d.user && d.user.id) || d.id;
q('/rest/v1/profiles', 'POST', { id: uid, email: em, company_name: bn, role: 'client' }, function(e2) {
if (e2) { btn.textContent = 'Зарегистрироваться'; err.textContent = e2; return; }
if (d.access_token) { T = d.access_token; R = d.refresh_token || ''; I = uid; localStorage.setItem('t', T); localStorage.setItem('r', R); localStorage.setItem('i', I); boot(); }
else { err.style.color = '#059669'; err.textContent = 'Готово! Переключитесь на «Вход» и войдите.'; setMode(false); }
});
});
};
}
function openClearChoiceModal(box, oldBtn, activeCl) {
if (document.getElementById('wms-clr-choice')) return;
var bg = mk('div', 'position:fixed;inset:0;background:rgba(0,0,0,.75);z-index:100005;display:flex;align-items:center;justify-content:center;padding:16px');
bg.id = 'wms-clr-choice';
var card = mk('div', 'background:#1e293b;color:#fff;padding:22px;border-radius:16px;width:100%;max-width:370px;border:1px solid #475569;box-shadow:0 20px 45px rgba(0,0,0,.55)');
card.appendChild(mk('h3', 'margin:0 0 8px;font-size:16px', '🗑️ Очистка истории движений'));
var subTxt = activeCl ? ('Выбран клиент: «' + activeCl.name + '». Где стереть историю?') : 'Выбраны все клиенты склада. Где стереть историю?';
card.appendChild(mk('p', 'margin:0 0 16px;font-size:13px;opacity:.85;line-height:1.4', subTxt));
var btnSelf = mk('button', 'width:100%;padding:11px;background:#0284c7;color:#fff;border:none;border-radius:10px;font-weight:700;cursor:pointer;font-size:13.5px;margin-bottom:8px', '👁️ Стереть только у себя');
btnSelf.onclick = function() {
var rows = Array.from(box.querySelectorAll('div')).filter(function(d) {
return d.querySelector('button') && !d.querySelector('button[data-wms-fixed="1"]') && d.offsetHeight > 20 && d.offsetHeight < 120;
});
var toHide = [];
rows.forEach(function(r) {
var txt = (r.textContent || '').trim();
if (!activeCl || txt.indexOf(activeCl.name) !== -1) {
toHide.push(txt);
r.style.display = 'none';
}
});
addHiddenHistory(toHide);
bg.remove();
};
var btnBoth = mk('button', 'width:100%;padding:11px;background:#dc2626;color:#fff;border:none;border-radius:10px;font-weight:700;cursor:pointer;font-size:13.5px;margin-bottom:8px', '🗑️ Стереть у себя и у клиента');
btnBoth.onclick = function() {
bg.remove();
oldBtn.textContent = 'Очищаем...';
var targetId = activeCl ? activeCl.id : null;
var filters = targetId ? ['client_id=eq.' + targetId, 'user_id=eq.' + targetId] : ['id=not.is.null', 'created_at=not.is.null'];
var origConfirm = window.confirm;
window.confirm = function() { return true; };
var rowBtns = Array.from(box.querySelectorAll('button')).filter(function(b) {
if (b.dataset.wmsFixed || (b.textContent && b.textContent.indexOf('Закрыть') !== -1)) return false;
if (targetId) {
var rowEl = b.parentElement;
return rowEl && rowEl.textContent && rowEl.textContent.indexOf(activeCl.name) !== -1;
}
return true;
});
rowBtns.forEach(function(rb) { rb.click(); });
window.confirm = origConfirm;
['movements', 'stock_movements', 'history', 'logs', 'operations', 'actions', 'wms_history'].forEach(function(tbl) {
filters.forEach(function(flt) {
q('/rest/v1/' + tbl + '?' + flt, 'DELETE', null, function() {});
});
});
setTimeout(function() {
oldBtn.textContent = '🗑️ Очистить всё';
if (!targetId) {
Array.from(box.querySelectorAll('div')).forEach(function(d) {
if (d.scrollHeight > d.clientHeight || d.style.overflowY === 'auto' || d.style.maxHeight) {
d.innerHTML = 'История движений очищена';
}
});
} else {
rowBtns.forEach(function(rb) { if (rb.parentElement) rb.parentElement.remove(); });
}
}, 700);
};
var btnCancel = mk('button', 'width:100%;padding:8px;background:transparent;color:#94a3b8;border:none;cursor:pointer;font-size:13px', 'Отмена');
btnCancel.onclick = function() { bg.remove(); };
card.append(btnSelf, btnBoth, btnCancel);
bg.appendChild(card);
document.body.appendChild(bg);
}
function fixHistoryClear() {
if (typeof P === 'undefined' || !P) return;
var modalH = Array.from(document.querySelectorAll('h2,h3,h4,div,strong,span')).find(function(el) {
return el.textContent && el.textContent.indexOf('История движений') !== -1 && el.children.length <= 2 && el.offsetHeight > 0 && el.offsetHeight < 55;
});
if (!modalH) return;
var box = modalH.parentElement;
if (box && box.parentElement && box.parentElement.querySelectorAll('button').length >= 2) box = box.parentElement;
if (!box) return;
var hidden = getHiddenHistory();
if (hidden.length) {
Array.from(box.querySelectorAll('div')).forEach(function(d) {
if (d.style.display !== 'none' && d.querySelector('button') && !d.querySelector('button[data-wms-fixed="1"]') && d.offsetHeight > 20 && d.offsetHeight < 120) {
if (hidden.indexOf((d.textContent || '').trim()) !== -1) d.style.display = 'none';
}
});
}
var oldBtn = Array.from(box.querySelectorAll('button')).find(function(b) {
return b.textContent && b.textContent.indexOf('Очистить') !== -1 && !b.dataset.wmsFixed;
});
if (oldBtn) {
var newBtn = oldBtn.cloneNode(true);
newBtn.dataset.wmsFixed = '1';
oldBtn.parentNode.replaceChild(newBtn, oldBtn);
oldBtn = newBtn;
} else if (!box.querySelector('button[data-wms-fixed="1"]')) {
oldBtn = mk('button', 'background:#dc2626;color:#fff;border:none;padding:6px 11px;border-radius:8px;cursor:pointer;font-size:12px;font-weight:600;margin-left:10px', '🗑️ Очистить всё');
oldBtn.dataset.wmsFixed = '1';
modalH.parentNode.appendChild(oldBtn);
} else {
return;
}
oldBtn.onclick = function(e) {
e.preventDefault();
e.stopImmediatePropagation();
if (P.role === 'admin') {
openClearChoiceModal(box, oldBtn, getActiveClient());
return;
}
if (!confirm('Очистить вашу историю движений?')) return;
oldBtn.textContent = 'Очищаем...';
['movements', 'stock_movements', 'history', 'logs', 'operations', 'actions', 'wms_history'].forEach(function(tbl) {
q('/rest/v1/' + tbl + '?client_id=eq.' + I, 'DELETE', null, function() {});
q('/rest/v1/' + tbl + '?user_id=eq.' + I, 'DELETE', null, function() {});
});
setTimeout(function() {
oldBtn.textContent = '🗑️ Очистить всё';
Array.from(box.querySelectorAll('div')).forEach(function(d) {
if (d.scrollHeight > d.clientHeight || d.style.overflowY === 'auto' || d.style.maxHeight) {
d.innerHTML = 'История движений очищена';
}
});
}, 700);
};
}
function fillClients(sel) {
if (!sel) return;
q('/rest/v1/profiles?role=in.(client,blocked)&select=id,company_name,role', 'GET', null, function(e, d) {
if (e || !d) return;
var oldVal = sel.value || chCid;
sel.innerHTML = '';
d.forEach(function(cl) {
var label = (cl.role === 'blocked' ? '🚫 [Ограничен] ' : 'Бренд: ') + cl.company_name;
sel.add(new Option(label, cl.id));
});
if (oldVal && Array.from(sel.options).some(function(o) { return o.value === oldVal; })) sel.value = oldVal;
chCid = sel.value;
loadChat();
});
}
function loadChat() {
if (!chOpen || typeof P === 'undefined' || !P) return;
var adm = P.role === 'admin', cid = adm ? chCid : I, list = document.getElementById('ch-list');
if (!list || list.dataset.aiMode === '1') return;
if (!cid) { list.innerHTML = 'Сначала создайте клиента, чтобы открыть чат'; return; }
q('/rest/v1/messages?client_id=eq.' + cid + '&order=created_at.asc&limit=50', 'GET', null, function(e, d) {
if (e || !d || list.dataset.aiMode === '1') return;
list.innerHTML = '';
if (!d.length) list.appendChild(mk('div', 'opacity:.6;text-align:center;margin-top:40px', 'Сообщений пока нет'));
d.forEach(function(m) {
var mine = (adm && m.is_admin) || (!adm && !m.is_admin);
var row = mk('div', 'margin-bottom:8px;display:flex;flex-direction:column;align-items:' + (mine ? 'flex-end' : 'flex-start'));
var bbl = mk('div', 'max-width:84%;padding:8px 11px;border-radius:12px;font-size:13px;background:' + (mine ? '#4f46e5' : '#64748b33') + ';color:' + (mine ? '#fff' : 'inherit'), m.text);
var meta = mk('div', 'font-size:10.5px;opacity:.75;margin-top:2px;font-weight:600;display:flex;align-items:center;gap:6px');
meta.appendChild(mk('span', '', m.sender_name + ' • ' + new Date(m.created_at).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })));
if (adm) {
var delM = mk('button', 'background:none;border:none;color:#f87171;cursor:pointer;font-size:11px;padding:0', '🗑️');
delM.title = 'Удалить это сообщение';
delM.onclick = function() { if (confirm('Удалить это сообщение?')) q('/rest/v1/messages?id=eq.' + m.id, 'DELETE', null, function() { row.remove(); }); };
meta.appendChild(delM);
}
row.append(bbl, meta); list.appendChild(row);
});
list.scrollTop = list.scrollHeight;
});
}
function setup() {
enhanceLogin();
if (typeof P === 'undefined' || !P) return;
if (P.role === 'blocked') { kickIfBlocked(); return; }
var adm = P.role === 'admin';
var hs = document.querySelector('body>div:first-child strong');
var un = localStorage.getItem('wms_uname');
if (hs && un && hs.textContent.indexOf(un) === -1) hs.textContent += ' (' + un + ')';
var hd = document.querySelector('body>div:first-child>div');
if (hd && adm && !document.getElementById('inv-btn')) {
var inv = mk('button', 'background:#059669;color:#fff;border:none;padding:7px 12px;border-radius:8px;cursor:pointer;font-size:13px;font-weight:600', '🔗 Пригласить');
inv.id = 'inv-btn'; inv.onclick = openInviteModal; hd.insertBefore(inv, hd.firstChild);
}
if (adm) renderAccessControls();
fixHistoryClear();
if (document.getElementById('ch-fab')) return;
var fab = mk('button', 'position:fixed;right:20px;bottom:20px;z-index:9990;background:#4f46e5;color:#fff;border:none;padding:12px 18px;border-radius:30px;box-shadow:0 8px 20px rgba(0,0,0,.3);cursor:pointer;font-size:13.5px;font-weight:600', '💬 Чат с клиентом');
fab.id = 'ch-fab'; document.body.appendChild(fab);
var win = mk('div', 'display:none;position:fixed;right:20px;bottom:74px;width:330px;height:410px;z-index:9990;background:#1e293b;color:#fff;border-radius:16px;box-shadow:0 15px 35px rgba(0,0,0,.35);flex-direction:column;overflow:hidden;border:1px solid #475569');
var hdW = mk('div', 'padding:12px 14px;background:#4f46e5;color:#fff;font-weight:700;display:flex;justify-content:space-between;align-items:center');
var hdTitle = mk('span', 'font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap', '💬 Чат с клиентом');
var xBtn = mk('button', 'background:none;border:none;color:#fff;cursor:pointer', '✕');
hdW.append(hdTitle, xBtn);
var sb = mk('div', 'padding:6px 10px;border-bottom:1px solid #475569;display:block');
var list = mk('div', 'flex:1;padding:12px;overflow-y:auto'); list.id = 'ch-list';
var ft = mk('div', 'padding:8px;border-top:1px solid #475569;display:flex;gap:6px');
var inp = mk('input', 'flex:1;padding:8px;border-radius:8px;border:1px solid #475569;background:#0f172a;color:#fff'); inp.placeholder = 'Сообщение...';
var snd = mk('button', 'padding:8px 12px;background:#4f46e5;color:#fff;border:none;border-radius:8px;cursor:pointer', '➤');
ft.append(inp, snd); win.append(hdW, sb, list, ft); document.body.appendChild(win);
var sel = null;
if (adm) {
sel = mk('select', 'width:100%;padding:6px;border-radius:8px');
sel.onchange = function() { chCid = sel.value; loadChat(); };
sb.appendChild(sel); fillClients(sel);
} else {
var admBadge = mk('div', 'padding:6px 10px;border-radius:8px;background:#0f172a;color:#38bdf8;font-size:12.5px;font-weight:600', '👤 Получатель: Мой Фулфилмент (Админ)');
sb.appendChild(admBadge);
hdTitle.textContent = '💬 Чат с клиентом • Мой Фулфилмент (Админ)';
q('/rest/v1/profiles?role=eq.admin&select=company_name&limit=1', 'GET', null, function(e, d) {
if (!e && d && d.length && d[0].company_name) {
admBadge.textContent = '👤 Получатель: ' + d[0].company_name;
hdTitle.textContent = '💬 Чат с клиентом • ' + d[0].company_name;
}
});
}
fab.onclick = function() {
chOpen = !chOpen;
win.style.display = chOpen ? 'flex' : 'none';
if (chOpen) {
if (list.dataset.aiMode !== '1') {
if (adm) fillClients(sel); else loadChat();
}
chTmr = setInterval(loadChat, 4000);
} else {
clearInterval(chTmr);
}
};
xBtn.onclick = function() { chOpen = false; win.style.display = 'none'; clearInterval(chTmr); };
var send = function() {
if (list.dataset.aiMode === '1') {
if (window.wmsSendAi) window.wmsSendAi(list, inp);
return;
}
var txt = inp.value.trim(), cid = adm ? (sel ? sel.value : chCid) : I;
if (!txt) return;
if (!cid) return alert('Не выбран получатель! Сначала создайте клиента в разделе «Новый клиент».');
inp.value = '';
var uName = localStorage.getItem('wms_uname');
q('/rest/v1/messages', 'POST', { client_id: cid, sender_name: uName ? (uName + ' • ' + P.company_name) : P.company_name, is_admin: adm, text: txt }, function(e) {
if (e) alert('Ошибка отправки сообщения: ' + e); else loadChat();
});
};
snd.onclick = send; inp.onkeydown = function(e) { if (e.key === 'Enter') send(); };
}
new MutationObserver(setup).observe(document.body, { childList: true, subtree: true });
setInterval(setup, 500);
setInterval(kickIfBlocked, 4000);
setup();
})();n;n(function() {
  var T_MAP = {
    light: { name: '☀️ Светлая', bg: '#f1f5f9', card: '#ffffff', txt: '#0f172a', brd: '#e2e8f0' },
    lmesh: { name: '🧊 Светлый неон', bg: 'radial-gradient(circle at 12% 10%, rgba(56,189,248,0.22), transparent 42%), radial-gradient(circle at 88% 85%, rgba(16,185,129,0.18), transparent 45%), #f8fafc', card: 'rgba(255,255,255,0.86)', txt: '#0f172a', brd: '#cbd5e1', glass: true },
    grid: { name: '📐 Сетка склада', bg: 'linear-gradient(rgba(99,102,241,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.08) 1px, transparent 1px), #0f172a', bgSz: '28px 28px', card: 'rgba(30,41,59,0.88)', txt: '#f8fafc', brd: '#334155', glass: true },
    cosmos: { name: '🌌 Космос (Mesh)', bg: 'radial-gradient(circle at 15% 15%, rgba(99,102,241,0.32), transparent 45%), radial-gradient(circle at 85% 20%, rgba(14,165,233,0.26), transparent 45%), radial-gradient(circle at 50% 90%, rgba(16,185,129,0.18), transparent 50%), #060913', card: 'rgba(15,23,42,0.78)', txt: '#f8fafc', brd: 'rgba(148,163,184,0.22)', glass: true },
    dark: { name: '🌙 Тёмная', bg: '#0b1120', card: '#1e293b', txt: '#f8fafc', brd: '#334155' },
    graphite: { name: '🖤 Графит', bg: '#18181b', card: '#27272a', txt: '#fafafa', brd: '#3f3f46' },
    ocean: { name: '🌊 Океан', bg: '#082f49', card: '#0c4a6e', txt: '#f0f9ff', brd: '#0369a1' }
  };
  var DEF = { title: 'WMS ФУЛФИЛМЕНТ', compact: false, c1: true, c4: true, c5: true, c6: true };
  var cur = localStorage.getItem('wms_tab_theme') || 'cosmos';
  var wall = localStorage.getItem('wms_wall_img') || '';
  var S = JSON.parse(localStorage.getItem('wms_set_mod') || 'null') || JSON.parse(JSON.stringify(DEF));
  var st = document.createElement('style');

  function mk(t, css, txt) { var e = document.createElement(t); if (css) e.style.cssText = css; if (txt !== undefined) e.textContent = txt; return e; }
  function saveSet() { localStorage.setItem('wms_set_mod', JSON.stringify(S)); applyAll(); }

  function pickWallpaper() {
    var inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*';
    inp.onchange = function(e) {
      var f = e.target.files[0]; if (!f) return;
      if (f.size > 3.5 * 1024 * 1024) return alert('Выберите картинку до 3.5 МБ.');
      var r = new FileReader();
      r.onload = function(ev) {
        try { wall = ev.target.result; localStorage.setItem('wms_wall_img', wall); cur = 'custom'; localStorage.setItem('wms_tab_theme', cur); applyAll(); }
        catch (err) { alert('Файл слишком тяжёлый.'); }
      };
      r.readAsDataURL(f);
    };
    inp.click();
  }

  function syncWallLayer(isImg) {
    var box = document.getElementById('wms-wall-layer');
    if (!isImg) { if (box) box.remove(); return; }
    if (!box) {
      box = mk('div', 'position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden;background:#090d16'); box.id = 'wms-wall-layer';
      var blurBg = mk('div', 'position:absolute;inset:-24px;filter:blur(24px) brightness(0.45);transform:scale(1.1)'); blurBg.id = 'wms-wall-blur';
      var mainImg = mk('div', 'position:absolute;inset:0'); mainImg.id = 'wms-wall-main';
      box.append(blurBg, mainImg); document.body.insertBefore(box, document.body.firstChild);
    }
    document.getElementById('wms-wall-blur').style.background = 'url("' + wall + '") center/cover no-repeat';
    document.getElementById('wms-wall-main').style.background = 'url("' + wall + '") center/contain no-repeat';
  }

  function applyAll() {
    var isImg = cur === 'custom' && wall;
    var t = T_MAP[cur] || T_MAP.cosmos;
    var acc = (typeof CFG !== 'undefined' && CFG && CFG.acc) ? CFG.acc : '#4f46e5';
    if (st.parentNode) st.parentNode.appendChild(st); else document.head.appendChild(st);
    syncWallLayer(isImg);

    var bgRule = isImg ? 'background:transparent!important;min-height:100vh!important;color:#f8fafc!important' : 'background:' + t.bg + '!important;' + (t.bgSz ? 'background-size:' + t.bgSz + '!important;' : 'background-attachment:fixed!important;') + 'min-height:100vh!important;color:' + t.txt + '!important';
    var blur = (isImg || t.glass) ? 'backdrop-filter:blur(12px)!important;-webkit-backdrop-filter:blur(12px)!important;' : '';
    var cardRule = isImg ? 'background:rgba(15,23,42,0.82)!important;' + blur + 'color:#f8fafc!important;border-color:rgba(255,255,255,0.18)!important;box-shadow:0 10px 30px rgba(0,0,0,0.3)!important' : 'background:' + t.card + '!important;' + blur + 'color:' + t.txt + '!important;border-color:' + t.brd + '!important;box-shadow:0 8px 24px rgba(0,0,0,0.12)!important';
    var inpRule = (isImg || t.txt === '#f8fafc' || t.txt === '#fafafa' || t.txt === '#f0f9ff') ? 'background:rgba(15,23,42,0.75)!important;color:#f8fafc!important;border-color:rgba(148,163,184,0.3)!important' : 'background:rgba(255,255,255,0.9)!important;color:#0f172a!important;border-color:#cbd5e1!important';

    var btnCss =
      'html button{font-family:inherit!important;font-weight:600!important;letter-spacing:0.2px!important;border-radius:10px!important;transition:all 0.18s cubic-bezier(.4,0,.2,1)!important;box-shadow:0 2px 6px rgba(0,0,0,0.16),inset 0 1px 0 rgba(255,255,255,0.22)!important;border:1px solid rgba(255,255,255,0.12)!important}' +
      'html button:hover{transform:translateY(-1.5px)!important;filter:brightness(1.1)!important;box-shadow:0 6px 14px rgba(0,0,0,0.24),inset 0 1px 0 rgba(255,255,255,0.3)!important}' +
      'html button:active{transform:translateY(0.5px) scale(0.97)!important;filter:brightness(0.95)!important}' +
      'body>div:first-child>div button{background:linear-gradient(180deg,rgba(255,255,255,0.13),rgba(255,255,255,0.04))!important;color:#f8fafc!important;padding:8px 13px!important;font-size:12.5px!important;backdrop-filter:blur(6px)!important}' +
      'body>div:first-child>div button:hover{background:linear-gradient(180deg,' + acc + ',rgba(30,41,59,0.9))!important;border-color:rgba(255,255,255,0.3)!important}' +
      'body>div:first-child>div button[style*="e11d48"]{background:linear-gradient(135deg,#e11d48,#be123c)!important}' +
      '#wms-auth-tabs{background:rgba(15,23,42,0.5)!important;border:1px solid rgba(148,163,184,0.25)!important}#wms-auth-tabs button{box-shadow:none!important;border:none!important}' +
      '#ch-fab{position:fixed!important;right:20px!important;bottom:20px!important;left:auto!important;background:linear-gradient(135deg,' + acc + ',#2563eb)!important;border-radius:999px!important;padding:13px 22px!important;font-size:14px!important;box-shadow:0 10px 25px rgba(79,70,229,0.45),inset 0 1px 0 rgba(255,255,255,0.35)!important}' +
      '#wms-main-col>div>button{background:linear-gradient(135deg,' + acc + ',#0284c7)!important;padding:9px 16px!important;box-shadow:0 4px 12px rgba(79,70,229,0.3),inset 0 1px 0 rgba(255,255,255,0.3)!important}' +
      'table button{border-radius:8px!important;padding:5px 9px!important;font-size:12px!important}';

    st.textContent =
      'html{background:#060913!important;min-height:100%}html body{' + bgRule + '}' +
      'html body>div:nth-child(2)>div,html body>div:nth-child(3)>div,#wms-left-sidebar,#wms-main-col>div{' + cardRule + '}' +
      'html h2{color:inherit!important}html input,html select{border-radius:10px!important;transition:border-color 0.15s!important;' + inpRule + '}' +
      'html input:focus,html select:focus{outline:none!important;border-color:' + acc + '!important;box-shadow:0 0 0 3px rgba(79,70,229,0.2)!important}' +
      'html td,html th{padding:' + (S.compact ? '6px 10px' : '11px 14px') + '!important;border-color:' + ((isImg || t.glass) ? 'rgba(148,163,184,0.18)' : t.brd) + '!important}' +
      btnCss + (S.c1 ? '' : 'table tr>*:nth-child(1){display:none}') + (S.c4 ? '' : 'table tr>*:nth-child(4){display:none}') + (S.c5 ? '' : 'table tr>*:nth-child(5){display:none}') + (S.c6 ? '' : 'table tr>*:nth-child(6){display:none}');

    var btn = document.getElementById('tab-theme-btn');
    if (btn) btn.textContent = isImg ? '🎨 Темы (Фото)' : '🎨 Темы (' + t.name.split(' ').slice(1).join(' ') + ')';
    var hs = document.querySelector('body>div:first-child strong');
    if (hs && hs.textContent.indexOf('—') !== -1) hs.textContent = '📦 ' + S.title + ' —' + hs.textContent.split('—').pop();
  }

  function openModal() {
    if (document.getElementById('mod-set-bg')) return;
    var bg = mk('div', 'position:fixed;inset:0;background:rgba(0,0,0,.65);display:flex;align-items:center;justify-content:center;padding:16px;z-index:99999'); bg.id = 'mod-set-bg';
    var box = mk('div', 'background:#1e293b;color:#f8fafc;padding:22px;border-radius:16px;width:100%;max-width:360px;border:1px solid #475569');
    box.appendChild(mk('h3', 'margin:0 0 12px', '⚙️ Настройки интерфейса'));
    var inp = mk('input', 'width:100%;box-sizing:border-box;padding:8px 10px;border-radius:8px;border:1px solid #475569;margin-bottom:12px');
    inp.value = S.title; inp.oninput = function() { S.title = inp.value; saveSet(); }; box.appendChild(inp);
    var gr = mk('div', 'display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:16px;font-size:13px');
    [['compact', 'Компактные строки'], ['c1', 'Колонка «Клиент»'], ['c4', 'Колонка «Цвет»'], ['c5', 'Колонка «Размер»'], ['c6', 'Колонка «Ячейка»']].forEach(function(it) {
      var lb = mk('label', 'display:flex;align-items:center;gap:6px;cursor:pointer');
      var cb = document.createElement('input'); cb.type = 'checkbox'; cb.checked = !!S[it[0]]; cb.onchange = function() { S[it[0]] = cb.checked; saveSet(); };
      lb.append(cb, it[1]); gr.appendChild(lb);
    });
    box.appendChild(gr);
    var ok = mk('button', 'width:100%;padding:9px;background:#4f46e5;color:#fff;border:none;border-radius:8px;font-weight:600;cursor:pointer', 'Готово');
    ok.onclick = function() { bg.remove(); }; box.appendChild(ok); bg.appendChild(box); document.body.appendChild(bg);
  }

  function init() {
    if (typeof P === 'undefined' || !P) return;
var hd = document.querySelector('body>div:first-child>div');
if (!hd) return;
if (!document.getElementById('mod-set-btn')) {
var sb = mk('button', 'background:#4f46e5;color:#fff;border:none;padding:7px 12px;border-radius:8px;cursor:pointer;font-size:13px;font-weight:600', '⚙️ Настроить');
sb.id = 'mod-set-btn'; sb.onclick = openModal; hd.insertBefore(sb, hd.firstChild);
}
if (!document.getElementById('tab-theme-wrap')) {
var wrap = mk('div', 'position:relative;display:inline-block'); wrap.id = 'tab-theme-wrap';
var btn = mk('button', 'background:#334155;color:#fff;border:none;padding:7px 12px;border-radius:8px;cursor:pointer;font-size:13px;font-weight:600', '🎨 Темы'); btn.id = 'tab-theme-btn';
var menu = mk('div', 'display:none;position:absolute;right:0;top:38px;background:#1e293b;border:1px solid #475569;border-radius:12px;padding:6px;min-width:185px;z-index:99999;box-shadow:0 10px 25px rgba(0,0,0,.4)');
Object.keys(T_MAP).forEach(function(key) {
var item = mk('button', 'display:block;width:100%;text-align:left;background:transparent;color:#fff;border:none;padding:8px 10px;border-radius:8px;cursor:pointer;font-size:13px', T_MAP[key].name);
item.onmouseover = function() { item.style.background = '#334155'; }; item.onmouseout = function() { item.style.background = 'transparent'; };
item.onclick = function() { cur = key; localStorage.setItem('wms_tab_theme', cur); menu.style.display = 'none'; applyAll(); };
menu.appendChild(item);
});
var imgBtn = mk('button', 'display:block;width:100%;text-align:left;background:transparent;color:#38bdf8;border:none;border-top:1px solid #334155;margin-top:4px;padding:8px 10px;border-radius:8px;cursor:pointer;font-size:13px;font-weight:600', '🖼️ Своё фото');
imgBtn.onmouseover = function() { imgBtn.style.background = '#334155'; }; imgBtn.onmouseout = function() { imgBtn.style.background = 'transparent'; };
imgBtn.onclick = function() { menu.style.display = 'none'; pickWallpaper(); };
menu.appendChild(imgBtn);
btn.onclick = function(e) { e.stopPropagation(); menu.style.display = menu.style.display === 'none' ? 'block' : 'none'; };
document.addEventListener('click', function() { menu.style.display = 'none'; });
wrap.append(btn, menu); hd.insertBefore(wrap, hd.firstChild);
}
applyAll();
}
new MutationObserver(init).observe(document.body, { childList: true });
setInterval(init, 500);
init();
})();n;n(function() {
  var LBL_MAP = JSON.parse(localStorage.getItem('wms_prod_lbls') || '{}');
  function saveMap() { localStorage.setItem('wms_prod_lbls', JSON.stringify(LBL_MAP)); }
  function mk(t, s, txt) { var e = document.createElement(t); if (s) e.style.cssText = s; if (txt !== undefined) e.textContent = txt; return e; }

  function syncCloud() {
    if (typeof q !== 'function') return;
    q('/rest/v1/history?product_info=eq.__LBL_LINK__&order=created_at.asc&limit=200', 'GET', null, function(e, d) {
      if (e || !d) return;
      var ch = false;
      d.forEach(function(it) {
        var pts = (it.action || '').split('||');
        if (pts.length === 2) {
          if (pts[1] === 'DEL' && LBL_MAP[pts[0]]) { delete LBL_MAP[pts[0]]; ch = true; }
          else if (pts[1] !== 'DEL' && LBL_MAP[pts[0]] !== pts[1]) { LBL_MAP[pts[0]] = pts[1]; ch = true; }
        }
      });
      if (ch) { saveMap(); document.querySelectorAll('tr[data-lbl-btn]').forEach(function(r) { delete r.dataset.lblBtn; }); }
    });
  }

  function setBind(key, fn) {
    if (fn) LBL_MAP[key] = fn; else delete LBL_MAP[key];
    saveMap();
    if (typeof q === 'function' && typeof I !== 'undefined') q('/rest/v1/history', 'POST', { client_id: I, product_info: '__LBL_LINK__', action: key + '||' + (fn || 'DEL') }, function() {});
  }

  function printTherm(art, name, col, sz, cli) {
    var w = window.open('', '_blank', 'width=340,height=260'), bars = '';
    for (var i = 0; i < 38; i++) bars += '<span style="display:inline-block;height:34px;width:' + ((i % 3 === 0) ? 3 : 1) + 'px;background:#000;margin-right:2px"></span>';
    w.document.body.innerHTML = '<div style="font-family:sans-serif;width:54mm;text-align:center;padding:4px"><div style="font-size:10px;text-transform:uppercase">' + cli + '</div><div style="font-size:13px;font-weight:800;margin:2px 0">' + name + '</div><div style="font-size:11px;margin-bottom:5px">' + col + ' | Размер: <b>' + sz + '</b></div><div>' + bars + '</div><div style="font-family:monospace;font-size:13px;font-weight:700;margin-top:2px">' + art + '</div></div>';
    w.print();
  }

  function uploadFile(prefix, onDone) {
    var bg = mk('div', 'position:fixed;inset:0;background:rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center;padding:16px;z-index:100000');
    var box = mk('div', 'background:#1e293b;color:#fff;padding:22px;border-radius:16px;width:100%;max-width:380px;border:1px solid #475569');
    box.appendChild(mk('h3', 'margin:0 0 10px', '📎 Загрузить этикетки'));
    var note = mk('input', 'width:100%;box-sizing:border-box;padding:10px;border-radius:8px;border:1px solid #475569;background:#0f172a;color:#fff;margin-bottom:12px');
    note.placeholder = 'Подпись (например: Футболки WB)';
    var pick = mk('button', 'width:100%;padding:11px;background:#0284c7;color:#fff;border:none;border-radius:8px;font-weight:600;cursor:pointer;margin-bottom:8px', '📂 Выбрать файл (PDF / фото)');
    pick.onclick = function() {
      var inp = document.createElement('input'); inp.type = 'file'; inp.accept = '.pdf,image/*';
      inp.onchange = function(e) {
        var f = e.target.files[0]; if (!f) return;
        if (f.size > 50 * 1024 * 1024) { bg.remove(); return alert('Файл больше 50 МБ — отправьте в Telegram.'); }
        pick.textContent = '⏳ Загружаем...'; pick.disabled = true;
        var ext = (f.name.split('.').pop() || 'pdf').replace(/[^a-zA-Z0-9]/g, '') || 'pdf';
        var sName = 'lbl_' + Date.now() + '.' + ext;
        var title = '[' + prefix + '] ' + (note.value.trim() ? note.value.trim() + ' — ' : '') + f.name;
        var x = new XMLHttpRequest(); x.open('POST', U + '/storage/v1/object/labels/' + sName, true);
        x.setRequestHeader('apikey', K); x.setRequestHeader('Authorization', 'Bearer ' + (T || K)); x.setRequestHeader('Content-Type', f.type || 'application/octet-stream');
        x.onload = function() {
          bg.remove();
          if (x.status >= 200 && x.status < 300) q('/rest/v1/history', 'POST', { client_id: I, product_info: '__LBL__', action: sName + '|' + title }, function() { if (onDone) onDone(sName); else alert('✅ Файл отправлен!'); });
          else alert('Ошибка загрузки (' + x.status + '): ' + x.responseText);
        };
        x.send(f);
      };
      inp.click();
    };
    var cl = mk('button', 'width:100%;padding:8px;background:transparent;color:#94a3b8;border:none;cursor:pointer', 'Отмена'); cl.onclick = function() { bg.remove(); };
    box.append(note, pick, cl); bg.appendChild(box); document.body.appendChild(bg);
  }

  function openLib(bKey, bLbl, onBound) {
    q('/rest/v1/history?product_info=eq.__LBL__&order=created_at.desc&limit=60', 'GET', null, function(e, mList) {
      var bg = mk('div', 'position:fixed;inset:0;background:rgba(0,0,0,.65);display:flex;align-items:center;justify-content:center;padding:16px;z-index:99999');
      var box = mk('div', 'background:#1e293b;color:#fff;padding:22px;border-radius:16px;width:100%;max-width:520px;max-height:85vh;display:flex;flex-direction:column;border:1px solid #475569');
      var top = mk('div', 'display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:12px');
      top.appendChild(mk('h3', 'margin:0;font-size:15px', bKey ? ('📎 Прикрепить: ' + bLbl) : '📚 Библиотека этикеток'));
      var addB = mk('button', 'background:#059669;color:#fff;border:none;padding:6px 10px;border-radius:8px;cursor:pointer;font-size:12px;font-weight:600', '➕ Загрузить');
      addB.onclick = function() { bg.remove(); uploadFile('Склад', function(nf) { if (bKey) { setBind(bKey, nf); if (onBound) onBound(); } else openLib(); }); };
      top.appendChild(addB); box.appendChild(top);
      var list = mk('div', 'overflow-y:auto;flex:1');
      var items = mList || [];
      if (!items.length) list.appendChild(mk('div', 'opacity:.6;padding:20px 0;text-align:center;font-size:13px', 'Этикеток пока нет. Нажмите «➕ Загрузить».'));
      items.forEach(function(m) {
        var pts = (m.action || '').split('|'), fn = pts.shift(), title = pts.join('|') || fn;
        if (!fn) return;
        var isCur = bKey && LBL_MAP[bKey] === fn;
        var row = mk('div', 'display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px;border-bottom:1px solid #334155;font-size:13px;' + (isCur ? 'background:rgba(5,150,105,0.2)' : ''));
        var acts = mk('div', 'display:flex;gap:6px;align-items:center;white-space:nowrap');
        if (bKey) {
          var sB = mk('button', 'background:' + (isCur ? '#059669' : '#0284c7') + ';color:#fff;border:none;padding:4px 8px;border-radius:6px;cursor:pointer;font-size:11.5px', isCur ? '✅ Прикреплено' : 'Прикрепить');
          sB.onclick = function() { setBind(bKey, fn); if (onBound) onBound(); bg.remove(); };
          acts.appendChild(sB);
        }
        var lnk = mk('a', 'background:#334155;color:#38bdf8;padding:4px 8px;border-radius:6px;text-decoration:none;font-size:12px', '🖨️'); lnk.href = U + '/storage/v1/object/public/labels/' + fn; lnk.target = '_blank';
        var dB = mk('button', 'background:#be123c;color:#fff;border:none;padding:4px 8px;border-radius:6px;cursor:pointer;font-size:12px', '🗑️');
        dB.onclick = function() {
          if (!confirm('Удалить файл?')) return;
          var x = new XMLHttpRequest(); x.open('DELETE', U + '/storage/v1/object/labels/' + fn, true); x.setRequestHeader('apikey', K); x.setRequestHeader('Authorization', 'Bearer ' + (T || K)); x.send();
          q('/rest/v1/history?id=eq.' + m.id, 'DELETE', null, function() {});
          if (bKey && isCur) setBind(bKey, '');
          row.remove();
        };
        acts.append(lnk, dB); row.append(mk('span', 'overflow:hidden;text-overflow:ellipsis;flex:1', title), acts); list.appendChild(row);
      });
      var cl = mk('button', 'width:100%;margin-top:12px;padding:9px;background:#4f46e5;color:#fff;border:none;border-radius:8px;cursor:pointer;font-weight:600', 'Закрыть'); cl.onclick = function() { bg.remove(); };
      box.append(list, cl); bg.appendChild(box); document.body.appendChild(bg);
    });
  }

  function bindRow(r) {
    var td = r.cells; if (td.length < 7 || r.dataset.lblBtn) return;
    r.dataset.lblBtn = '1';
    var cli = td[0].textContent.trim(), art = td[1].textContent.trim(), name = td[2].textContent.trim(), col = td[3].textContent.trim(), sz = td[4].textContent.trim();
    var key = cli + '|' + art + '|' + sz, cell = td[td.length - 1];
    var pb = cell.querySelector('.wms-lbl-pb') || mk('button', 'background:#475569;color:#fff;border:none;padding:4px 8px;border-radius:6px;margin-left:4px;cursor:pointer', '🏷️'); pb.className = 'wms-lbl-pb';
    var att = cell.querySelector('.wms-lbl-att') || mk('button', 'background:#334155;color:#fff;border:none;padding:4px 7px;border-radius:6px;margin-left:4px;cursor:pointer;font-size:11.5px', '📎'); att.className = 'wms-lbl-att';
    function ref() { var fn = LBL_MAP[key]; pb.style.background = fn ? '#059669' : '#475569'; att.textContent = fn ? '📎✓' : '📎'; att.style.background = fn ? '#0284c7' : '#334155'; }
    ref();
    pb.onclick = function() { if (LBL_MAP[key]) window.open(U + '/storage/v1/object/public/labels/' + LBL_MAP[key], '_blank'); else printTherm(art, name, col, sz, cli); };
    if (!pb.parentNode) { if (P.role === 'admin') { att.onclick = function() { openLib(key, name + ' [' + art + ']', ref); }; cell.append(pb, att); } else cell.appendChild(pb); }
  }

  setInterval(function() {
    if (typeof P === 'undefined' || !P) return;
    var adm = P.role === 'admin', hd = document.querySelector('body>div:first-child>div');
    if (hd && !document.getElementById('lbl-hd-btn')) {
      var b = mk('button', 'background:#0284c7;color:#fff;border:none;padding:7px 12px;border-radius:8px;cursor:pointer;font-size:13px;font-weight:600', adm ? '📚 Этикетки' : '📎 Отправить этикетки');
b.id = 'lbl-hd-btn'; b.onclick = adm ? function() { openLib(); } : function() { uploadFile(P.company_name); }; hd.insertBefore(b, hd.firstChild);
}
var tbl = document.querySelector('table'); if (!tbl) return;
for (var i = 1; i < tbl.rows.length; i++) bindRow(tbl.rows[i]);
}, 600);
setInterval(syncCloud, 4000); syncCloud();
})();n;n(function() {
  var st = document.createElement('style');
  st.textContent =
    '@keyframes wmsMoneyBg{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}' +
    '@keyframes wmsFall{0%{transform:translateY(-10vh) rotate(0deg);opacity:0}12%{opacity:0.9}88%{opacity:0.9}100%{transform:translateY(112vh) rotate(360deg);opacity:0}}' +
    '.wms-auth-bg{background:linear-gradient(-45deg,#04130d,#064e3b,#022c22,#14532d)!important;background-size:300% 300%!important;animation:wmsMoneyBg 14s ease infinite!important;position:relative!important;overflow:hidden!important}' +
    '.wms-money-item{position:fixed;top:-50px;pointer-events:none;z-index:1;user-select:none;animation:wmsFall linear infinite}';
  document.head.appendChild(st);

  var icons = new Array('💵', '💸', '💰', '🪙', '💵');

  function updateBg() {
    var btn = Array.from(document.querySelectorAll('button')).find(function(b) {
      return b.textContent === 'Войти' || b.textContent === 'Зарегистрироваться';
    });
    if (btn) {
      document.body.classList.add('wms-auth-bg');
      var card = btn.parentElement;
      if (card) { card.style.position = 'relative'; card.style.zIndex = '3'; }
      if (!document.getElementById('wms-money-box')) {
        var box = document.createElement('div');
        box.id = 'wms-money-box';
        for (var i = 0; i < 24; i++) {
          var item = document.createElement('div');
          item.className = 'wms-money-item';
          item.textContent = icons[i % icons.length];
          var left = Math.floor(Math.random() * 96);
          var dur = (4.5 + Math.random() * 4.5).toFixed(1);
          var delay = (-Math.random() * 6).toFixed(1);
          var size = 20 + Math.floor(Math.random() * 16);
          item.style.cssText = 'left:' + left + '%;font-size:' + size + 'px;animation-duration:' + dur + 's;animation-delay:' + delay + 's';
          box.appendChild(item);
        }
        document.body.appendChild(box);
      }
    } else {
      document.body.classList.remove('wms-auth-bg');
      var oldBox = document.getElementById('wms-money-box');
      if (oldBox) oldBox.remove();
    }
  }

  new MutationObserver(updateBg).observe(document.body, { childList: true });
  updateBg();
})();n;n(function() {
  function mk(t, css, txt) { var e = document.createElement(t); if (css) e.style.cssText = css; if (txt !== undefined) e.textContent = txt; return e; }
  function logHist(cid, info, act) { q('/rest/v1/history', 'POST', { client_id: cid, product_info: info, action: act }, function() {}); }

  function openEdit(p) {
    var bg = mk('div', 'position:fixed;inset:0;background:rgba(0,0,0,.65);display:flex;align-items:center;justify-content:center;padding:16px;z-index:99999');
    var box = mk('div', 'background:#1e293b;color:#fff;padding:22px;border-radius:16px;width:100%;max-width:360px;border:1px solid #475569');
    box.appendChild(mk('h3', 'margin:0 0 12px', '✏️ Редактировать товар'));
    var flds = [];
    [['Артикул', p.article], ['Название', p.name], ['Цвет', p.color || ''], ['Размер', p.size || ''], ['Ячейка', p.location || ''], ['Остаток (шт.)', p.quantity]].forEach(function(it) {
      box.appendChild(mk('div', 'font-size:11px;opacity:.7;margin-bottom:2px', it[0]));
      var inp = mk('input', 'width:100%;box-sizing:border-box;padding:8px;margin-bottom:9px;border-radius:8px;border:1px solid #475569;background:#0f172a;color:#fff');
      inp.value = it[1]; flds.push(inp); box.appendChild(inp);
    });
    var sv = mk('button', 'width:100%;padding:10px;background:#059669;color:#fff;border:none;border-radius:8px;font-weight:600;cursor:pointer;margin-top:4px', 'Сохранить');
    sv.onclick = function() {
      var nq = parseInt(flds[5].value) || 0;
      var body = { article: flds[0].value, name: flds[1].value, color: flds[2].value, size: flds[3].value, location: flds[4].value, quantity: nq };
      q('/rest/v1/products?id=eq.' + p.id, 'PATCH', body, function(e) {
        if (e) return alert('Ошибка сохранения: ' + e);
        if (nq !== p.quantity) logHist(p.client_id, body.article + ' ' + body.name + ' (' + body.size + ')', 'Корректировка: ' + p.quantity + ' -> ' + nq + ' шт.');
        bg.remove(); boot();
      });
    };
    var cl = mk('button', 'width:100%;padding:8px;background:transparent;color:#94a3b8;border:none;cursor:pointer;margin-top:4px', 'Отмена');
    cl.onclick = function() { bg.remove(); };
    box.append(sv, cl); bg.appendChild(box); document.body.appendChild(bg);
  }

  function openHistory() {
    var adm = P.role === 'admin';
    var path = adm ? '/rest/v1/history?order=created_at.desc&limit=100' : '/rest/v1/history?client_id=eq.' + I + '&order=created_at.desc&limit=100';
    q(path, 'GET', null, function(e, d) {
      var bg = mk('div', 'position:fixed;inset:0;background:rgba(0,0,0,.65);display:flex;align-items:center;justify-content:center;padding:16px;z-index:99999');
      var box = mk('div', 'background:#1e293b;color:#fff;padding:22px;border-radius:16px;width:100%;max-width:480px;max-height:80vh;display:flex;flex-direction:column;border:1px solid #475569');
      var topH = mk('div', 'display:flex;justify-content:space-between;align-items:center;margin-bottom:12px');
      topH.appendChild(mk('h3', 'margin:0', '📜 История движений'));
      var items = (d || []).filter(function(h) { return (h.product_info || '').indexOf('__') !== 0; });

      if (adm && items.length) {
        var clrAll = mk('button', 'background:#be123c;color:#fff;border:none;padding:5px 9px;border-radius:7px;cursor:pointer;font-size:11.5px;font-weight:600', '🗑️ Очистить всё');
        clrAll.onclick = function() {
          if (!confirm('Удалить всю историю движений безвозвратно?')) return;
          q('/rest/v1/history?product_info=not.like.__*', 'DELETE', null, function() { bg.remove(); openHistory(); });
        };
        topH.appendChild(clrAll);
      }
      box.appendChild(topH);

      var list = mk('div', 'overflow-y:auto;flex:1;font-size:13px');
      if (!items.length) list.appendChild(mk('div', 'opacity:.6', 'Записей пока нет'));
      items.forEach(function(h) {
        var row = mk('div', 'padding:8px 0;border-bottom:1px solid #334155;display:flex;justify-content:space-between;align-items:center;gap:8px');
        var info = mk('div', 'flex:1');
        var dt = new Date(h.created_at).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
        info.append(mk('div', 'font-weight:600', h.product_info + ' — ' + h.action), mk('div', 'font-size:11px;opacity:.6', dt));
        row.appendChild(info);
        if (adm) {
          var delH = mk('button', 'background:#be123c;color:#fff;border:none;padding:4px 8px;border-radius:6px;cursor:pointer;font-size:12px', '🗑️');
          delH.onclick = function() { q('/rest/v1/history?id=eq.' + h.id, 'DELETE', null, function() { row.remove(); }); };
          row.appendChild(delH);
        }
        list.appendChild(row);
      });
      var cl = mk('button', 'width:100%;margin-top:12px;padding:9px;background:#4f46e5;color:#fff;border:none;border-radius:8px;cursor:pointer;font-weight:600', 'Закрыть');
      cl.onclick = function() { bg.remove(); };
      box.append(list, cl); bg.appendChild(box); document.body.appendChild(bg);
    });
  }

  function openOrders() {
    var adm = P.role === 'admin';
    var bg = mk('div', 'position:fixed;inset:0;background:rgba(0,0,0,.65);display:flex;align-items:center;justify-content:center;padding:16px;z-index:99999');
    var box = mk('div', 'background:#1e293b;color:#fff;padding:22px;border-radius:16px;width:100%;max-width:480px;max-height:85vh;display:flex;flex-direction:column;border:1px solid #475569');
    box.appendChild(mk('h3', 'margin:0 0 12px', adm ? '🚚 Заявки на отгрузку' : '🚚 Заказать отгрузку'));

    if (!adm) {
      var mp = mk('select', 'width:100%;padding:8px;border-radius:8px;margin-bottom:8px;background:#0f172a;color:#fff;border:1px solid #475569');
      ['Wildberries (FBW)', 'Ozon (FBO)', 'Яндекс Маркет', 'Самовывоз / СДЭК'].forEach(function(m) { mp.add(new Option(m, m)); });
      var ta = mk('textarea', 'width:100%;box-sizing:border-box;padding:8px;border-radius:8px;margin-bottom:8px;background:#0f172a;color:#fff;border:1px solid #475569;font-family:inherit');
      ta.rows = 3; ta.placeholder = 'Укажите артикулы, размеры, количество и дату отгрузки...';
      var sb = mk('button', 'width:100%;padding:9px;background:#059669;color:#fff;border:none;border-radius:8px;font-weight:600;cursor:pointer;margin-bottom:14px', 'Отправить заявку на склад');
      sb.onclick = function() {
        if (!ta.value.trim()) return alert('Напишите список товаров для отгрузки');
        q('/rest/v1/orders', 'POST', { client_id: I, brand_name: P.company_name, mp: mp.value, items: ta.value.trim() }, function(e) {
          if (e) return alert(e);
          bg.remove(); openOrders();
        });
      };
      box.append(mp, ta, sb);
    }

    var list = mk('div', 'overflow-y:auto;flex:1;font-size:13px');
    var path = adm ? '/rest/v1/orders?order=created_at.desc&limit=30' : '/rest/v1/orders?client_id=eq.' + I + '&order=created_at.desc&limit=20';
    q(path, 'GET', null, function(e, d) {
      if (!d || !d.length) list.appendChild(mk('div', 'opacity:.6', 'Заявок пока нет'));
      (d || []).forEach(function(o) {
        var card = mk('div', 'padding:10px;border:1px solid #334155;border-radius:10px;margin-bottom:8px;background:#0f172a');
        var stCol = o.status === 'Выполнена' ? '#10b981' : '#f59e0b';
        var top = mk('div', 'display:flex;justify-content:space-between;font-weight:700;margin-bottom:4px');
        top.append(mk('span', '', o.brand_name + ' • ' + o.mp), mk('span', 'color:' + stCol, o.status));
        card.append(top, mk('div', 'white-space:pre-wrap;opacity:.9;margin-bottom:8px', o.items));

        var actBar = mk('div', 'display:flex;justify-content:space-between;align-items:center;gap:6px');
        if (adm && o.status !== 'Выполнена') {
          var okB = mk('button', 'background:#059669;color:#fff;border:none;padding:4px 10px;border-radius:6px;cursor:pointer;font-size:12px', '✅ Отметить выполненной');
          okB.onclick = function() { q('/rest/v1/orders?id=eq.' + o.id, 'PATCH', { status: 'Выполнена' }, function() { bg.remove(); openOrders(); }); };
          actBar.appendChild(okB);
        } else {
          actBar.appendChild(mk('span', '', ''));
        }
        var delO = mk('button', 'background:#be123c;color:#fff;border:none;padding:4px 8px;border-radius:6px;cursor:pointer;font-size:12px', '🗑️ Удалить');
        delO.onclick = function() {
          if (!confirm('Удалить эту заявку?')) return;
          q('/rest/v1/orders?id=eq.' + o.id, 'DELETE', null, function() { card.remove(); });
        };
        actBar.appendChild(delO);
        card.appendChild(actBar);
        list.appendChild(card);
      });
    });

    var cl = mk('button', 'width:100%;margin-top:10px;padding:9px;background:#4f46e5;color:#fff;border:none;border-radius:8px;cursor:pointer;font-weight:600', 'Закрыть');
    cl.onclick = function() { bg.remove(); };
    box.append(list, cl); bg.appendChild(box); document.body.appendChild(bg);
  }

  function bindRow(r, p) {
    if (!p || r.dataset.opsReady || r.cells.length < 7) return;
    r.dataset.opsReady = '1';
    var cell = r.cells[r.cells.length - 1];
    cell.querySelectorAll('button').forEach(function(b) {
      if (b.textContent === '+' || b.textContent === '-') {
        b.addEventListener('click', function() {
          setTimeout(function() { logHist(p.client_id, p.article + ' ' + p.name + ' (' + (p.size || '-') + ')', b.textContent === '+' ? 'Приход на склад' : 'Отгрузка со склада'); }, 400);
        });
      }
    });
    var eb = mk('button', 'background:#0284c7;color:#fff;border:none;padding:4px 8px;border-radius:6px;margin-left:4px;cursor:pointer', '✏️');
    eb.onclick = function() { openEdit(p); };
    var db = mk('button', 'background:#be123c;color:#fff;border:none;padding:4px 8px;border-radius:6px;margin-left:4px;cursor:pointer', '🗑️');
    db.onclick = function() {
      if (!confirm('Удалить ' + p.name + ' (' + p.article + ')?')) return;
q('/rest/v1/products?id=eq.' + p.id, 'DELETE', null, function(e) {
if (e) return alert('Ошибка удаления: ' + e);
logHist(p.client_id, p.article + ' ' + p.name, 'Удаление позиции');
boot();
});
};
cell.append(eb, db);
}
setInterval(function() {
if (typeof P === 'undefined' || !P) return;
var adm = P.role === 'admin';
var hd = document.querySelector('body>div:first-child>div');
if (hd && !document.getElementById('ops-hist-btn')) {
var hb = mk('button', 'background:#475569;color:#fff;border:none;padding:7px 11px;border-radius:8px;cursor:pointer;font-size:13px;font-weight:600', '📜 История');
hb.id = 'ops-hist-btn'; hb.onclick = openHistory;
var ob = mk('button', 'background:#d97706;color:#fff;border:none;padding:7px 11px;border-radius:8px;cursor:pointer;font-size:13px;font-weight:600', adm ? '🚚 Заявки' : '🚚 Заказать отгрузку');
ob.onclick = openOrders;
hd.insertBefore(hb, hd.firstChild);
hd.insertBefore(ob, hb);
}
var tbl = document.querySelector('table');
if (!tbl || !adm) return;
var filtered = L.filter(function(p) { return !Q || (p.article + p.name + (p.size || '')).toLowerCase().indexOf(Q.toLowerCase()) !== -1; });
for (var i = 1; i < tbl.rows.length; i++) bindRow(tbl.rows[i], filtered[i - 1]);
}, 600);
})();n;n(function() {
  function mk(t, css, txt) {
    var e = document.createElement(t);
    if (css) e.style.cssText = css;
    if (txt !== undefined) e.textContent = txt;
    return e;
  }

  function sendMediaToChat(dataUrl, fileName, isImg) {
    if (typeof P === 'undefined' || !P) return;
    var adm = P.role === 'admin';
    var win = document.getElementById('ch-list') ? document.getElementById('ch-list').parentElement : null;
    var sel = win ? win.querySelector('select') : null;
    var cid = adm ? (sel ? sel.value : '') : I;

    if (!cid) {
      alert('Сначала выберите клиента в выпадающем списке сверху чата!');
      return;
    }

    var uName = localStorage.getItem('wms_uname');
    var sender = uName ? (uName + ' • ' + P.company_name) : P.company_name;
    var payload = (isImg ? '[IMG]' : '[FILE:' + fileName + ']') + dataUrl;

    q('/rest/v1/messages', 'POST', {
      client_id: cid,
      sender_name: sender,
      is_admin: adm,
      text: payload
    }, function(err) {
      if (err) {
        alert('Ошибка отправки файла: ' + err);
      } else {
        var list = document.getElementById('ch-list');
        if (list) list.scrollTop = list.scrollHeight;
      }
    });
  }

  function compressAndSend(file) {
    if (!file) return;
    var isImg = file.type && file.type.indexOf('image/') === 0;

    if (!isImg) {
      if (file.size > 1500000) {
        alert('Файл слишком большой (максимум 1.5 МБ).');
        return;
      }
      var r = new FileReader();
      r.onload = function(ev) { sendMediaToChat(ev.target.result, file.name, false); };
      r.readAsDataURL(file);
      return;
    }

    var reader = new FileReader();
    reader.onload = function(ev) {
      var img = new Image();
      img.onload = function() {
        var maxW = 900;
        var w = img.width, h = img.height;
        if (w > maxW) { h = Math.round(h * maxW / w); w = maxW; }
        var c = document.createElement('canvas');
        c.width = w; c.height = h;
        c.getContext('2d').drawImage(img, 0, 0, w, h);
        var compressed = c.toDataURL('image/jpeg', 0.72);
        sendMediaToChat(compressed, file.name, true);
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  function renderMediaMessages() {
    var list = document.getElementById('ch-list');
    if (!list) return;
    var bubbles = list.querySelectorAll('div > div:first-child');
    bubbles.forEach(function(b) {
      if (b.dataset.mediaDone) return;
      var txt = b.textContent || '';
      if (txt.indexOf('[IMG]data:image/') === 0) {
        b.dataset.mediaDone = '1';
        var src = txt.slice(5);
        b.textContent = '';
        b.style.padding = '4px';
        var im = mk('img', 'max-width:220px;max-height:240px;border-radius:8px;display:block;cursor:zoom-in');
        im.src = src;
        im.onclick = function() {
          var ov = mk('div', 'position:fixed;inset:0;background:rgba(0,0,0,.85);z-index:999999;display:flex;align-items:center;justify-content:center;padding:20px;cursor:zoom-out');
          var big = mk('img', 'max-width:95vw;max-height:92vh;border-radius:10px');
          big.src = src;
          ov.appendChild(big);
          ov.onclick = function() { ov.remove(); };
          document.body.appendChild(ov);
        };
        b.appendChild(im);
      } else if (txt.indexOf('[FILE:') === 0) {
        b.dataset.mediaDone = '1';
        var endIdx = txt.indexOf(']');
        var fName = txt.slice(6, endIdx);
        var href = txt.slice(endIdx + 1);
        b.textContent = '';
        var a = mk('a', 'color:inherit;font-weight:600;text-decoration:underline;display:flex;align-items:center;gap:6px', '📄 ' + fName);
        a.href = href;
        a.download = fName;
        b.appendChild(a);
      }
    });
  }

  function initChatMedia() {
    var list = document.getElementById('ch-list');
    if (!list) return;
    renderMediaMessages();

    var ft = list.parentElement ? list.parentElement.lastElementChild : null;
    if (!ft || document.getElementById('ch-clip-btn')) return;

    // Удаляем старую нерабочую кнопку скрепки, если она осталась
    Array.from(ft.querySelectorAll('button')).forEach(function(btn) {
      if (btn.textContent.indexOf('📎') !== -1) btn.remove();
    });

    var fileInp = mk('input', 'display:none');
    fileInp.type = 'file';
    fileInp.accept = 'image/*,.pdf,.xlsx,.xls,.doc,.docx';
    fileInp.onchange = function() {
      if (fileInp.files && fileInp.files[0]) {
        compressAndSend(fileInp.files[0]);
        fileInp.value = '';
      }
    };

    var clipBtn = mk('button', 'padding:8px 9px;background:#334155;color:#fff;border:none;border-radius:8px;cursor:pointer;font-size:13px', '📎');
    clipBtn.id = 'ch-clip-btn';
    clipBtn.type = 'button';
    clipBtn.title = 'Прикрепить фото или документ';
    clipBtn.onclick = function(e) {
      e.preventDefault();
      e.stopPropagation();
      fileInp.click();
    };

    ft.insertBefore(fileInp, ft.firstChild);
    ft.insertBefore(clipBtn, ft.firstChild);
  }

  setInterval(initChatMedia, 400);
})();n;n(function() {
  var aiHistoryHtml = '', chatDialog = [];
  function mk(t, css, txt) { var e = document.createElement(t); if (css) e.style.cssText = css; if (txt !== undefined) e.textContent = txt; return e; }

  function qAsync(path, method, body) {
    return new Promise(function(resolve) {
      q(path, method, body, function(err, data) { resolve({ err: err, data: data }); });
    });
  }

  async function detectTable(candidates, isAdm, cacheKey) {
    var saved = localStorage.getItem(cacheKey);
    if (saved) {
      var u0 = isAdm ? ('/rest/v1/' + saved + '?select=*') : ('/rest/v1/' + saved + '?client_id=eq.' + I + '&select=*');
      var r0 = await qAsync(u0, 'GET', null);
      if (!r0.err && Array.isArray(r0.data)) return { table: saved, rows: r0.data };
      localStorage.removeItem(cacheKey);
    }
    for (var i = 0; i < candidates.length; i++) {
      var tbl = candidates[i];
      var url = isAdm ? ('/rest/v1/' + tbl + '?select=*') : ('/rest/v1/' + tbl + '?client_id=eq.' + I + '&select=*');
      var res = await qAsync(url, 'GET', null);
      if (!res.err && Array.isArray(res.data)) {
        localStorage.setItem(cacheKey, tbl);
        return { table: tbl, rows: res.data };
      }
    }
    return { table: null, rows: [] };
  }

  function appendAiMsg(listEl, text, isUser) {
    var row = mk('div', isUser
      ? 'margin:6px 0;padding:8px 11px;border-radius:12px;background:#0284c7;color:#fff;font-size:12.5px;align-self:flex-end;max-width:85%;margin-left:auto;white-space:pre-wrap'
      : 'margin:6px 0;padding:10px 12px;border-radius:12px;background:#0f172a;border:1px solid #334155;color:#e2e8f0;font-size:12.5px;line-height:1.45;white-space:pre-wrap;align-self:flex-start;max-width:92%');
    row.textContent = text;
    listEl.appendChild(row);
    listEl.scrollTop = listEl.scrollHeight;
    aiHistoryHtml = listEl.innerHTML;
    return row;
  }

  async function executeAgentAction(act, ctx) {
    if (!ctx.isAdm) return '⛔ Управлять базой склада может только администратор.';
    var t = act.action;

    if (t === 'update_stock') {
      if (!ctx.prodTable) return '⚠️ Таблица товаров в базе не найдена.';
      var item = ctx.prods.find(function(p) { return String(p.id) === String(act.id); }) ||
                 ctx.prods.find(function(p) { return String(p.name || p.title || p.sku || '').toLowerCase().indexOf(String(act.name || '').toLowerCase()) !== -1; });
      if (!item) return '⚠️ Не нашёл такой товар в базе.';
      var qKey = ['qty', 'quantity', 'stock', 'count', 'amount', 'balance'].find(function(k) { return k in item; }) || 'qty';
      var cur = Number(item[qKey]) || 0;
      var next = (act.mode === 'add') ? (cur + Number(act.value || 0)) :
                 (act.mode === 'sub') ? Math.max(0, cur - Number(act.value || 0)) :
                 Math.max(0, Number(act.value || 0));
      var patch = {}; patch[qKey] = next;
      var r = await qAsync('/rest/v1/' + ctx.prodTable + '?id=eq.' + item.id, 'PATCH', patch);
      return r.err ? ('⚠️ Ошибка обновления: ' + r.err) : ('✅ Остаток «' + (item.name || item.title || item.sku || 'Товар') + '» изменён: ' + cur + ' → ' + next + ' шт.');
    }

    if (t === 'add_product') {
      if (!ctx.prodTable) return '⚠️ Таблица товаров не найдена.';
      var cid = act.client_id || (ctx.clients[0] && ctx.clients[0].id);
      if (!cid) return '⚠️ Сначала создай хотя бы одного клиента.';
      var sample = ctx.prods[0] || {};
      var nKey = ['name', 'title', 'product_name'].find(function(k) { return k in sample; }) || 'name';
      var qKey2 = ['qty', 'quantity', 'stock', 'count'].find(function(k) { return k in sample; }) || 'qty';
      var payload = { client_id: cid };
      payload[nKey] = act.name || 'Новый товар';
      payload[qKey2] = Number(act.qty) || 0;
      if (act.sku) payload.sku = act.sku;
      var r2 = await qAsync('/rest/v1/' + ctx.prodTable, 'POST', payload);
      return r2.err ? ('⚠️ Не удалось добавить товар: ' + r2.err) : ('✅ Товар «' + payload[nKey] + '» (' + payload[qKey2] + ' шт.) добавлен на склад!');
    }

    if (t === 'delete_product') {
      if (!ctx.prodTable) return '⚠️ Таблица товаров не найдена.';
      var delItem = ctx.prods.find(function(p) { return String(p.id) === String(act.id); }) ||
                    ctx.prods.find(function(p) { return String(p.name || p.title || '').toLowerCase().indexOf(String(act.name || '').toLowerCase()) !== -1; });
      if (!delItem) return '⚠️ Товар для удаления не найден.';
      var r3 = await qAsync('/rest/v1/' + ctx.prodTable + '?id=eq.' + delItem.id, 'DELETE', null);
      return r3.err ? ('⚠️ Ошибка удаления: ' + r3.err) : ('🗑️ Товар «' + (delItem.name || delItem.title || 'Товар') + '» удалён со склада.');
    }

    if (t === 'send_message') {
      var targetClient = ctx.clients.find(function(c) { return String(c.id) === String(act.client_id); }) ||
                         ctx.clients.find(function(c) { return String(c.company_name || '').toLowerCase().indexOf(String(act.client_name || '').toLowerCase()) !== -1; }) ||
                         ctx.selectedClient || ctx.clients[0];
      if (!targetClient) return '⚠️ Не удалось определить клиента для отправки.';
      var uName = localStorage.getItem('wms_uname');
      var sender = uName ? (uName + ' • ' + P.company_name) : (P.company_name || 'Администратор');
      var r4 = await qAsync('/rest/v1/messages', 'POST', { client_id: targetClient.id, sender_name: sender, is_admin: true, text: act.text }, null);
      return r4.err ? ('⚠️ Ошибка отправки: ' + r4.err) : ('✅ Сообщение отправлено клиенту «' + targetClient.company_name + '»:\n«' + act.text + '»');
    }

    if (t === 'update_order') {
      if (!ctx.ordTable) return '⚠️ Таблица заявок не найдена.';
      var ord = ctx.ords.find(function(o) { return String(o.id) === String(act.id); }) || ctx.ords[0];
      if (!ord) return '⚠️ Заявка не найдена.';
      var r5 = await qAsync('/rest/v1/' + ctx.ordTable + '?id=eq.' + ord.id, 'PATCH', { status: act.status || 'Выполнено' });
      return r5.err ? ('⚠️ Ошибка заявки: ' + r5.err) : ('✅ Статус заявки обновлён на «' + (act.status || 'Выполнено') + '».');
    }

    return null;
  }

  async function runWarehouseAI(queryText, listEl) {
    var qRaw = (queryText || '').trim();
    var bubble = appendAiMsg(listEl, '🧠 Думаю...', false);
    var isAdm = typeof P !== 'undefined' && P && P.role === 'admin';
    var finished = false;

    var ctrl = new AbortController();
    var hardStop = setTimeout(function() {
      if (!finished) {
        finished = true;
        ctrl.abort();
        bubble.textContent = '⚠️ Сервер ИИ не ответил за 7.5 секунд. Отправь запрос повторно.';
        aiHistoryHtml = listEl.innerHTML;
      }
    }, 7500);

    function finish(text) {
      if (finished) return;
      finished = true;
      clearTimeout(hardStop);
      bubble.textContent = text;
      aiHistoryHtml = listEl.innerHTML;
      listEl.scrollTop = listEl.scrollHeight;
    }

    try {
      var results = await Promise.all([
        detectTable(['items', 'products', 'goods', 'stock', 'inventory', 'warehouse', 'skus'], isAdm, 'wms_ai_ptbl'),
        detectTable(['requests', 'orders', 'tasks', 'shipments'], isAdm, 'wms_ai_otbl'),
        isAdm ? qAsync('/rest/v1/profiles?role=in.(client,blocked)&select=id,company_name', 'GET', null) : Promise.resolve({ data: [] })
      ]);

      var prodRes = results[0], ordRes = results[1], clients = (results[2] && results[2].data) || [];
      var win = listEl.parentElement;
      var sel = win && win.querySelector('select');
      var selectedClient = (sel && sel.value) ? clients.find(function(c) { return String(c.id) === String(sel.value); }) : null;

      var clientMap = {};
      clients.forEach(function(c) { clientMap[c.id] = c.company_name; });

      var prodsList = prodRes.rows.slice(0, 30).map(function(p) {
        var qVal = Number(p.qty || p.quantity || p.stock || p.count || p.amount || p.balance) || 0;
        return '{id:"' + p.id + '", name:"' + (p.name || p.title || p.sku || 'Товар') + '", qty:' + qVal + ', client:"' + (clientMap[p.client_id] || '') + '"}';
      }).join(', ') || 'пусто';

      var ordsList = ordRes.rows.slice(0, 20).map(function(o) {
        return '{id:"' + o.id + '", title:"' + (o.title || o.type || o.comment || 'Заявка') + '", status:"' + (o.status || 'Новая') + '", client:"' + (clientMap[o.client_id] || '') + '"}';
      }).join(', ') || 'пусто';

      var clientsList = clients.map(function(c) { return '{id:"' + c.id + '", name:"' + c.company_name + '"}'; }).join(', ') || 'нет';

      var sysPrompt = 'Ты всемогущий ИИ-агент управления WMS-складом (WB/Ozon). Отвечай ТОЛЬКО на русском языке (кириллицей).\n' +
        'БАЗА СКЛАДА:\n' +
        '- Клиенты: [' + clientsList + ']\n' +
        '- Товары: [' + prodsList + ']\n' +
        '- Заявки: [' + ordsList + ']\n' +
        'ЕСЛИ ПОЛЬЗОВАТЕЛЬ ПРОСИТ ВЫПОЛНИТЬ ДЕЙСТВИЕ (изменить остаток, добавить/удалить товар, написать клиенту в чат, изменить статус заявки) — ВЕРНИ ТОЛЬКО ЧИСТЫЙ JSON БЕЗ ЛИШНЕГО ТЕКСТА:\n' +
        '1) {"action":"update_stock","id":"ID_ТОВАРА","name":"НАЗВАНИЕ","mode":"set|add|sub","value":ЧИСЛО,"reply":"Комментарий"}\n' +
        '2) {"action":"add_product","client_id":"ID_КЛИЕНТА","name":"НАЗВАНИЕ","qty":ЧИСЛО,"reply":"Комментарий"}\n' +
        '3) {"action":"delete_product","id":"ID_ТОВАРА","name":"НАЗВАНИЕ","reply":"Комментарий"}\n' +
        '4) {"action":"send_message","client_id":"ID_КЛИЕНТА","client_name":"ИМЯ","text":"СООБЩЕНИЕ_КЛИЕНТУ","reply":"Комментарий"}\n' +
        '5) {"action":"update_order","id":"ID_ЗАЯВКИ","status":"Выполнено","reply":"Комментарий"}\n' +
        'ИНАЧЕ отвечай обычным живым текстом на русском языке (2-3 предложения).';

      chatDialog.push({ role: 'user', content: qRaw });
      if (chatDialog.length > 6) chatDialog = chatDialog.slice(-6);

      var host = ['ai', 'ff-sklad24', 'ru'].join('.');
var r = await fetch('https://' + host + '/api/ai', {
method: 'POST',
signal: ctrl.signal,
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ messages: [{ role: 'system', content: sysPrompt }].concat(chatDialog) })
});
var d = await r.json();
var ans = (d && d.choices && d.choices[0] && d.choices[0].message && d.choices[0].message.content) || '';
if (!ans) return finish('⚠️ Пустой ответ от ИИ, повтори запрос.');
var jsonMatch = ans.match(/{[\s\S]"action"\s:[\s\S]*}/);
if (jsonMatch) {
try {
var actObj = JSON.parse(jsonMatch[0]);
var execRes = await executeAgentAction(actObj, {
isAdm: isAdm,
prodTable: prodRes.table,
prods: prodRes.rows,
ordTable: ordRes.table,
ords: ordRes.rows,
clients: clients,
selectedClient: selectedClient
});
var finalMsg = execRes || actObj.reply || '✅ Выполнено!';
chatDialog.push({ role: 'assistant', content: finalMsg });
return finish(finalMsg + '\n(Обновите страницу, если меняли таблицу)');
} catch (je) {}
}
chatDialog.push({ role: 'assistant', content: ans.trim() });
finish(ans.trim());
} catch (err) {
finish(err.name === 'AbortError' ? '⚠️ Таймаут ответа (7.5 сек), повторите запрос.' : ('⚠️ Ошибка: ' + (err.message || err)));
}
}
function sendAiMessageFromInput(list, inp) {
var txt = inp && inp.value.trim();
if (!txt) return;
inp.value = '';
list.style.display = 'flex';
list.style.flexDirection = 'column';
appendAiMsg(list, txt, true);
runWarehouseAI(txt, list);
}
window.wmsSendAi = sendAiMessageFromInput;
window.addEventListener('click', function(e) {
var list = document.getElementById('ch-list');
if (!list || list.dataset.aiMode !== '1') return;
var win = list.parentElement;
if (!win || !win.contains(e.target)) return;
var btn = e.target.closest('button');
if (!btn || btn.id === 'ai-mode-toggle' || btn.closest('#ai-chips-bar') || btn.textContent === '✕') return;
var inp = win.querySelector('input');
if (inp && inp.value.trim()) { e.preventDefault(); e.stopImmediatePropagation(); sendAiMessageFromInput(list, inp); }
}, true);
window.addEventListener('keydown', function(e) {
if (e.key !== 'Enter') return;
var list = document.getElementById('ch-list');
if (!list || list.dataset.aiMode !== '1') return;
var win = list.parentElement;
var inp = win && win.querySelector('input');
if (inp && (document.activeElement === inp || inp.value.trim())) { e.preventDefault(); e.stopImmediatePropagation(); sendAiMessageFromInput(list, inp); }
}, true);
function initAiBot() {
var list = document.getElementById('ch-list');
if (!list || !list.parentElement) return;
var win = list.parentElement, hdW = win.firstElementChild, sb = win.children[1], ft = win.lastElementChild;
if (!hdW || !ft) return;
if (list.dataset.aiMode === '1' && aiHistoryHtml && list.innerHTML.indexOf('AI-агент склада') === -1) {
list.style.display = 'flex'; list.style.flexDirection = 'column'; list.innerHTML = aiHistoryHtml;
}
if (!document.getElementById('ai-mode-toggle')) {
var aiBtn = mk('button', 'background:#0f172a;color:#38bdf8;border:1px solid #38bdf8;border-radius:8px;padding:3px 8px;font-size:11.5px;font-weight:700;cursor:pointer;margin-right:6px', '🤖 ИИ');
aiBtn.id = 'ai-mode-toggle';
hdW.insertBefore(aiBtn, hdW.lastElementChild);
var bar = mk('div', 'display:none;gap:5px;padding:6px 8px;background:#0f172a;border-top:1px solid #334155;overflow-x:auto;white-space:nowrap');
bar.id = 'ai-chips-bar';
[['📊 Анализ склада', 'Сделай живой разбор текущих остатков на складе.'], ['✉️ Написать клиенту', 'Составь вежливое сообщение клиенту по остаткам.'], ['💡 Совет по WB/Ozon', 'Дай полезный совет по упаковке товаров для WB.']].forEach(function(pr) {
var chip = mk('button', 'background:#1e293b;color:#e2e8f0;border:1px solid #475569;border-radius:14px;padding:4px 9px;font-size:11px;cursor:pointer;flex-shrink:0', pr[0]);
chip.onclick = function(e) { e.preventDefault(); e.stopPropagation(); list.style.display = 'flex'; list.style.flexDirection = 'column'; appendAiMsg(list, pr[1], true); runWarehouseAI(pr[1], list); };
bar.appendChild(chip);
});
win.insertBefore(bar, ft);
aiBtn.onclick = function(e) {
e.preventDefault(); e.stopPropagation();
var active = list.dataset.aiMode === '1';
list.dataset.aiMode = active ? '0' : '1';
aiBtn.style.background = active ? '#0f172a' : '#059669';
aiBtn.style.color = active ? '#38bdf8' : '#fff';
aiBtn.textContent = active ? '🤖 ИИ' : '💬 В чат';
bar.style.display = active ? 'none' : 'flex';
if (sb) sb.style.display = active ? 'block' : 'none';
list.innerHTML = ''; list.style.display = active ? 'block' : 'flex'; list.style.flexDirection = 'column';
if (!active) appendAiMsg(list, '🧠 AI-агент склада готов! Скажи свободными словами, что сделать: изменить остаток, добавить/удалить товар, закрыть заявку или написать клиенту.', false);
};
}
}
setInterval(initAiBot, 300);
})();n;n(function() {
  var selBrand = '', lastHash = '';
  function mk(t, css, txt) { var e = document.createElement(t); if (css) e.style.cssText = css; if (txt !== undefined) e.textContent = txt; return e; }

  function filterRows() {
    var tbl = document.querySelector('table'); if (!tbl) return;
    for (var i = 1; i < tbl.rows.length; i++) {
      var r = tbl.rows[i];
      if (!r.cells.length) continue;
      var brandCell = r.cells[0].textContent.trim();
      var need = (!selBrand || brandCell === selBrand) ? '' : 'none';
      if (r.style.display !== need) r.style.display = need;
    }
  }

  function openBrandChat(cid) {
    var fab = document.getElementById('ch-fab'), list = document.getElementById('ch-list');
    var win = list ? list.parentElement : null;
    if (fab && win && getComputedStyle(win).display === 'none') fab.click();
    setTimeout(function() {
      var l = document.getElementById('ch-list');
      if (!l || !l.previousElementSibling) return;
      var sel = l.previousElementSibling.querySelector('select');
      if (sel) { sel.value = cid; sel.dispatchEvent(new Event('change')); }
    }, 350);
  }

  function setRole(user, newRole) {
    var msg = newRole === 'admin'
      ? 'Назначить «' + user.company_name + '» (' + user.email + ') администратором склада?'
      : 'Забрать права администратора у «' + user.company_name + '» и вернуть его в обычные клиенты?';
    if (!confirm(msg)) return;
    q('/rest/v1/profiles?id=eq.' + user.id, 'PATCH', { role: newRole }, function(e) {
      if (e) return alert('Ошибка: ' + e);
      lastHash = ''; boot();
    });
  }

  function deleteClient(cl) {
    if (!confirm('Удалить клиента «' + cl.company_name + '» вместе со всеми его товарами и перепиской?')) return;
    q('/rest/v1/products?client_id=eq.' + cl.id, 'DELETE', null, function() {
      q('/rest/v1/messages?client_id=eq.' + cl.id, 'DELETE', null, function() {
        q('/rest/v1/orders?client_id=eq.' + cl.id, 'DELETE', null, function() {
          q('/rest/v1/history?client_id=eq.' + cl.id, 'DELETE', null, function() {
            q('/rest/v1/profiles?id=eq.' + cl.id, 'DELETE', null, function(e) {
              if (e) return alert('Ошибка удаления: ' + e);
              if (selBrand === cl.company_name) selBrand = '';
              lastHash = ''; boot();
            });
          });
        });
      });
    });
  }

  function renderAll(listBox, clients, admins) {
    listBox.innerHTML = '';
    var allBtn = mk('div', 'padding:9px 11px;border-radius:10px;cursor:pointer;font-size:13px;font-weight:600;margin-bottom:6px;display:flex;justify-content:space-between;align-items:center;' + (!selBrand ? 'background:#4f46e5;color:#fff' : 'background:rgba(100,116,139,0.15)'), '📦 Все клиенты');
    allBtn.appendChild(mk('span', 'font-size:11px;opacity:.85', clients.length + ' шт.'));
    allBtn.onclick = function() { selBrand = ''; renderAll(listBox, clients, admins); filterRows(); };
    listBox.appendChild(allBtn);

    if (!clients.length) listBox.appendChild(mk('div', 'font-size:12px;opacity:.6;padding:8px 4px', 'Клиентов пока нет'));

    clients.forEach(function(cl) {
      var active = selBrand === cl.company_name;
      var row = mk('div', 'padding:8px 10px;border-radius:10px;cursor:pointer;font-size:13px;margin-bottom:4px;display:flex;justify-content:space-between;align-items:center;gap:4px;' + (active ? 'background:#0284c7;color:#fff;font-weight:600' : 'background:rgba(100,116,139,0.1)'));
      var nameEl = mk('span', 'overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1', '👤 ' + cl.company_name);
      nameEl.title = cl.company_name + ' (' + (cl.email || '') + ')';

      var btns = mk('div', 'display:flex;gap:3px;flex-shrink:0');
      var admB = mk('button', 'background:rgba(245,158,11,0.85);color:#fff;border:none;padding:3px 5px;border-radius:6px;cursor:pointer;font-size:11px', '👑');
      admB.title = 'Сделать администратором';
      admB.onclick = function(e) { e.stopPropagation(); setRole(cl, 'admin'); };

      var chatB = mk('button', 'background:rgba(255,255,255,0.15);color:inherit;border:none;padding:3px 5px;border-radius:6px;cursor:pointer;font-size:11px', '💬');
      chatB.title = 'Открыть чат';
      chatB.onclick = function(e) { e.stopPropagation(); openBrandChat(cl.id); };

      var delB = mk('button', 'background:rgba(225,29,72,0.85);color:#fff;border:none;padding:3px 5px;border-radius:6px;cursor:pointer;font-size:11px', '🗑️');
      delB.title = 'Удалить клиента';
      delB.onclick = function(e) { e.stopPropagation(); deleteClient(cl); };

      btns.append(admB, chatB, delB);
      row.onclick = function() { selBrand = active ? '' : cl.company_name; renderAll(listBox, clients, admins); filterRows(); };
      row.append(nameEl, btns);
      listBox.appendChild(row);
    });

    if (admins.length) {
      listBox.appendChild(mk('div', 'margin:14px 0 8px;padding-top:10px;border-top:1px solid rgba(148,163,184,0.25);font-size:12px;font-weight:700;opacity:.8', '👑 Администраторы (' + admins.length + ')'));
      admins.forEach(function(ad) {
        var isMe = ad.id === I;
        var aRow = mk('div', 'padding:7px 10px;border-radius:10px;font-size:12.5px;margin-bottom:4px;display:flex;justify-content:space-between;align-items:center;gap:4px;background:rgba(245,158,11,0.12)');
        var aName = mk('span', 'overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1', (isMe ? '⭐ ' : '👑 ') + ad.company_name);
        aName.title = ad.email || '';
        aRow.appendChild(aName);
        if (!isMe) {
          var demB = mk('button', 'background:#475569;color:#fff;border:none;padding:3px 7px;border-radius:6px;cursor:pointer;font-size:10.5px', 'Снять');
          demB.title = 'Убрать права администратора';
          demB.onclick = function() { setRole(ad, 'client'); };
          aRow.appendChild(demB);
        }
        listBox.appendChild(aRow);
      });
    }
  }

  function syncClients() {
    var listBox = document.getElementById('wms-side-list');
    if (!listBox || typeof P === 'undefined' || !P || P.role !== 'admin') return;
    q('/rest/v1/profiles?select=id,company_name,email,role', 'GET', null, function(e, d) {
      if (e || !d) return;
      var clients = d.filter(function(u) { return u.role === 'client'; });
      var admins = d.filter(function(u) { return u.role === 'admin'; });
      window.C = clients;
      var h = JSON.stringify(d) + '|' + selBrand;
      if (h !== lastHash) { lastHash = h; renderAll(listBox, clients, admins); filterRows(); }
    });
  }

  function init() {
    if (typeof P === 'undefined' || !P || P.role !== 'admin') return;
    if (document.getElementById('wms-left-sidebar')) { filterRows(); return; }
    var mainWrap = document.querySelector('body>div:nth-child(2)');
    if (!mainWrap || mainWrap.id === 'wms-layout-wrap') return;

    var layout = mk('div', 'max-width:1420px;margin:20px auto;padding:0 16px;display:flex;gap:16px;align-items:flex-start;flex-wrap:wrap');
    layout.id = 'wms-layout-wrap';
    var side = mk('div', 'width:265px;flex-shrink:0;background:#ffffff;padding:16px;border-radius:14px;border:1px solid #e2e8f0;box-sizing:border-box');
    side.id = 'wms-left-sidebar';
    side.appendChild(mk('h4', 'margin:0 0 12px;font-size:15px', '👥 Клиенты склада'));

    var listBox = mk('div', 'max-height:75vh;overflow-y:auto');
    listBox.id = 'wms-side-list';
    side.appendChild(listBox);

    mainWrap.parentNode.insertBefore(layout, mainWrap);
    mainWrap.id = 'wms-main-col';
    mainWrap.style.cssText = 'flex:1;min-width:300px;margin:0;padding:0;display:flex;flex-direction:column;gap:16px';
    layout.append(side, mainWrap);

    lastHash = ''; syncClients();
  }

  setInterval(init, 700);
  setInterval(syncClients, 5000);
})();n;n(function() {
  function mk(t, css, txt) { var e = document.createElement(t); if (css) e.style.cssText = css; if (txt !== undefined) e.textContent = txt; return e; }

  function openNotes() {
    var bg = mk('div', 'position:fixed;inset:0;background:rgba(0,0,0,.65);display:flex;align-items:center;justify-content:center;padding:16px;z-index:99999');
    var box = mk('div', 'background:#1e293b;color:#fff;padding:22px;border-radius:16px;width:100%;max-width:440px;max-height:82vh;display:flex;flex-direction:column;border:1px solid #475569');
    box.appendChild(mk('h3', 'margin:0 0 12px', '📝 Заметки'));

    var addRow = mk('div', 'display:flex;gap:6px;margin-bottom:12px');
    var inp = mk('input', 'flex:1;padding:9px 10px;border-radius:8px;border:1px solid #475569;background:#0f172a;color:#fff;font-size:13px');
    inp.placeholder = 'Новая заметка или задача...';
    var addB = mk('button', 'padding:9px 14px;background:#059669;color:#fff;border:none;border-radius:8px;font-weight:600;cursor:pointer;font-size:13px', '➕');
    addRow.append(inp, addB);
    box.appendChild(addRow);

    var list = mk('div', 'overflow-y:auto;flex:1;font-size:13px');
    box.appendChild(list);

    function loadNotes() {
      list.innerHTML = '<div style="opacity:.6;font-size:12px">Загрузка...</div>';
      q('/rest/v1/history?client_id=eq.' + I + '&product_info=eq.__NOTE__&order=created_at.desc&limit=50', 'GET', null, function(e, d) {
        list.innerHTML = '';
        if (!d || !d.length) {
          list.appendChild(mk('div', 'opacity:.6;text-align:center;padding:24px 0', 'Заметок пока нет'));
          return;
        }
        d.forEach(function(n) {
          var isDone = (n.action || '').indexOf('[DONE] ') === 0;
          var cleanTxt = isDone ? n.action.slice(7) : (n.action || '');
          var row = mk('div', 'display:flex;align-items:center;justify-content:space-between;gap:8px;padding:9px 10px;border-radius:10px;background:#0f172a;border:1px solid #334155;margin-bottom:6px');

          var chk = mk('button', 'background:none;border:none;font-size:16px;cursor:pointer;padding:0', isDone ? '✅' : '⬜');
          chk.title = isDone ? 'Снять отметку' : 'Отметить выполненной';
          chk.onclick = function() {
            var nextAct = isDone ? cleanTxt : ('[DONE] ' + cleanTxt);
            q('/rest/v1/history?id=eq.' + n.id, 'PATCH', { action: nextAct }, function() { loadNotes(); });
          };

          var txtEl = mk('div', 'flex:1;white-space:pre-wrap;word-break:break-word;' + (isDone ? 'text-decoration:line-through;opacity:.55' : ''), cleanTxt);

          var delB = mk('button', 'background:#be123c;color:#fff;border:none;padding:4px 8px;border-radius:6px;cursor:pointer;font-size:11.5px', '🗑️');
          delB.title = 'Удалить заметку';
          delB.onclick = function() {
            q('/rest/v1/history?id=eq.' + n.id, 'DELETE', null, function() { row.remove(); });
          };

          row.append(chk, txtEl, delB);
          list.appendChild(row);
        });
      });
    }

    var saveNote = function() {
      var val = inp.value.trim();
      if (!val) return;
      inp.value = '';
      q('/rest/v1/history', 'POST', { client_id: I, product_info: '__NOTE__', action: val }, function(e) {
        if (e) alert('Ошибка сохранения: ' + e);
        else loadNotes();
      });
    };

    addB.onclick = saveNote;
    inp.onkeydown = function(e) { if (e.key === 'Enter') saveNote(); };

    var cl = mk('button', 'width:100%;margin-top:12px;padding:9px;background:#4f46e5;color:#fff;border:none;border-radius:8px;cursor:pointer;font-weight:600', 'Закрыть');
    cl.onclick = function() { bg.remove(); };
    box.appendChild(cl);
    bg.appendChild(box);
    document.body.appendChild(bg);
    loadNotes();
  }

  function init() {
    if (typeof P === 'undefined' || !P) return;
    var hd = document.querySelector('body>div:first-child>div');
    if (hd && !document.getElementById('wms-notes-btn')) {
      var nb = mk('button', 'background:#0d9488;color:#fff;border:none;padding:7px 11px;border-radius:8px;cursor:pointer;font-size:13px;font-weight:600', '📝 Заметки');
      nb.id = 'wms-notes-btn';
      nb.onclick = openNotes;
      hd.insertBefore(nb, hd.firstChild);
    }
  }

  setInterval(init, 600);
  init();
})();n;n(function() {
  var st = document.createElement('style');
  st.textContent =
    'body>div:first-child{position:sticky!important;top:0!important;z-index:990!important;background:rgba(2,6,23,0.84)!important;backdrop-filter:blur(12px)!important;-webkit-backdrop-filter:blur(12px)!important;border-bottom:1px solid rgba(255,255,255,0.12)!important;box-shadow:0 4px 20px rgba(0,0,0,0.25)!important}' +
    '#wms-kpi-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;margin-bottom:4px}' +
    '.wms-kpi-card{padding:14px 16px;border-radius:14px;border:1px solid rgba(148,163,184,0.22);background:linear-gradient(145deg,rgba(255,255,255,0.06),rgba(255,255,255,0.01));backdrop-filter:blur(8px);display:flex;flex-direction:column;gap:4px;transition:transform .18s}' +
    '.wms-kpi-card:hover{transform:translateY(-2px)}' +
    '.wms-kpi-lbl{font-size:12px;opacity:0.75;font-weight:600}' +
    '.wms-kpi-val{font-size:22px;font-weight:800;letter-spacing:-0.5px}' +
    '.wms-badge{display:inline-block;padding:3px 9px;border-radius:999px;font-size:12px;font-weight:700;white-space:nowrap}' +
    '.wms-b-ok{background:rgba(16,185,129,0.18);color:#10b981;border:1px solid rgba(16,185,129,0.35)}' +
    '.wms-b-low{background:rgba(245,158,11,0.18);color:#f59e0b;border:1px solid rgba(245,158,11,0.35)}' +
    '.wms-b-zero{background:rgba(244,63,94,0.18);color:#f43f5e;border:1px solid rgba(244,63,94,0.35)}' +
    '.wms-loc-tag{display:inline-block;padding:2px 7px;border-radius:6px;font-family:monospace;font-size:12px;font-weight:600;background:rgba(99,102,241,0.16);color:#818cf8;border:1px solid rgba(99,102,241,0.3)}' +
    'table tr:hover td{background:rgba(148,163,184,0.08)!important}';
  document.head.appendChild(st);

  var activeOrdersCount = 0;

  function mk(t, cls, txt) { var e = document.createElement(t); if (cls) e.className = cls; if (txt !== undefined) e.textContent = txt; return e; }

  function exportExcel(tbl) {
    var html = '<html xmlns:x="urn:schemas-microsoft-com:office:excel"><head><meta charset="UTF-8"></head><body><table border="1">';
    for (var rIdx = 0; rIdx < tbl.rows.length; rIdx++) {
      var r = tbl.rows[rIdx];
      if (r.style.display === 'none') continue;
      html += '<tr>';
      var maxC = r.cells.length - (P && P.role === 'admin' ? 1 : 0);
      for (var i = 0; i < maxC; i++) {
        var td = r.cells[i];
        if (getComputedStyle(td).display === 'none') continue;
        var tag = rIdx === 0 ? 'th' : 'td';
        html += '<' + tag + '>' + td.textContent.trim() + '</' + tag + '>';
      }
      html += '</tr>';
    }
    html += '</table></body></html>';
    var blob = new Blob(['\uFEFF' + html], { type: 'application/vnd.ms-excel;charset=utf-8;' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'sklad_ostatki_' + new Date().toLocaleDateString('ru-RU') + '.xls';
    a.click();
  }

  function syncOrders() {
    if (typeof q !== 'function' || typeof P === 'undefined' || !P) return;
    var path = P.role === 'admin' ? '/rest/v1/orders?status=neq.Выполнена&select=id' : '/rest/v1/orders?client_id=eq.' + I + '&status=neq.Выполнена&select=id';
    q(path, 'GET', null, function(e, d) { if (!e && d) activeOrdersCount = d.length; });
  }

  function updateUI() {
    if (typeof P === 'undefined' || !P) return;
    var tbl = document.querySelector('table');
    if (!tbl) return;

    var cardBox = tbl.parentElement;
    var searchInp = cardBox.querySelector('input');
    if (searchInp && !document.getElementById('wms-xls-btn')) {
      var xlsB = document.createElement('button');
      xlsB.id = 'wms-xls-btn';
      xlsB.textContent = '📥 Скачать Excel';
      xlsB.style.cssText = 'background:linear-gradient(135deg,#059669,#0d9488);color:#fff;border:none;padding:8px 13px;border-radius:10px;cursor:pointer;font-size:12.5px;margin-left:6px';
      xlsB.onclick = function() { exportExcel(tbl); };
      searchInp.parentNode.insertBefore(xlsB, searchInp.nextSibling);
    }

    var sku = 0, totalQty = 0, lowSku = 0;
    for (var i = 1; i < tbl.rows.length; i++) {
      var r = tbl.rows[i];
      if (r.style.display === 'none') continue;
      sku++;
      var qtyIdx = r.cells.length - (P.role === 'admin' ? 2 : 1);
      var qtyCell = r.cells[qtyIdx];
      if (qtyCell) {
        var num = parseInt(qtyCell.textContent.trim()) || 0;
        totalQty += num;
        if (num < 10) lowSku++;
        if (!qtyCell.dataset.styled) {
          qtyCell.dataset.styled = '1';
          var cls = num === 0 ? 'wms-b-zero' : (num <= 20 ? 'wms-b-low' : 'wms-b-ok');
          qtyCell.innerHTML = '<span class="wms-badge ' + cls + '">' + num + ' шт.</span>';
        }
      }
      if (qtyIdx >= 6) {
        var locCell = r.cells[qtyIdx - 1];
        if (locCell && !locCell.dataset.styled && locCell.textContent.trim() !== '-') {
          locCell.dataset.styled = '1';
          locCell.innerHTML = '<span class="wms-loc-tag">' + locCell.textContent.trim() + '</span>';
        }
      }
    }

    var wrap = document.getElementById('wms-main-col') || cardBox.parentElement;
    var grid = document.getElementById('wms-kpi-grid');
    if (!grid && wrap) {
      grid = mk('div', ''); grid.id = 'wms-kpi-grid';
      wrap.insertBefore(grid, wrap.firstChild);
    }
    if (grid) {
      var h = sku + '|' + totalQty + '|' + lowSku + '|' + activeOrdersCount;
      if (grid.dataset.hash !== h) {
        grid.dataset.hash = h;
        grid.innerHTML = '';
        [
          ['📦 Видов товара', sku + ' шт.', 'inherit'],
          ['📊 Всего на складе', totalQty + ' ед.', '#38bdf8'],
          ['⚠️ Заканчивается (<10)', lowSku + ' поз.', lowSku > 0 ? '#f59e0b' : '#10b981'],
          ['🚚 Активных заявок', activeOrdersCount + ' шт.', activeOrdersCount > 0 ? '#f43f5e' : '#10b981']
        ].forEach(function(c) {
          var k = mk('div', 'wms-kpi-card');
          var v = mk('div', 'wms-kpi-val', c[1]); v.style.color = c[2];
          k.append(mk('div', 'wms-kpi-lbl', c[0]), v);
          grid.appendChild(k);
        });
      }
    }
  }

  setInterval(updateUI, 450);
  setInterval(syncOrders, 5000);
  syncOrders();
})();n;n(function() {
  var lastMsgId = '', lastOrdCount = -1;

  function beep() {
    try {
      var ctx = new (window.AudioContext || window.webkitAudioContext)();
      var osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.type = 'sine'; osc.frequency.setValueAtTime(880, ctx.currentTime);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(); osc.stop(ctx.currentTime + 0.35);
    } catch (e) {}
  }

  function setBadge(btn, count, id) {
    if (!btn) return;
    btn.style.position = 'relative';
    var b = document.getElementById(id);
    if (count <= 0) { if (b) b.remove(); return; }
    if (!b) {
      b = document.createElement('span'); b.id = id;
      b.style.cssText = 'position:absolute;top:-6px;right:-6px;background:#ef4444;color:#fff;font-size:11px;font-weight:800;padding:1px 6px;border-radius:999px;border:2px solid #020617;line-height:1.3;pointer-events:none';
      btn.appendChild(b);
    }
    b.textContent = count;
  }

  function checkUpdates() {
    if (typeof q !== 'function' || typeof P === 'undefined' || !P) return;
    var adm = P.role === 'admin';

    q('/rest/v1/profiles?id=eq.' + I + '&select=role', 'GET', null, function(er, pr) {
      if (!er && pr && pr.length && pr[0].role !== P.role) { location.reload(); }
    });

    var ordPath = adm ? '/rest/v1/orders?status=neq.Выполнена&select=id' : '/rest/v1/orders?client_id=eq.' + I + '&status=neq.Выполнена&select=id';
    q(ordPath, 'GET', null, function(e, d) {
      if (e || !d) return;
      var ordBtn = Array.from(document.querySelectorAll('button')).find(function(b) { return b.textContent.indexOf('Заявки') !== -1 || b.textContent.indexOf('Заказать отгрузку') !== -1; });
      setBadge(ordBtn, d.length, 'wms-ord-badge');
      if (lastOrdCount !== -1 && d.length > lastOrdCount && adm) beep();
      lastOrdCount = d.length;
    });

    var msgPath = adm ? '/rest/v1/messages?is_admin=eq.false&order=created_at.desc&limit=10' : '/rest/v1/messages?client_id=eq.' + I + '&is_admin=eq.true&order=created_at.desc&limit=10';
    q(msgPath, 'GET', null, function(e, d) {
      if (e || !d || !d.length) return;
      var newest = d[0].id;
      var seenId = localStorage.getItem('wms_seen_msg_' + I) || '';
      var chWin = document.getElementById('ch-list') ? document.getElementById('ch-list').parentElement : null;
      var isOpen = chWin && getComputedStyle(chWin).display !== 'none';

      if (isOpen) {
        localStorage.setItem('wms_seen_msg_' + I, newest);
        setBadge(document.getElementById('ch-fab'), 0, 'wms-msg-badge');
      } else {
        var unread = 0;
        for (var i = 0; i < d.length; i++) {
          if (d[i].id === seenId) break;
          unread++;
        }
        setBadge(document.getElementById('ch-fab'), unread, 'wms-msg-badge');
        if (lastMsgId && newest !== lastMsgId && unread > 0) beep();
      }
      lastMsgId = newest;
    });
  }

  setInterval(checkUpdates, 5000);
  setTimeout(checkUpdates, 1500);
})();n;n(function() {
  function mk(t, css, txt) { var e = document.createElement(t); if (css) e.style.cssText = css; if (txt !== undefined) e.textContent = txt; return e; }

  function openImport() {
    if (!window.C || !window.C.length) return alert('Сначала создайте хотя бы одного клиента!');
    var bg = mk('div', 'position:fixed;inset:0;background:rgba(0,0,0,.75);display:flex;align-items:center;justify-content:center;padding:16px;z-index:100000');
    var box = mk('div', 'background:#1e293b;color:#fff;padding:22px;border-radius:16px;width:100%;max-width:520px;border:1px solid #475569');
    box.appendChild(mk('h3', 'margin:0 0 8px', '📤 Массовый импорт товаров из Excel'));
    box.appendChild(mk('div', 'font-size:12px;opacity:.8;margin-bottom:10px;line-height:1.4', 'Скопируйте строки из Excel (Ctrl+C) и вставьте сюда (Ctrl+V).\nПорядок столбцов: Артикул | Название | Цвет | Размер | Ячейка | Остаток'));

    var sel = mk('select', 'width:100%;padding:9px;border-radius:10px;margin-bottom:10px;background:#0f172a;color:#fff;border:1px solid #475569');
    window.C.forEach(function(cl) { sel.add(new Option('Клиент: ' + cl.company_name, cl.id)); });

    var ta = mk('textarea', 'width:100%;box-sizing:border-box;padding:10px;border-radius:10px;background:#0f172a;color:#fff;border:1px solid #475569;font-family:monospace;font-size:12px;margin-bottom:12px');
    ta.rows = 7;
    ta.placeholder = 'Пример:\nTSH-01\tФутболка оверсайз\tЧёрный\tL\tА-01\t50\nTSH-02\tФутболка оверсайз\tБелый\tM\tА-02\t35';

    var goBtn = mk('button', 'width:100%;padding:11px;background:#059669;color:#fff;border:none;border-radius:10px;font-weight:700;cursor:pointer;margin-bottom:8px', '🚀 Загрузить все товары на склад');
    goBtn.onclick = function() {
      var lines = ta.value.trim().split(/\r?\n/).filter(function(l) { return l.trim(); });
      if (!lines.length) return alert('Вставьте хотя бы одну строку с товаром!');
      var rows = [];
      lines.forEach(function(line) {
        var sep = line.indexOf('\t') !== -1 ? '\t' : ';';
        var p = line.split(sep);
        if (!p[0] && !p[1]) return;
        rows.push({
          client_id: sel.value,
          article: (p[0] || '-').trim(),
          name: (p[1] || 'Товар').trim(),
          color: (p[2] || '').trim(),
          size: (p[3] || '').trim(),
          location: (p[4] || '').trim(),
          quantity: parseInt((p[5] || '0').replace(/\D/g, '')) || 0
        });
      });
      if (!rows.length) return alert('Не удалось распознать строки.');
      goBtn.textContent = '⏳ Загружаем ' + rows.length + ' позиций...'; goBtn.disabled = true;
      q('/rest/v1/products', 'POST', rows, function(e) {
        if (e) { goBtn.disabled = false; goBtn.textContent = '🚀 Загрузить все товары на склад'; return alert('Ошибка импорта: ' + e); }
        q('/rest/v1/history', 'POST', { client_id: sel.value, product_info: 'Массовый импорт', action: 'Загружено позиций: ' + rows.length + ' шт.' }, function() {});
        bg.remove();
        alert('✅ Успешно загружено товаров: ' + rows.length + ' шт.!');
        boot();
      });
    };

    var cl = mk('button', 'width:100%;padding:8px;background:transparent;color:#94a3b8;border:none;cursor:pointer', 'Отмена');
    cl.onclick = function() { bg.remove(); };
    box.append(sel, ta, goBtn, cl); bg.appendChild(box); document.body.appendChild(bg);
  }

  setInterval(function() {
    if (typeof P === 'undefined' || !P || P.role !== 'admin') return;
    var tbl = document.querySelector('table'); if (!tbl) return;
    var searchInp = tbl.parentElement.querySelector('input');
    if (searchInp && !document.getElementById('wms-imp-btn')) {
      var ib = mk('button', 'background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#fff;border:none;padding:8px 13px;border-radius:10px;cursor:pointer;font-size:12.5px;margin-left:6px', '📤 Импорт из Excel');
      ib.id = 'wms-imp-btn';
      ib.onclick = openImport;
      searchInp.parentNode.insertBefore(ib, searchInp.nextSibling);
    }
  }, 500);
})();n;n(function() {
  var DEF_PRICE = [
    ['Забор груза (короб)', 150],
    ['Приёмка и пересчёт (шт)', 5],
    ['Проверка на брак (шт)', 10],
    ['Упаковка в БОПП-пакет (шт)', 18],
    ['Маркировка ЧЗ / WB (шт)', 7],
    ['Сборка и отгрузка короба', 120],
    ['Хранение (короб / сутки)', 35]
  ];

  function getPrices() {
    try {
      var saved = JSON.parse(localStorage.getItem('wms_prices') || 'null');
      return (saved && saved.length) ? saved : DEF_PRICE;
    } catch (e) { return DEF_PRICE; }
  }

  function mk(t, css, txt) {
    var e = document.createElement(t);
    if (css) e.style.cssText = css;
    if (txt !== undefined) e.textContent = txt;
    return e;
  }

  function openPriceEditor(onSave) {
    var bg = mk('div', 'position:fixed;inset:0;background:rgba(0,0,0,.75);z-index:100001;display:flex;align-items:center;justify-content:center;padding:16px');
    var box = mk('div', 'background:#1e293b;color:#fff;padding:20px;border-radius:14px;width:100%;max-width:420px;border:1px solid #475569');
    box.appendChild(mk('h3', 'margin:0 0 12px;font-size:16px', '⚙️ Прайс-лист услуг'));

    var listWrap = mk('div', 'display:flex;flex-direction:column;gap:8px;max-height:55vh;overflow-y:auto;margin-bottom:14px');
    var prices = getPrices().map(function(p) { return [p[0], p[1]]; });

    function renderRows() {
      listWrap.innerHTML = '';
      prices.forEach(function(item, idx) {
        var row = mk('div', 'display:flex;gap:6px;align-items:center');
        var nInp = mk('input', 'flex:1;padding:7px;border-radius:6px;border:1px solid #475569;background:#0f172a;color:#fff;font-size:12.5px');
        nInp.value = item[0];
        nInp.oninput = function() { prices[idx][0] = nInp.value; };
        var pInp = mk('input', 'width:75px;padding:7px;border-radius:6px;border:1px solid #475569;background:#0f172a;color:#fff;font-size:12.5px');
        pInp.type = 'number'; pInp.value = item[1];
        pInp.oninput = function() { prices[idx][1] = Number(pInp.value) || 0; };
        var del = mk('button', 'background:#dc2626;color:#fff;border:none;border-radius:6px;padding:7px 9px;cursor:pointer', '✕');
        del.onclick = function() { prices.splice(idx, 1); renderRows(); };
        row.append(nInp, pInp, del);
        listWrap.appendChild(row);
      });
    }
    renderRows();

    var addBtn = mk('button', 'width:100%;padding:8px;background:#334155;color:#fff;border:none;border-radius:8px;cursor:pointer;margin-bottom:10px;font-size:12.5px', '+ Добавить услугу');
    addBtn.onclick = function() { prices.push(['Новая услуга', 50]); renderRows(); };

    var saveBtn = mk('button', 'width:100%;padding:10px;background:#059669;color:#fff;border:none;border-radius:8px;font-weight:700;cursor:pointer;margin-bottom:6px', 'Сохранить прайс');
    saveBtn.onclick = function() {
      localStorage.setItem('wms_prices', JSON.stringify(prices));
      bg.remove();
      if (onSave) onSave();
    };
    var clBtn = mk('button', 'width:100%;padding:7px;background:transparent;color:#94a3b8;border:none;cursor:pointer', 'Отмена');
    clBtn.onclick = function() { bg.remove(); };

    box.append(listWrap, addBtn, saveBtn, clBtn);
    bg.appendChild(box);
    document.body.appendChild(bg);
  }

  function openBillingModal() {
    if (document.getElementById('wms-bill-modal') || typeof P === 'undefined' || !P) return;
    var adm = P.role === 'admin';
    var bg = mk('div', 'position:fixed;inset:0;background:rgba(0,0,0,.7);z-index:99995;display:flex;align-items:center;justify-content:center;padding:16px');
    bg.id = 'wms-bill-modal';
    var box = mk('div', 'background:#1e293b;color:#fff;padding:22px;border-radius:16px;width:100%;max-width:540px;border:1px solid #475569;box-shadow:0 20px 45px rgba(0,0,0,.5)');

    var top = mk('div', 'display:flex;justify-content:space-between;align-items:center;margin-bottom:10px');
    top.appendChild(mk('h3', 'margin:0;font-size:17px', '💰 Биллинг и взаиморасчёты'));
    if (adm) {
      var prBtn = mk('button', 'background:#0284c7;color:#fff;border:none;padding:6px 11px;border-radius:8px;cursor:pointer;font-size:12px;font-weight:600', '⚙️ Прайс-лист');
      prBtn.onclick = function() { openPriceEditor(fillServiceSelect); };
      top.appendChild(prBtn);
    }
    box.appendChild(top);

    var balEl = mk('div', 'font-size:14px;font-weight:700;margin-bottom:14px;color:#38bdf8', 'Долг бренда: 0 ₽');
    box.appendChild(balEl);

    var clSel = mk('select', 'padding:9px;border-radius:8px;border:1px solid #475569;background:#0f172a;color:#fff;font-size:13px;width:100%');
    var srvSel = mk('select', 'flex:1;padding:9px;border-radius:8px;border:1px solid #475569;background:#0f172a;color:#fff;font-size:13px');

    function fillServiceSelect() {
      srvSel.innerHTML = '';
      getPrices().forEach(function(item) {
        srvSel.add(new Option(item[0] + ' — ' + item[1] + ' ₽', item[1]));
      });
    }
    fillServiceSelect();

    var histWrap = mk('div', 'max-height:220px;overflow-y:auto;margin:14px 0;border-top:1px solid #334155;padding-top:10px');

    function loadHistory(cid) {
      if (!cid) return;
      histWrap.innerHTML = '<div style="opacity:.6;text-align:center;font-size:12.5px">Загрузка...</div>';
      q('/rest/v1/billing_ops?client_id=eq.' + cid + '&order=created_at.desc&limit=50', 'GET', null, function(err, rows) {
        if (err) {
          histWrap.innerHTML = '<div style="color:#f87171;font-size:12px">Ошибка базы: ' + err + '</div>';
          return;
        }
        histWrap.innerHTML = '';
        var debt = 0;
        (rows || []).forEach(function(r) {
          var amt = Number(r.amount) || 0;
          debt += (r.op_type === 'pay' ? -amt : amt);
        });
        balEl.textContent = 'Долг бренда: ' + debt.toLocaleString('ru-RU') + ' ₽';
        balEl.style.color = debt > 0 ? '#f87171' : '#34d399';

        if (!rows || !rows.length) {
          histWrap.appendChild(mk('div', 'opacity:.6;text-align:center;font-size:12.5px;padding:12px 0', 'Операций по бренду пока нет'));
          return;
        }

        rows.forEach(function(r) {
          var isPay = r.op_type === 'pay';
          var row = mk('div', 'display:flex;justify-content:space-between;align-items:center;padding:7px 8px;border-bottom:1px solid #33415566;font-size:12.5px');
          var left = mk('div', '');
          left.appendChild(mk('div', 'font-weight:600', (isPay ? '✅ Оплата: ' : '🧾 ') + r.title));
          left.appendChild(mk('div', 'font-size:11px;opacity:.65', new Date(r.created_at).toLocaleString('ru-RU')));
          var right = mk('div', 'display:flex;align-items:center;gap:8px');
          right.appendChild(mk('span', 'font-weight:700;color:' + (isPay ? '#34d399' : '#fbbf24'), (isPay ? '-' : '+') + r.amount + ' ₽'));
          if (adm) {
            var delB = mk('button', 'background:none;border:none;color:#f87171;cursor:pointer;font-size:12px', '🗑️');
            delB.onclick = function() {
              if (!confirm('Удалить запись?')) return;
              q('/rest/v1/billing_ops?id=eq.' + r.id, 'DELETE', null, function() { loadHistory(cid); });
            };
            right.appendChild(delB);
          }
          row.append(left, right);
          histWrap.appendChild(row);
        });
      });
    }

    if (adm) {
      var formBox = mk('div', 'display:flex;flex-direction:column;gap:8px;background:#0f172a88;padding:12px;border-radius:10px;border:1px solid #334155');
      var row1 = mk('div', 'display:grid;grid-template-columns:1fr 1fr;gap:8px');
      var typeSel = mk('select', 'padding:9px;border-radius:8px;border:1px solid #475569;background:#0f172a;color:#fff;font-size:13px');
      typeSel.add(new Option('➕ Списать за услугу', 'charge'));
      typeSel.add(new Option('💵 Принять оплату', 'pay'));
      row1.append(clSel, typeSel);

      var row2 = mk('div', 'display:flex;gap:8px');
      var qtyInp = mk('input', 'width:70px;padding:9px;border-radius:8px;border:1px solid #475569;background:#0f172a;color:#fff;font-size:13px');
      qtyInp.type = 'number'; qtyInp.min = '1'; qtyInp.value = '1';
      row2.append(srvSel, qtyInp);

      var row3 = mk('div', 'display:flex;gap:8px');
      var descInp = mk('input', 'flex:1;padding:9px;border-radius:8px;border:1px solid #475569;background:#0f172a;color:#fff;font-size:13px');
      var sumInp = mk('input', 'width:90px;padding:9px;border-radius:8px;border:1px solid #475569;background:#0f172a;color:#fff;font-size:13px;font-weight:700');
      sumInp.type = 'number';
      var goBtn = mk('button', 'padding:9px 14px;background:#059669;color:#fff;border:none;border-radius:8px;font-weight:700;cursor:pointer;font-size:13px', 'Провести');
      row3.append(descInp, sumInp, goBtn);

      function recalc() {
        var isPay = typeSel.value === 'pay';
        srvSel.style.display = isPay ? 'none' : 'block';
        qtyInp.style.display = isPay ? 'none' : 'block';
        if (isPay) {
          descInp.value = 'Оплата от клиента';
          if (!sumInp.value || sumInp.dataset.auto === '1') { sumInp.value = '1000'; sumInp.dataset.auto = '1'; }
        } else {
          var optText = srvSel.options[srvSel.selectedIndex] ? srvSel.options[srvSel.selectedIndex].text.split(' — ')[0] : 'Услуга';
          var qVal = Math.max(1, Number(qtyInp.value) || 1);
          descInp.value = optText + ' × ' + qVal;
          sumInp.value = (Number(srvSel.value) || 0) * qVal;
          sumInp.dataset.auto = '1';
        }
      }
      sumInp.oninput = function() { delete sumInp.dataset.auto; };
      typeSel.onchange = recalc;
      srvSel.onchange = recalc;
      qtyInp.oninput = recalc;
      recalc();

      goBtn.onclick = function(ev) {
        ev.preventDefault();
        var cid = clSel.value;
        var amt = Number(sumInp.value) || 0;
        var title = descInp.value.trim() || 'Операция';
        if (!cid) { alert('Выберите клиента в выпадающем списке!'); return; }
if (amt <= 0) { alert('Укажите сумму больше 0 ₽!'); return; }
goBtn.disabled = true;
goBtn.textContent = '...';
q('/rest/v1/billing_ops', 'POST', {
client_id: cid,
op_type: typeSel.value,
title: title,
amount: amt
}, function(err) {
goBtn.disabled = false;
goBtn.textContent = 'Провести';
if (err) {
alert('Ошибка сохранения операции: ' + err);
} else {
loadHistory(cid);
}
});
};
formBox.append(row1, row2, row3);
box.appendChild(formBox);
q('/rest/v1/profiles?role=in.(client,blocked)&select=id,company_name', 'GET', null, function(e, d) {
if (e || !d || !d.length) return;
clSel.innerHTML = '';
d.forEach(function(c) { clSel.add(new Option(c.company_name, c.id)); });
clSel.onchange = function() { loadHistory(clSel.value); };
loadHistory(clSel.value);
});
} else {
loadHistory(I);
}
box.appendChild(histWrap);
var clBtn = mk('button', 'width:100%;padding:11px;background:#4f46e5;color:#fff;border:none;border-radius:10px;font-weight:700;cursor:pointer;font-size:13.5px', 'Закрыть');
clBtn.onclick = function() { bg.remove(); };
box.appendChild(clBtn);
bg.appendChild(box);
document.body.appendChild(bg);
}
function injectBillingBtn() {
if (typeof P === 'undefined' || !P) return;
var hd = document.querySelector('body>div:first-child>div');
if (!hd) return;
Array.from(hd.querySelectorAll('button')).forEach(function(b) {
if (b.textContent && b.textContent.indexOf('Биллинг') !== -1 && b.id !== 'wms-bill-btn') {
b.remove();
}
});
if (document.getElementById('wms-bill-btn')) return;
var btn = mk('button', 'background:#d97706;color:#fff;border:none;padding:7px 12px;border-radius:8px;cursor:pointer;font-size:13px;font-weight:600', '💰 Биллинг');
btn.id = 'wms-bill-btn';
btn.onclick = openBillingModal;
hd.insertBefore(btn, hd.firstChild);
}
setInterval(injectBillingBtn, 800);
})();n;n