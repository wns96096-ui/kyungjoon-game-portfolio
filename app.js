(() => {
  'use strict';
  const data = window.PORTFOLIO;
  if (!data) return;
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const projectUrl = id => `?project=${encodeURIComponent(id)}`;
  const projectName = p => p.gameTitle ?? p.name;
  const find = id => data.projects.find(p => p.id === id);
  const mainProjects = ['pado', 'ft', 'kc'].map(find).filter(Boolean);

  /* ---------- 이메일 복사 ---------- */
  document.addEventListener('click', async event => {
    const button = event.target.closest('.copy-email');
    if (!button) return;
    const email = button.dataset.email;
    try { await navigator.clipboard.writeText(email); }
    catch {
      const field = document.createElement('textarea');
      field.value = email; document.body.append(field); field.select();
      document.execCommand('copy'); field.remove();
    }
    const label = button.querySelector('.copy-label');
    label.textContent = '복사됨 ✓';
    button.classList.add('copied');
    clearTimeout(button.copyTimer);
    button.copyTimer = setTimeout(() => { label.textContent = '복사'; button.classList.remove('copied'); }, 1800);
  });

  /* ---------- 홈: 프로젝트 목록 ---------- */
  const list = $('#project-list');
  if (list) list.innerHTML = mainProjects.map(p => `
    <a class="project-card" href="${projectUrl(p.id)}">
      <img src="${esc(p.gamePoster ?? p.cover)}" alt="" width="1280" height="720" loading="lazy">
      <div class="project-card-copy">
        <p class="project-card-kind"><b>${esc(p.number)}</b>${esc(p.kind)}</p>
        <h3>${esc(projectName(p))}</h3>
        <p class="project-card-meta">${esc(p.period)} · ${esc(p.team)}</p>
        <ul>${(p.homeRoles ?? p.roles.slice(0, 3)).map(r => `<li>${esc(r)}</li>`).join('')}</ul>
        <span class="project-card-more">자세히 보기 →</span>
      </div>
    </a>`).join('');

  /* ---------- 공용 렌더러 ---------- */
  const renderStill = item => `<button class="still" type="button" data-image="${esc(item.src)}" data-caption="${esc(item.label)}" aria-label="${esc(item.label)} 크게 보기"><img src="${esc(item.src)}" alt="${esc(item.label)}" loading="lazy"><span>${esc(item.label)}</span></button>`;

  function renderCode(code) {
    const file = code.url
      ? `<a href="${esc(code.url)}" target="_blank" rel="noopener noreferrer">${esc(code.file)} ↗</a>`
      : esc(code.file);
    const isDiff = /^[+-] /m.test(code.source);
    const body = isDiff
      ? code.source.split('\n').map(line => `<span class="${line.startsWith('+') ? 'add' : line.startsWith('-') ? 'del' : ''}">${esc(line)}</span>`).join('\n')
      : esc(code.source);
    return `<figure class="code">
      <figcaption>${file}</figcaption>
      <pre><code>${body}</code></pre>
    </figure>`;
  }

  function renderStoryFrame(frame) {
    return `<figure class="frame">
        <button type="button" class="zoom" data-image="${esc(frame.src)}" data-full-image data-caption="${esc(frame.title)} · ${esc(frame.caption)}" aria-label="${esc(frame.title)} 크게 보기">
          <img src="${esc(frame.thumbnail ?? frame.src)}" alt="${esc(frame.alt)}" loading="lazy" width="960" height="540">
        </button>
        <figcaption>${frame.scope ? `<small>${esc(frame.scope)}</small>` : ''}<strong>${esc(frame.title)}</strong><span>${esc(frame.caption)}</span></figcaption>
      </figure>`;
  }

  /* 영상 탭 */
  let currentProject = null, activeStream = null;
  function releaseStream() { if (activeStream) { activeStream.destroy(); activeStream = null; } }
  function renderMedia(index, shouldPlay = false) {
    const m = currentProject.media[index], stage = $('#detail-stage');
    projectPage.querySelectorAll('video').forEach(v => v.pause());
    releaseStream();
    if (m.image) {
      stage.innerHTML = `<button class="zoom" type="button" data-image="${esc(m.image)}" data-caption="${esc(m.label)}" data-full-image aria-label="${esc(m.label)} 크게 보기"><img src="${esc(m.image)}" alt="${esc(m.label)}"></button>`;
    } else {
      stage.innerHTML = `<video controls playsinline muted preload="metadata" ${m.poster ? `poster="${esc(m.poster)}"` : ''} aria-label="${esc(projectName(currentProject))} ${esc(m.label)}">이 브라우저는 영상 재생을 지원하지 않습니다.</video>`;
      const video = stage.querySelector('video');
      if (m.src.endsWith('.m3u8') && !video.canPlayType('application/vnd.apple.mpegurl') && window.Hls?.isSupported()) {
        activeStream = new window.Hls({maxBufferLength: 20, backBufferLength: 20});
        activeStream.loadSource(m.src); activeStream.attachMedia(video);
        if (shouldPlay) activeStream.on(window.Hls.Events.MANIFEST_PARSED, () => video.play().catch(() => {}));
      } else { video.src = m.src; if (shouldPlay) video.play().catch(() => {}); }
    }
    $('#detail-caption').innerHTML = `${m.scope ? `<b>${esc(m.scope)}</b>` : ''}${esc(m.caption)}${(m.links ?? []).map(l => ` <a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} ↗</a>`).join('')}`;
    const rejected = $('#media-rejected');
    if (rejected) rejected.innerHTML = m.rejected?.length ? renderRejectedClips(m.rejected) : '';
    projectPage.querySelectorAll('[data-media]').forEach(b => {
      const on = Number(b.dataset.media) === index;
      b.classList.toggle('active', on); b.setAttribute('aria-pressed', String(on));
    });
  }
  function renderMediaBlock(p) {
    const tabs = p.media.length > 1 ? `<div class="tabs" role="group" aria-label="영상 선택">${p.media.map((m, i) => (m.src || m.image) ? `<button type="button" data-media="${i}" aria-pressed="false">${esc(m.label)}</button>` : '').join('')}</div>` : '';
    return `${tabs}<div class="stage" id="detail-stage"></div><p class="caption" id="detail-caption"></p><div id="media-rejected"></div>`;
  }
  function renderRejectedClips(clips) {
    return `<details class="more">
      <summary>게임 적용을 보류한 투척 시안 ${clips.length}개 보기</summary>
      <div class="grid-2">${clips.map(c => `<figure class="frame"><video controls playsinline muted preload="none" src="${esc(c.src)}" poster="${esc(c.poster)}" aria-label="${esc(c.label)}"></video><figcaption><span>${esc(c.label)}</span></figcaption></figure>`).join('')}</div>
    </details>`;
  }

  /* UI 개편 비교 */
  function renderComparisonFrame(stage, side, id, hidden) {
    const label = side === 'before' ? '개편 전' : '개편 후';
    return `<figure class="cmp-frame" id="${esc(id)}" data-comparison-side="${side}"${hidden ? ' hidden' : ''}>
      <p class="cmp-meta"><b>${label}</b> ${esc(stage.date)}</p>
      <button class="zoom" type="button" data-image="${esc(stage.image)}" data-caption="${label} · ${esc(stage.title)} · ${esc(stage.alt)}" data-full-image aria-label="${label} · ${esc(stage.title)} 크게 보기">
        <img src="${esc(stage.thumbnail ?? stage.image)}" alt="${esc(stage.previewAlt ?? stage.alt)}" loading="lazy" width="960" height="540">
      </button>
      <figcaption><strong>${esc(stage.title)}</strong><span>${esc(stage.body)}</span></figcaption>
    </figure>`;
  }
  function renderComparison(item) {
    const beforeId = i => `compare-${item.id}-before-${i}`;
    const options = item.before.length > 1 ? `<div class="cmp-options" role="group" aria-label="개편 전 화면 선택"><span>이전 화면</span>${item.before.map((s, i) => `<button type="button" data-before-option aria-controls="${esc(beforeId(i))}" aria-pressed="${i === 0}">${esc(s.option ?? s.title)}</button>`).join('')}</div>` : '';
    return `<p class="case-lead">${esc(item.body)}</p>${options}
      <div class="cmp-gallery">
        ${item.before.map((s, i) => renderComparisonFrame(s, 'before', beforeId(i), i !== 0)).join('')}
        ${renderComparisonFrame(item.after, 'after', `compare-${item.id}-after`, false)}
      </div>${item.inPlay ? `<div class="in-play">${renderStoryFrame(item.inPlay)}</div>` : ''}`;
  }
  function selectBeforeOption(selected) {
    for (const option of selected.parentElement.querySelectorAll('[data-before-option]')) {
      const on = option === selected;
      option.setAttribute('aria-pressed', String(on));
      document.getElementById(option.getAttribute('aria-controls')).hidden = !on;
    }
  }

  /* ---------- 팀 프로젝트 페이지 (PDF 형식) ---------- */
  const OWNER = {me: '주로 구현', part: '일부 구현', team: '팀원 구현'};

  function sectionHead(eyebrow, title, lead) {
    return `<p class="eyebrow">${esc(eyebrow)}</p><h2 class="sec-title">${esc(title)}</h2>${lead ? `<p class="sec-lead">${esc(lead)}</p>` : ''}`;
  }

  function renderCover(p) {
    return `<header class="cover">
      <div class="cover-inner wrap">
        <a class="cover-back" href="./#work">← 프로젝트 목록</a>
        <div class="cover-top">
          <div class="cover-copy">
            <p class="cover-num"><span>${esc(p.number)}</span></p>
            <p class="cover-kind">${esc(p.kind)}</p>
            <h1 id="project-title">${esc(projectName(p))}</h1>
            <p class="cover-intro">${esc(p.intro)}</p>
            <a class="cover-btn" href="#video">▶ 시연 영상</a>
          </div>
          <img class="cover-img" src="${esc(p.cover)}" alt="" width="1280" height="720">
        </div>
        <div class="cover-facts">
          <dl>
            <div><dt>기간</dt><dd>${esc(p.period)}</dd></div>
            <div><dt>팀 구성</dt><dd>${esc(p.team)}</dd></div>
            <div><dt>개발 환경</dt><dd>${esc(p.env)}</dd></div>
          </dl>
          <div class="cover-roles"><p>담당 역할</p><ul>${p.roles.map(r => `<li>${esc(r)}</li>`).join('')}</ul></div>
        </div>
        ${p.stats?.length ? `<div class="cover-stats">${p.stats.map(s => {
          const inner = `<strong>${esc(s.value)}</strong><span>${esc(s.label)}</span>`;
          return s.href ? `<a href="${esc(s.href)}">${inner}</a>` : `<div>${inner}</div>`;
        }).join('')}</div>` : ''}
      </div>
    </header>`;
  }

  function renderArchitecture(a) {
    const title = id => a.nodes.find(n => n.id === id)?.title ?? id;
    const rows = Math.max(...a.nodes.map(n => n.row ?? 1));
    return `<section class="sec wrap" id="architecture">
      ${sectionHead('Architecture', a.title, a.lead)}
      <div class="arch">
        <ol class="arch-notes">${a.notes.map(n => `<li>
          <h3>${esc(n.title)}</h3>
          <p><b>문제</b>${esc(n.problem)}</p>
          <p><b>해결</b>${esc(n.solution)}</p>
        </li>`).join('')}</ol>
        <div class="arch-board">
          <div class="arch-grid" style="--rows:${rows}">
            ${a.nodes.map(n => `<div class="node node-${n.owner}" data-node="${esc(n.id)}" style="grid-column:${n.col};grid-row:${n.row}">
              <small class="node-tab">${esc(n.cls)}</small><strong>${esc(n.title)}</strong><span>${esc(n.desc)}</span>
              <em class="visually-hidden">${OWNER[n.owner]}</em>
            </div>`).join('')}
            <svg class="arch-lines" aria-hidden="true"></svg>
            ${(a.edges ?? []).map((e, i) => `<span class="arch-label" data-edge="${i}">${esc(e.label)}</span>`).join('')}
          </div>
          ${a.edges?.length ? `<ul class="arch-links">${a.edges.map(e => `<li><b>${esc(title(e.from))}</b> → <b>${esc(title(e.to))}</b><span>${esc(e.label)}</span></li>`).join('')}</ul>` : ''}
          <p class="legend"><span class="lg lg-me"></span>주로 구현 ${a.nodes.some(n => n.owner === 'part') ? '<span class="lg lg-part"></span>일부 구현 ' : ''}<span class="lg lg-team"></span>팀원 구현</p>
          <p class="arch-foot">${esc(a.foot ?? '커밋 기록 기준으로 구분했습니다. 구현에는 AI 코딩 도구를 활용했고, 구조 설계와 규칙 결정, 실제 동작·성능 검증을 직접 맡았습니다.')}</p>
        </div>
      </div>
    </section>`;
  }

  /* 구조도 화살표: 노드의 실제 위치를 읽어 점선과 라벨을 그린다 */
  function drawArchitecture(a) {
    const grid = projectPage.querySelector('.arch-grid');
    const svg = grid?.querySelector('.arch-lines');
    if (!grid || !svg || !a.edges?.length) return;
    const box = grid.getBoundingClientRect();
    const rect = id => {
      const r = grid.querySelector(`[data-node="${id}"]`)?.getBoundingClientRect();
      return r && {l: r.left - box.left, r: r.right - box.left, t: r.top - box.top, b: r.bottom - box.top, cx: (r.left + r.right) / 2 - box.left, cy: (r.top + r.bottom) / 2 - box.top};
    };
    svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
    let out = '<defs><marker id="arch-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto-start-reverse"><path d="M1 1 9 5 1 9" fill="none" stroke="#111" stroke-width="1.6"/></marker></defs>';
    a.edges.forEach((e, i) => {
      const f = rect(e.from), t = rect(e.to);
      if (!f || !t) return;
      let x1, y1, x2, y2;
      if (t.l >= f.r) { x1 = f.r; x2 = t.l; y1 = y2 = Math.max(f.t, t.t) + Math.min(f.b - f.t, t.b - t.t) / 2; if (f.b < t.t || t.b < f.t) { y1 = f.cy; y2 = t.cy; } }
      else if (f.l >= t.r) { x1 = f.l; x2 = t.r; y1 = y2 = Math.max(f.t, t.t) + Math.min(f.b - f.t, t.b - t.t) / 2; if (f.b < t.t || t.b < f.t) { y1 = f.cy; y2 = t.cy; } }
      else if (t.t >= f.b) { y1 = f.b; y2 = t.t; x1 = x2 = (Math.max(f.l, t.l) + Math.min(f.r, t.r)) / 2; }
      else { y1 = f.t; y2 = t.b; x1 = x2 = (Math.max(f.l, t.l) + Math.min(f.r, t.r)) / 2; }
      out += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#arch-arrow)"${e.both ? ' marker-start="url(#arch-arrow)"' : ''}/>`;
      const label = grid.querySelector(`[data-edge="${i}"]`);
      if (label) { label.style.left = `${(x1 + x2) / 2}px`; label.style.top = `${(y1 + y2) / 2}px`; }
    });
    svg.innerHTML = out;
  }

  function openFold(target) {
    const fold = target?.querySelector(':scope > details.fold');
    if (fold) fold.open = true;
  }
  addEventListener('hashchange', () => openFold(document.getElementById(decodeURIComponent(location.hash.slice(1)))));

  function zoomImage(im) {
    return `<button class="zoom feature-img" type="button" data-image="${esc(im.src)}" data-caption="${esc(im.alt)}" aria-label="화면 크게 보기"><img src="${esc(im.src)}" alt="${esc(im.alt)}" loading="lazy" width="960" height="540"></button>`;
  }

  /* 기능: 한 줄 요약·결과·대표 화면을 먼저 보여 주고, 목표·설계·코드는 펼쳐 본다 */
  function renderFeature(f, i) {
    const images = [...(f.image ? [f.image] : []), ...(f.images ?? [])];
    const videos = [...(f.video ? [f.video] : []), ...(f.videos ?? [])];
    const videoFigure = v => `<figure class="feature-video"><video controls muted loop playsinline preload="metadata"${v.poster ? ` poster="${esc(v.poster)}"` : ''} src="${esc(v.src)}" aria-label="${esc(v.alt ?? '')}"></video>${v.caption ? `<figcaption>${esc(v.caption)}</figcaption>` : ''}</figure>`;
    const lead = videos.length ? videoFigure(videos[0])
      : images.length ? zoomImage(images[0])
      : f.code ? `<div class="code-peek">${renderCode(f.code)}</div>` : '';
    const rest = videos.length ? images : images.slice(1);
    const restVideos = videos.slice(1);
    const codeInDetail = f.code && (videos.length || images.length);
    return `<article class="feature" id="feature-${esc(f.id)}">
      <div class="feature-top${lead ? '' : ' feature-solo'}">
        <div class="feature-text">
          <p class="feature-num">Feature ${String(i + 1).padStart(2, '0')}</p>
          <h3>${esc(f.title)}</h3>
          ${f.summary ? `<p class="feature-sum">${esc(f.summary)}</p>` : ''}
          <p class="feature-result"><b>결과</b>${esc(f.result)}</p>
          ${f.links?.length ? `<p class="feature-links">${f.links.map(l => l.internal ? `<a href="${esc(l.url)}">${esc(l.label)} →</a>` : `<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">▶ ${esc(l.label)} ↗</a>`).join('')}</p>` : ''}
        </div>
        ${lead ? `<div class="feature-visual">${lead}</div>` : ''}
      </div>
      <details class="fold">
        <summary><span>목표와 설계${codeInDetail ? ', 코드' : ''}${restVideos.length ? ', 다른 영상' : ''} 자세히 보기</span></summary>
        <div class="fold-body">
          <div class="steps">
            <div class="step"><h4><span>01</span>목표</h4><p>${esc(f.goal)}</p></div>
            <div class="step"><h4><span>02</span>설계 · 구현</h4><p>${esc(f.design)}</p></div>
          </div>
          ${codeInDetail ? renderCode(f.code) : ''}
          ${restVideos.length ? `<div class="fold-images">${restVideos.map(videoFigure).join('')}</div>` : ''}
          ${rest.length ? `<div class="fold-images">${rest.map(zoomImage).join('')}</div>` : ''}
        </div>
      </details>
    </article>`;
  }

  function renderTrouble(t, i) {
    const d = t.details;
    return `<article class="trouble" id="trouble-${esc(t.id)}">
      <div class="trouble-head">
        <p class="feature-num">Case ${String(i + 1).padStart(2, '0')}</p>
        <h3>${esc(t.title)}</h3>
        ${t.metric ? `<p class="metric"><strong>${esc(t.metric)}</strong><span>${esc(t.metricLabel)}</span></p>` : ''}
      </div>
      <dl class="trouble-grid">
        <div><dt>문제</dt><dd>${esc(t.problem)}</dd></div>
        <div><dt>결과</dt><dd>${esc(t.result)}</dd></div>
      </dl>
      <details class="fold">
        <summary><span>원인과 해결${t.code ? ', 코드' : ''} 자세히 보기</span></summary>
        <div class="fold-body">
          <dl class="trouble-grid trouble-detail">
            <div><dt>원인</dt><dd>${esc(t.cause)}</dd></div>
            <div><dt>해결</dt><dd>${esc(t.fix)}</dd></div>
          </dl>
          ${t.code ? renderCode(t.code) : ''}
          ${d ? `<div class="measure"><h4>측정 조건과 검증 화면</h4>
            <p>${esc(d.conditions)}</p>
            <div class="table-scroll"><table>
              <caption>${esc(d.caption)}</caption>
              <thead><tr>${d.head.map(h => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead>
              <tbody>${d.rows.map(r => `<tr>${r.map((v, k) => k === 0 ? `<th scope="row">${esc(v)}</th>` : `<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody>
            </table></div>
            <div class="grid-3">${d.images.map(renderStill).join('')}</div>
          </div>` : ''}
        </div>
      </details>
    </article>`;
  }

  function renderRelated(ids) {
    return `<div class="related">${ids.map(find).map(p => `
      <a href="${projectUrl(p.id)}"><img src="${esc(p.poster)}" alt="" loading="lazy" width="320" height="180"><span><strong>${esc(p.name)}</strong><small>${esc(p.summary)}</small></span><b aria-hidden="true">→</b></a>`).join('')}</div>`;
  }

  function renderNext(p) {
    const idx = mainProjects.indexOf(p);
    const next = mainProjects[(idx + 1) % mainProjects.length];
    return `<nav class="next wrap" aria-label="다음 프로젝트"><a href="${projectUrl(next.id)}"><small>다음 프로젝트 ${esc(next.number)}</small><strong>${esc(projectName(next))}</strong><b aria-hidden="true">→</b></a></nav>`;
  }

  function renderMainProject(p) {
    const navItems = [['video', 'Video']];
    navItems.push(['architecture', 'Architecture']);
    if (p.uiEvolution) navItems.push(['ui-evolution', 'UI 개편']);
    navItems.push(['features', 'Features']);
    if (p.troubleshooting?.length) navItems.push(['troubleshooting', 'Troubleshooting']);
    if (p.more) navItems.push(['more', '그 밖의 작업']);
    if (p.planning) navItems.push(['planning', '기획']);
    navItems.push(['learnings', 'Learnings']);

    const ui = p.uiEvolution ? `<section class="sec wrap" id="ui-evolution">
      ${sectionHead('UI Redesign', '화면별 UI 개편 전후', p.uiEvolution.body)}
      <div class="cases">${p.uiEvolution.cases.map((c, i) => `<details class="case" id="case-${esc(c.id)}"${i === 0 ? ' open' : ''}>
        <summary><span class="case-label">${esc(c.label)}</span><span class="case-title">${esc(c.title)}</span></summary>
        <div class="case-body">${renderComparison(c)}</div>
      </details>`).join('')}</div>
    </section>` : '';

    const more = p.more ? `<section class="sec wrap" id="more">
      ${sectionHead('More', p.more.title, p.more.body)}
      <div class="more-grid">${p.more.groups.map(g => `<div class="more"><h3>${esc(g.title)}</h3><ul>${g.items.map(it => `<li>${esc(it)}</li>`).join('')}</ul></div>`).join('')}</div>
    </section>` : '';

    const planning = p.planning ? `<section class="sec wrap" id="planning">
      ${sectionHead('Planning', p.planning.title, p.planning.body)}
      ${p.planning.items ? `<div class="plan-grid">${p.planning.items.map(it => `<div class="plan"><h3>${esc(it.title)}</h3><p>${esc(it.body)}</p></div>`).join('')}</div>` : ''}
      ${p.planning.images ? `<div class="grid-2">${p.planning.images.map(renderStill).join('')}</div>` : ''}
    </section>` : '';

    projectPage.innerHTML = `
      ${renderCover(p)}
      <nav class="subnav" aria-label="프로젝트 섹션"><div class="wrap">${navItems.map(([id, label]) => `<a href="#${id}" data-target="${id}">${esc(label)}</a>`).join('')}</div></nav>
      <section class="sec wrap" id="video">
        ${sectionHead('Video', `${projectName(p)} 시연`)}
        ${renderMediaBlock(p)}
        ${p.gameShots ? `<div class="grid-${p.gameShots.frames.length === 2 ? 2 : 3} shots">${p.gameShots.frames.map(renderStoryFrame).join('')}</div>` : ''}
      </section>
      ${renderArchitecture(p.architecture)}
      ${ui}
      <section class="sec wrap" id="features">
        ${sectionHead('Features', '주요 구현')}
        <ol class="feature-index">${p.features.map(f => `<li><a href="#feature-${esc(f.id)}"><strong>${esc(f.title)}</strong>${f.summary ? `<span>${esc(f.summary)}</span>` : ''}</a></li>`).join('')}</ol>
        ${p.features.map(renderFeature).join('')}
      </section>
      ${p.troubleshooting?.length ? `<section class="sec wrap" id="troubleshooting">
        ${sectionHead('Troubleshooting', '문제 해결')}
        ${p.troubleshooting.map(renderTrouble).join('')}
      </section>` : ''}
      ${more}
      ${planning}
      <section class="sec wrap" id="learnings">
        ${sectionHead('Learnings', '배운 점')}
        <ol class="learn-grid">${p.learnings.map((l, i) => `<li><small>Learning ${String(i + 1).padStart(2, '0')}</small><p>${esc(l)}</p></li>`).join('')}</ol>
        ${p.retrospective ? `<p class="retro"><b>범위 회고</b>${esc(p.retrospective)}</p>` : ''}
        ${p.related?.length ? `<h3 class="related-title">관련 작업</h3>${renderRelated(p.related)}` : ''}
      </section>
      ${renderNext(p)}`;
    renderMedia(p.media.findIndex(m => m.src || m.image));
    watchSubnav();
    const redraw = () => drawArchitecture(p.architecture);
    redraw();
    addEventListener('resize', redraw);
    document.fonts?.ready.then(redraw);
    setTimeout(redraw, 600);
  }

  function watchSubnav() {
    const links = [...projectPage.querySelectorAll('.subnav a')];
    const targets = links.map(a => document.getElementById(a.dataset.target)).filter(Boolean);
    const update = () => {
      let current = targets[0]?.id;
      for (const t of targets) if (t.getBoundingClientRect().top < 160) current = t.id;
      for (const a of links) a.classList.toggle('active', a.dataset.target === current);
    };
    addEventListener('scroll', update, {passive: true});
    update();
  }

  /* ---------- 하위 작업 페이지 (가구·모션·아이콘 도구) ---------- */
  function renderSubProject(p) {
    const parent = p.parent ? find(p.parent) : null;
    const facts = p.facts?.length ? `<dl class="sub-facts">${p.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` : '';
    const imagesOnly = p.media.every(m => m.image);
    const mediaBlock = imagesOnly
      ? `<div class="grid-${p.media.length >= 3 ? 3 : 2}">${p.media.map(m => renderStoryFrame({src: m.image, title: m.label, scope: m.scope, alt: m.alt ?? m.label, caption: m.caption})).join('')}</div>`
      : renderMediaBlock(p);
    projectPage.innerHTML = `
      <div class="sub wrap">
        <a class="sub-back" href="${parent ? projectUrl(parent.id) : './#work'}">← ${parent ? esc(projectName(parent)) + '로 돌아가기' : '프로젝트 목록'}</a>
        <p class="eyebrow">${esc(p.kind)}${p.tag ? ` · ${esc(p.tag)}` : ''}</p>
        <h1 id="project-title" class="sub-title">${esc(projectName(p))}</h1>
        <p class="sec-lead">${esc(p.headline)}</p>
        <p class="sub-role"><b>역할</b>${esc(p.role)}</p>
        ${facts}
        <section class="sec-tight"><h2 class="sub-h">${esc(p.mediaTitle ?? '시연')}</h2>${mediaBlock}</section>
        ${p.visualStory ? `<section class="sec-tight"><h2 class="sub-h">${esc(p.visualStory.title)}</h2><div class="grid-${p.visualStory.frames.length >= 3 ? 3 : 2}">${p.visualStory.frames.map(renderStoryFrame).join('')}</div></section>` : ''}
        ${(p.sections ?? []).map((s, i) => `<section class="sec-tight sub-sec" id="project-section-${i + 1}">
          <h2 class="sub-h">${esc(s.title)}</h2>
          ${(typeof s.body === 'string' ? [s.body] : (s.body ?? [])).map(t => `<p>${esc(t)}</p>`).join('')}
          ${s.code ? `${s.code.note ? `<p>${esc(s.code.note)}</p>` : ''}${renderCode(s.code)}` : ''}
          ${s.links?.length ? `<p class="links">${s.links.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} ↗</a>`).join('')}</p>` : ''}
        </section>`).join('')}
      </div>`;
    if (!imagesOnly) renderMedia(p.media.findIndex(m => m.src));
  }

  /* ---------- 이미지 확대 ---------- */
  const projectPage = $('#project-page');
  const viewer = document.createElement('dialog');
  viewer.className = 'viewer';
  viewer.setAttribute('aria-label', '이미지 크게 보기');
  viewer.innerHTML = `<button class="viewer-close" type="button">닫기 ×</button>
    <div class="viewer-pair" role="group" aria-label="비교 화면" hidden><button type="button" data-viewer-side="before">개편 전</button><button type="button" data-viewer-side="after">개편 후</button></div>
    <img alt=""><p aria-live="polite"></p>`;
  document.body.append(viewer);
  const viewerPair = viewer.querySelector('.viewer-pair');
  let activeGallery = null;
  function displayImage(button) {
    viewer.querySelector('img').src = button.dataset.image;
    viewer.querySelector('img').alt = button.dataset.caption ?? '';
    viewer.querySelector('p').textContent = button.dataset.caption ?? '';
    const side = button.closest('.cmp-frame')?.dataset.comparisonSide;
    for (const t of viewerPair.querySelectorAll('[data-viewer-side]')) t.setAttribute('aria-pressed', String(t.dataset.viewerSide === side));
  }
  function openImage(button) {
    projectPage.querySelectorAll('video').forEach(v => v.pause());
    activeGallery = button.closest('.cmp-gallery');
    viewerPair.hidden = !activeGallery;
    displayImage(button);
    viewer.showModal();
  }
  viewerPair.addEventListener('click', e => {
    const t = e.target.closest('[data-viewer-side]');
    if (!t || !activeGallery) return;
    const frame = activeGallery.querySelector(`[data-comparison-side="${t.dataset.viewerSide}"]:not([hidden])`);
    displayImage(frame.querySelector('[data-image]'));
  });
  viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', e => { if (e.target === viewer) viewer.close(); });
  viewer.addEventListener('close', () => { activeGallery = null; });

  projectPage.addEventListener('click', e => {
    const before = e.target.closest('[data-before-option]');
    if (before) selectBeforeOption(before);
    const tab = e.target.closest('[data-media]');
    if (tab) renderMedia(Number(tab.dataset.media), true);
    const still = e.target.closest('[data-image]');
    if (still) openImage(still);
  });

  /* ---------- 라우팅 ---------- */
  const selected = find(new URLSearchParams(location.search).get('project'));
  if (selected) {
    $('#home-content').hidden = true;
    projectPage.hidden = false;
    document.body.classList.add('on-project');
    $('.skip-link').href = '#project-title';
    document.title = `${projectName(selected)} · 이경준 포트폴리오`;
    currentProject = selected;
    if (selected.architecture) renderMainProject(selected); else renderSubProject(selected);
    if (location.hash) requestAnimationFrame(() => {
      const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (target?.tagName === 'DETAILS') target.open = true;
      openFold(target);
      target?.scrollIntoView({behavior: 'instant'});
    });
  }
})();
