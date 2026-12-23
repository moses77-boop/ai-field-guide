// ---------- Theme ----------
const themeBtn = document.getElementById('themeBtn');
themeBtn.addEventListener('click', () => {
  const r = document.documentElement;
  const current = r.getAttribute('data-theme') || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  r.setAttribute('data-theme', current === 'dark' ? 'light' : 'dark');
});

// ---------- Render: history ----------
const tl = document.getElementById('timeline');
history.forEach(([year, title, body], i) => {
  const li = document.createElement('li'); li.className = 'tl-item';
  const det = document.createElement('details');
  det.innerHTML = `<summary><span class="tl-year">${year}</span><span class="tl-title">${title}</span><span class="chev">›</span></summary><div class="tl-body">${body}</div>`;
  li.appendChild(det); tl.appendChild(li);
});

// ---------- Render: types ----------
const tList = document.getElementById('typesList');
types.forEach(t => {
  const det = document.createElement('details'); det.className = 'acc-group';
  det.innerHTML = `<summary><span class="acc-icon">${t.icon}</span>${t.title}<span class="acc-chev">+</span></summary><div class="acc-body">${t.body}</div>`;
  tList.appendChild(det);
});

// ---------- Render: tabs ----------
const tabDefs = [['programming','Programming'],['education','Learning'],['creative','Creative'],['research','Research']];
const tabsEl = document.getElementById('tabs'); const panelsEl = document.getElementById('tabPanels');
tabDefs.forEach(([key,label], i) => {
  const btn = document.createElement('button'); btn.className = 'tab-btn' + (i===0?' active':''); btn.textContent = label; btn.dataset.key = key;
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach(p=>p.classList.remove('active'));
    btn.classList.add('active'); document.getElementById('panel-'+key).classList.add('active');
  });
  tabsEl.appendChild(btn);

  const panel = document.createElement('div'); panel.className = 'tab-panel' + (i===0?' active':''); panel.id = 'panel-'+key;
  tools[key].forEach(([name, desc, tag]) => {
    panel.innerHTML += `<div class="tool-card"><h3>${name}</h3><p>${desc}</p><span class="tag">${tag}</span></div>`;
  });
  panelsEl.appendChild(panel);
});

// ---------- Render: glossary + filter ----------
const gGrid = document.getElementById('gGrid'); const gEmpty = document.getElementById('gEmpty');
glossary.sort((a,b)=>a[0].localeCompare(b[0])).forEach(([term, def]) => {
  const item = document.createElement('div'); item.className = 'g-item'; item.dataset.term = term.toLowerCase();
  item.innerHTML = `<dt>${term}</dt><dd>${def}</dd>`;
  gGrid.appendChild(item);
});
document.getElementById('gSearch').addEventListener('input', e => {
  const q = e.target.value.toLowerCase(); let visible = 0;
  document.querySelectorAll('.g-item').forEach(el => {
    const match = el.textContent.toLowerCase().includes(q);
    el.style.display = match ? '' : 'none'; if (match) visible++;
  });
  gEmpty.style.display = visible === 0 ? 'block' : 'none';
});