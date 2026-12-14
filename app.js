(() => {
  'use strict';
  const data=window.PORTFOLIO;
  if(!data) return;
  const $=s=>document.querySelector(s);
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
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
  const projectPage = $('#project-page');
  const projectUrl = id => `?project=${encodeURIComponent(id)}`;
  const projectName = project => project.gameTitle ?? project.name;

  const projectCards = projects => projects.map(project => `
    <a class="lead-project" id="work-${esc(project.id)}" href="${projectUrl(project.id)}">
      <img src="${esc(project.gamePoster ?? project.poster)}" width="1280" height="720" alt=""${project.personal ? ' loading="lazy"' : ''}>
      <div class="lead-project-copy">
        <p class="project-kind">${esc(project.kind)}${project.tag === '개발 중' ? ' · 개발 중' : ''}</p>
        <h3>${esc(projectName(project))}</h3>
        ${project.personal
          ? `<p class="lead-summary">${esc(project.summary)}</p>`
          : `<p class="lead-role"><span>내 역할</span>${esc(project.homeRole)}</p>`}
        ${project.cardStory ? `<p class="lead-story">${esc(project.cardStory)}</p>` : ''}
      </div>
    </a>`).join('');
  $('#project-grid').innerHTML = projectCards(data.projects.filter(project => project.overview && !project.personal && project.id !== 'pado'));
  $('#personal-project-grid').innerHTML = projectCards(data.projects.filter(project => project.personal));
  projectPage.addEventListener('click', event => {
    const beforeOption = event.target.closest('[data-before-option]');
    if (beforeOption) selectBeforeOption(beforeOption);
    const tab = event.target.closest('[data-media]');
    if (tab) renderMedia(Number(tab.dataset.media), true);
    const still = event.target.closest('[data-image]');
    if (still) openImage(still);
  });

  function selectBeforeOption(selectedOption) {
    const options = selectedOption.parentElement.querySelectorAll('[data-before-option]');
    for (const option of options) {
      const selected = option === selectedOption;
      option.setAttribute('aria-pressed', String(selected));
      document.getElementById(option.getAttribute('aria-controls')).hidden = !selected;
    }
  }

  let currentProject=null;
  let activeStream=null;
  function releaseStream(){if(activeStream){activeStream.destroy();activeStream=null;}}
  function renderMedia(index,shouldPlay=false){
    const m=currentProject.media[index],stage=$('#detail-stage');
    projectPage.querySelectorAll('video').forEach(video => video.pause());
    releaseStream();
    stage.classList.toggle('detail-stage-image', Boolean(m.image));
    if (m.image) {
      stage.innerHTML = `<button class="detail-image" type="button" data-image="${esc(m.image)}" data-caption="${esc(m.label)}" data-full-image aria-label="${esc(m.label)} 크게 보기"><img src="${esc(m.image)}" alt="${esc(m.label)}"></button>`;
    } else {
      stage.innerHTML=`<video controls playsinline muted preload="metadata" ${m.poster?`poster="${esc(m.poster)}"`:''} aria-label="${esc(projectName(currentProject))} ${esc(m.label)} 시연">이 브라우저는 영상 재생을 지원하지 않습니다.</video>`;
      const video=stage.querySelector('video');
      if(m.src.endsWith('.m3u8')&&!video.canPlayType('application/vnd.apple.mpegurl')&&window.Hls?.isSupported()){
        activeStream=new window.Hls({maxBufferLength:20,backBufferLength:20});
        activeStream.loadSource(m.src);activeStream.attachMedia(video);
        if(shouldPlay)activeStream.on(window.Hls.Events.MANIFEST_PARSED,()=>video.play().catch(()=>{}));
        activeStream.on(window.Hls.Events.ERROR,(_event,issue)=>{if(issue.fatal){$('#detail-caption').textContent='영상 연결을 확인해 주세요. 다른 시연 탭을 선택한 뒤 다시 재생할 수 있습니다.';}});
      }else{video.src=m.src;if(shouldPlay)video.play().catch(()=>{});}
    }
    $('#media-scope').textContent=m.scope||'';
    $('#media-scope').hidden=!m.scope;
    $('#detail-caption').textContent=m.caption;
    const links = $('#detail-media-links');
    links.innerHTML = (m.links ?? []).map(link =>
      `<a href="${esc(link.url)}" target="_blank" rel="noopener noreferrer">${esc(link.label)}</a>`
    ).join('');
    links.hidden = !m.links?.length;
    const rejected = $('#media-rejected');
    rejected.innerHTML = m.rejected?.length ? renderRejectedClips(m.rejected) : '';
    projectPage.querySelectorAll('.detail-tabs button').forEach(button => {
      const selected = Number(button.dataset.media) === index;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
  }
  function renderProjectSection(section, index) {
    const id = esc(section.id ?? `project-section-${index + 1}`);
    const paragraphs = typeof section.body === 'string' ? [section.body] : (section.body ?? []);
    return `<section class="project-section" aria-labelledby="${id}">
      <h2 id="${id}">${esc(section.title)}</h2>
      ${paragraphs.map(paragraph => `<p>${esc(paragraph)}</p>`).join('')}
      ${(section.items ?? []).map(item => `<div class="project-section-item"><h3>${esc(item.title)}</h3><p>${esc(item.body)}</p></div>`).join('')}
      ${section.troubleshooting ? renderTroubleshooting(section.troubleshooting) : ''}
      ${section.images?.length ? `<div class="still-grid ${section.layout === 'planning' ? 'planning-grid' : ''}">${section.images.map(renderStill).join('')}</div>` : ''}
      ${section.related?.length ? renderRelated(section.related) : ''}
      ${section.code ? renderCode(section.code) : ''}
      ${section.links?.length ? `<div class="project-section-links">${section.links.map(link =>
        `<a class="text-link" href="${esc(link.url)}" target="_blank" rel="noopener noreferrer">${esc(link.label)} <span aria-hidden="true">↗</span></a>`
      ).join('')}</div>` : ''}
    </section>`;
  }

  function renderCode(code) {
    return `<figure class="code-snippet">
      ${code.note ? `<p>${esc(code.note)}</p>` : ''}
      <figcaption><a href="${esc(code.url)}" target="_blank" rel="noopener noreferrer">${esc(code.file)} <span aria-hidden="true">↗</span></a></figcaption>
      <pre><code>${esc(code.source)}</code></pre>
    </figure>`;
  }

  function renderComparisonFrame(stage, side, id, hidden, format) {
    const label = side === 'before' ? '개편 전' : '개편 후';
    const previewHeight = {'4:3': 720, '2:1': 480, '68:55': 776}[format] ?? 540;
    return `<figure class="comparison-frame" id="${esc(id)}" data-comparison-side="${side}"${hidden ? ' hidden' : ''}>
      <div class="comparison-meta"><span class="comparison-label">${label}</span> <span class="comparison-date">${esc(stage.date)}</span></div>
      <button class="evolution-image" type="button" data-image="${esc(stage.image)}" data-full-alt="${esc(stage.alt)}" data-caption="${label} · ${esc(stage.title)} · ${esc(stage.alt)}" data-full-image aria-label="${label} · ${esc(stage.title)} 크게 보기">
        <img src="${esc(stage.thumbnail ?? stage.image)}" alt="${esc(stage.previewAlt ?? stage.alt)}" loading="lazy" width="960" height="${previewHeight}">
        <span aria-hidden="true">＋</span>
      </button>
      <figcaption><h4>${esc(stage.title)}</h4><p>${esc(stage.body)}</p></figcaption>
    </figure>`;
  }

  function renderComparison(item) {
    const beforeId = index => `compare-${item.id}-before-${index}`;
    const options = item.before.length > 1 ? `<div class="comparison-options" role="group" aria-label="개편 전 화면 선택">
      <span>비교할 이전 화면</span>
      ${item.before.map((stage, index) => `<button type="button" data-before-option aria-controls="${esc(beforeId(index))}" aria-pressed="${index === 0}">${esc(stage.option ?? stage.title)}</button>`).join('')}
    </div>` : '';
    return `<p>${esc(item.body)}</p>
      ${options}
      <div class="evolution-gallery"${item.format ? ` data-frame-format="${esc(item.format)}"` : ''}>
        ${item.before.map((stage, index) => renderComparisonFrame(stage, 'before', beforeId(index), index !== 0, item.format)).join('')}
        ${renderComparisonFrame(item.after, 'after', `compare-${item.id}-after`, false, item.format)}
      </div>${item.inPlay ? `<div class="in-play-example">${renderStoryFrame(item.inPlay)}</div>` : ''}`;
  }

  function renderUiEvolution(story) {
    return `<section class="ui-evolution" id="ui-evolution" aria-labelledby="ui-evolution-title">
      <h2 id="ui-evolution-title">${esc(story.title)}</h2>
      <p>${esc(story.body)}</p>
      ${story.cases.map((item, index) => `<details class="evolution-case" id="case-${esc(item.id)}"${index === 0 ? ' open' : ''}>
        <summary><h3><span class="screen-name">${esc(item.label)}</span> <span class="screen-change">${esc(item.title)}</span></h3></summary>
        <div class="case-body">${renderComparison(item)}</div>
      </details>`).join('')}
    </section>`;
  }

  function renderStoryFrame(frame) {
    return `<figure>
        <button type="button" class="evolution-image story-image" data-image="${esc(frame.src)}" data-full-image data-full-alt="${esc(frame.alt)}" data-caption="${esc(frame.title)} · ${esc(frame.caption)}" aria-label="${esc(frame.title)} 크게 보기">
          <img src="${esc(frame.thumbnail ?? frame.src)}" alt="${esc(frame.alt)}" loading="lazy" width="960" height="540">
          <span aria-hidden="true">＋</span>
        </button>
        <figcaption>${frame.scope ? `<small>${esc(frame.scope)}</small>` : ''}<h3>${esc(frame.title)}</h3><p>${esc(frame.caption)}</p></figcaption>
      </figure>`;
  }

  function renderVisualStory(story) {
    return `<section class="visual-story" aria-labelledby="visual-story-title">
      <h2 id="visual-story-title">${esc(story.title)}</h2>
      <div class="visual-story-grid">${story.frames.map(renderStoryFrame).join('')}</div>
    </section>`;
  }

  function renderVideoSection(p, title) {
    return `<section class="project-media" id="playthrough" aria-labelledby="project-section-0">
      <h2 id="project-section-0">${esc(title)}</h2>
      ${p.media.length > 1 ? `<div class="detail-tabs" role="group" aria-label="${esc(projectName(p))} 자료 선택">${p.media.map((m,i)=>(m.src||m.image)?`<button data-media="${i}" aria-pressed="false">${esc(m.label)}</button>`:'').join('')}</div>` : ''}
      <div class="detail-stage" id="detail-stage"></div><span class="media-scope" id="media-scope" hidden></span><p class="detail-caption" id="detail-caption"></p>
      <div class="detail-media-links" id="detail-media-links" role="group" aria-label="이 시연의 개발 기록" hidden></div>
      <div id="media-rejected"></div>
    </section>`;
  }

  function renderProject(p) {
    currentProject = p;
    const mediaTitle = p.mediaTitle ?? p.media[0].label;
    const imagesOnly = p.media.every(media => media.image);
    const leadMedia = imagesOnly ? renderVisualStory({
      title: mediaTitle,
      frames: p.media.map(media => ({src:media.image,title:media.label,scope:media.scope,alt:media.alt ?? media.label,caption:media.caption}))
    }) : renderVideoSection(p, mediaTitle);
    const facts = p.facts?.length ? `<dl class="project-specs" aria-label="개발 정보">${p.facts.map(([label, value]) => `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join('')}</dl>` : '';
    const introduction = p.personal
      ? `<p class="personal-overview">${esc(p.overview)}</p>`
      : p.overview
      ? `<div class="project-facts"><div><p><strong>게임 소개</strong>${esc(p.overview)}</p></div><div><p><strong>역할</strong>${esc(p.homeRole)}</p></div></div>`
      : `<p class="dialog-headline">${esc(p.headline)}</p><p class="dialog-role">${esc(p.role)}</p>`;
    const backHref = p.parent ? projectUrl(p.parent) : p.personal ? './#personal-projects' : './#work';
    const backLabel = p.parent ? `${projectName(data.projects.find(project => project.id === p.parent))}로 돌아가기` : p.personal ? '개인 프로젝트 목록' : '팀 프로젝트 목록';
    projectPage.innerHTML=`
      <a class="project-back" href="${backHref}">${esc(backLabel)}</a>
      <p class="dialog-kicker">${esc(p.kind)}${p.tag ? ` · ${esc(p.tag)}` : ''}</p>
      <h1 id="project-title">${esc(projectName(p))}</h1>
      ${p.highlights?.length ? `<nav class="project-highlights" aria-label="핵심 성과 바로가기">${p.highlights.map(h => `<a href="${esc(h.href)}"><strong>${esc(h.value)}</strong><span>${esc(h.label)}</span></a>`).join('')}</nav>` : ''}
      ${p.gameShots ? renderGameShots(p.gameShots) : ''}
      ${leadMedia}
      ${introduction}
      ${facts}
      ${(p.openingSections ?? []).map(renderProjectSection).join('')}
      ${p.visualStory ? renderVisualStory(p.visualStory) : ''}
      ${p.uiEvolution ? renderUiEvolution(p.uiEvolution) : ''}
      ${(p.sections ?? []).map(renderProjectSection).join('')}
      ${renderNextProject(p)}`;
    if (!imagesOnly) renderMedia(p.media.findIndex(media => media.src));
  }

  function renderGameShots(shots) {
    return `<section class="game-shots" aria-labelledby="game-shots-title">
      <h2 id="game-shots-title">${esc(shots.title)}</h2>
      <div class="game-shots-grid" data-count="${shots.frames.length}">${shots.frames.map(renderStoryFrame).join('')}</div>
    </section>`;
  }

  const projectOrder = ['pado', 'ft', 'kc', 'antique-counter', 'soldier-factory', 'chicken-company'];
  function renderNextProject(p) {
    const index = projectOrder.indexOf(p.id);
    if (index < 0) return '';
    const next = data.projects.find(project => project.id === projectOrder[(index + 1) % projectOrder.length]);
    return `<nav class="next-project" aria-label="다음 프로젝트">
      <a href="${projectUrl(next.id)}"><small>다음 프로젝트${next.personal ? ' · 개인' : ''}</small><strong>${esc(projectName(next))}</strong><span aria-hidden="true">→</span></a>
      <a class="next-home" href="./#work">전체 목록</a>
    </nav>`;
  }

  function renderRelated(ids) {
    const entries = ids.map(id => data.projects.find(project => project.id === id));
    return `<div class="related-projects"><div>${entries.map(project => `
      <a href="${projectUrl(project.id)}"><img src="${esc(project.poster)}" alt="" loading="lazy" width="320" height="180"><span><strong>${esc(project.name)}</strong><small>${esc(project.summary)}</small></span></a>
    `).join('')}</div></div>`;
  }

  function renderRejectedClips(clips) {
    return `<details class="rejected-clips">
      <summary>게임 적용을 보류한 투척 시안 ${clips.length}개 보기</summary>
      <p>두 투척 동작을 언리얼 에디터에서 비교한 뒤 게임 적용을 보류했습니다.</p>
      <div class="rejected-clips-grid">${clips.map(clip => `
        <figure>
          <video controls playsinline muted preload="none" src="${esc(clip.src)}" poster="${esc(clip.poster)}" aria-label="${esc(clip.label)}">브라우저가 영상을 지원하지 않습니다.</video>
          <figcaption>${esc(clip.label)}</figcaption>
        </figure>`).join('')}
      </div>
    </details>`;
  }
  function renderStill(item) {
    return `<button class="still" data-image="${esc(item.src)}" data-caption="${esc(item.label)}" aria-label="${esc(item.label)} 크게 보기"><img src="${esc(item.src)}" alt="${esc(item.label)}" loading="lazy"><span>${esc(item.label)}</span></button>`;
  }

  function renderTroubleshooting(t){
    const [investigation, change, verification] = t.steps;
    return `<div class="troubleshooting-section">
      <h3>${esc(t.title)}</h3>
      <p class="trouble-intro">${esc(t.intro)}</p>
      <p class="trouble-intro">${esc(change.body)}</p>
      <div class="trouble-metric"><strong>${esc(t.metric)}</strong><span>${esc(t.metricLabel)}</span></div>
      <details class="trouble-details">
        <summary>측정 조건과 검증 화면 보기</summary>
        <p>${esc(t.conditions)}</p>
        <p>${esc(investigation.body)}</p>
        <div class="trouble-chart">${renderStill(t.chart)}</div>
        <div class="trouble-table-scroll"><table>
          <caption>프레임당 대상 CPU 시간 · µs · 변경 전 → 후</caption>
          <thead><tr><th scope="col">상황</th><th scope="col">중앙값</th><th scope="col">P95</th></tr></thead>
          <tbody>${t.rows.map(row => `<tr>${row.map((v,i) => i===0 ? `<th scope="row">${esc(v)}</th>` : `<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody>
        </table></div>
        <p>${esc(t.scope)}</p>
        <p>${esc(verification.body)}</p>
        <p><strong>남은 확인 항목</strong><br>${esc(t.remaining)}</p>
        <div class="still-grid trouble-checks">${t.images.map(renderStill).join('')}</div>
      </details>
    </div>`;
  }
  const viewer = document.createElement('dialog');
  viewer.className = 'image-dialog';
  viewer.setAttribute('aria-label', '이미지 크게 보기');
  viewer.innerHTML = `<button class="viewer-close" type="button">닫기 ×</button>
    <div class="viewer-pair" role="group" aria-label="확대할 비교 화면" hidden>
      <button type="button" data-viewer-side="before">개편 전</button>
      <button type="button" data-viewer-side="after">개편 후</button>
    </div>
    <img alt=""><p aria-live="polite"></p><a class="image-original" target="_blank" rel="noopener" hidden>원본 이미지 열기</a>`;
  document.body.append(viewer);
  const viewerPair = viewer.querySelector('.viewer-pair');
  let activeGallery = null;

  function displayImage(button) {
    const {image, caption} = button.dataset;
    const preview = viewer.querySelector('img');
    preview.src = image;
    preview.alt = button.dataset.fullAlt ?? caption;
    viewer.querySelector('p').textContent = caption;
    const original = viewer.querySelector('.image-original');
    original.href = image;
    original.hidden = !button.hasAttribute('data-full-image');
    const side = button.closest('.comparison-frame')?.dataset.comparisonSide;
    for (const toggle of viewerPair.querySelectorAll('[data-viewer-side]')) {
      toggle.setAttribute('aria-pressed', String(toggle.dataset.viewerSide === side));
    }
  }

  function openImage(button) {
    projectPage.querySelectorAll('video').forEach(video => video.pause());
    activeGallery = button.closest('.evolution-gallery');
    viewerPair.hidden = !activeGallery;
    displayImage(button);
    viewer.showModal();
  }
  viewerPair.addEventListener('click', event => {
    const toggle = event.target.closest('[data-viewer-side]');
    if (!toggle || !activeGallery) return;
    const frame = activeGallery.querySelector(`[data-comparison-side="${toggle.dataset.viewerSide}"]:not([hidden])`);
    displayImage(frame.querySelector('[data-image]'));
  });
  viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
  viewer.addEventListener('close', () => { activeGallery = null; });

  const requestedId = new URLSearchParams(location.search).get('project');
  const selectedProject = data.projects.find(project => project.id === requestedId);
  if (selectedProject) {
    $('#home-content').hidden = true;
    projectPage.hidden = false;
    $('.skip-link').href = '#project-title';
    document.title = `${projectName(selectedProject)} · 이경준 포트폴리오`;
    renderProject(selectedProject);
    if (location.hash) requestAnimationFrame(() => document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({behavior:'instant'}));
  }
})();
