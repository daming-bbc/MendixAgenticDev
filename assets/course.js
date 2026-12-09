(function () {
  const C = window.COURSE;
  const lessons = [];
  C.sections.forEach((s, si) => s.lessons.forEach(l => lessons.push({ ...l, section: s, si })));
  const KEY = "icx-agentic-progress";
  const done = new Set(JSON.parse(localStorage.getItem(KEY) || "[]"));
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const bi = o => typeof o === "string" ? o : o.zh;

  $("#menuBtn").onclick = () => document.body.classList.toggle("collapsed");

  $("#sbTitle").innerHTML = `${C.title}<br><span style="font-weight:600;font-size:15px">${C.subtitle}</span>`;

  function renderToc(activeId) {
    let h = "", n = 0;
    C.sections.forEach(s => {
      h += `<div class="toc-sec">${s.name.zh}</div>`;
      s.lessons.forEach(l => {
        n++;
        h += `<div class="toc-item ${l.id === activeId ? "active" : ""} ${done.has(l.id) ? "done" : ""}" data-id="${l.id}"><span class="dot">${done.has(l.id) ? "✓" : ""}</span><div>${l.title.zh}</div></div>`;
      });
    });
    $("#toc").innerHTML = h;
    document.querySelectorAll(".toc-item").forEach(e => e.onclick = () => go(e.dataset.id));
    const pct = Math.round(done.size / lessons.length * 100);
    $("#progressText").textContent = "已完成 " + pct + "%";
    $("#progressBar").style.width = pct + "%";
  }

  function block(b) {
    switch (b.t) {
      case "h": return `<h2>${b.zh}</h2>`;
      case "p": return `<p>${bi(b)}</p>`;
      case "steps": return `<ol class="steps">${b.items.map(i => `<li>${bi(i)}</li>`).join("")}</ol>`;
      case "check": return `<ul class="check">${b.items.map(i => `<li>${bi(i)}</li>`).join("")}</ul>`;
      case "tip": case "note": case "warn": return `<div class="callout ${b.t}">${bi(b)}</div>`;
      case "prompt": return promptBox(b.label, b.zh || b.en || b.text);
      case "code": return `<div class="codeb"><div class="ph"><span>${esc(b.lang)}</span><button class="copy" data-copy="${encodeURIComponent(b.text)}">复制</button></div><pre>${esc(b.text)}</pre></div>`;
      case "letter": return `<div class="letter">${b.zh}</div>`;
      case "cards": return `<div class="cards">${b.items.map(i => `<div class="card"><div class="ic">${i.icon}</div><div>${bi(i)}</div></div>`).join("")}</div>`;
      case "table": return `<table class="t"><thead><tr>${b.head.map(c => `<th>${typeof c === "string" ? c : c.zh}</th>`).join("")}</tr></thead><tbody>${b.rows.map(r => `<tr>${r.map(c => `<td>${bi(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
      case "flow": return `<div class="flow">${b.items.map(i => `<div class="node">${bi(i)}</div>`).join("")}</div>`;
      case "download": return `<a class="dl" href="${b.file}" target="_blank"><span class="ic">⬇</span><span>${bi(b)}</span></a>`;
      case "accordion": return `<div class="acc">${b.items.map(i => `<details><summary><span>${bi(i.title)}</span></summary><div class="ab"><p>${bi(i)}</p>${i.prompt ? promptBox("起始提示词", typeof i.prompt === "string" ? i.prompt : (i.prompt.zh || i.prompt.en)) : ""}</div></details>`).join("")}</div>`;
      case "quiz": return `<div class="quiz"><div class="qt">知识检查</div><p><b>${bi(b.q)}</b></p>${b.options.map((o, k) => `<button class="opt" data-ok="${o.correct ? 1 : 0}">${bi(o)}</button>`).join("")}<div class="ex">${bi(b.explain)}</div></div>`;
    }
    return "";
  }
  const promptBox = (label, text) => `<div class="prompt"><div class="ph"><span><span class="tag">MAIA / AGENT 提示词</span> · ${esc(label)}</span><button class="copy" data-copy="${encodeURIComponent(text)}">复制</button></div><pre>${esc(text)}</pre></div>`;

  function wire() {
    document.querySelectorAll(".copy").forEach(b => b.onclick = () => {
      navigator.clipboard && navigator.clipboard.writeText(decodeURIComponent(b.dataset.copy));
      b.textContent = "已复制 ✓"; b.classList.add("done");
      setTimeout(() => { b.textContent = "复制"; b.classList.remove("done"); }, 1600);
    });
    document.querySelectorAll(".check li").forEach(li => li.onclick = () => li.classList.toggle("ok"));
    document.querySelectorAll(".quiz").forEach(q => q.querySelectorAll(".opt").forEach(o => o.onclick = () => {
      q.querySelectorAll(".opt").forEach(x => { if (x.dataset.ok === "1") x.classList.add("right"); });
      if (o.dataset.ok !== "1") o.classList.add("wrong");
      q.classList.add("answered");
    }));
  }

  function cover() {
    renderToc(null);
    $("#view").innerHTML = `<section class="cover"><div class="inner">
      <div class="kicker">MENDIX · SIEMENS · ICX EXPERIENCE</div>
      <h1>${C.title}</h1><h2>${C.subtitle} — <span>智能体驱动的端到端开发体验</span></h2>
      <p class="zh" style="color:#b8c7d6">加入 Lato Bicycles，在两小时内通过指挥 Maia 与您自带的 AI 智能体，在 Mendix 模型上端到端构建完整的售后服务台应用。</p>
      <div class="meta">${C.author} · 共 ${lessons.length} 课 · ${C.version}</div>
      <button class="btn" id="startBtn">开始学习</button>
      <div class="cover-toc">${C.sections.map(s => `<div><b>${s.name.zh}</b><br>${s.lessons.map(l => "· " + l.title.zh).join("<br>")}</div>`).join("")}</div>
    </div></section>`;
    $("#startBtn").onclick = () => go(lessons[0].id);
    $("#main").scrollTop = 0;
  }

  function go(id) {
    const i = lessons.findIndex(l => l.id === id);
    if (i < 0) return cover();
    const l = lessons[i];
    if (location.hash !== "#/" + id) history.replaceState(null, "", "#/" + id);
    renderToc(id);
    const next = lessons[i + 1];
    $("#view").innerHTML = `<header class="lhead"><div class="inner">
        <h1>${l.title.zh}</h1>
        <div class="meta"><span><span class="av">mx</span>${C.author}</span><span>第 ${i + 1} 课 / 共 ${lessons.length} 课</span>${l.minutes ? `<span>⏱ ${l.minutes} 分钟</span>` : ""}<span>${l.section.name.zh}</span></div>
      </div></header>
      <article class="lbody">${l.blocks.map(b => `<div class="blk">${block(b)}</div>`).join("")}
      <div class="nextwrap">${next ? `<div class="lbl">下一课：${next.title.zh}</div><button class="btn" id="nextBtn">继续</button>` : `<button class="btn" id="nextBtn">完成课程 🎉</button>`}</div></article>`;
    wire();
    $("#nextBtn").onclick = () => { done.add(l.id); localStorage.setItem(KEY, JSON.stringify([...done])); next ? go(next.id) : (renderToc(l.id)); };
    $("#main").scrollTop = 0;
  }

  const fromHash = () => { const id = location.hash.replace("#/", ""); id ? go(id) : cover(); };
  window.addEventListener("hashchange", fromHash);
  fromHash();
})();
