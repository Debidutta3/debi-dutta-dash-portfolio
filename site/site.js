(() => {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;
  const { profile, projects, certificates, skillGroups } = data;
  const esc = (value = '') => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const arrow = '<svg class="arrow-icon small" viewBox="0 0 20 20" aria-hidden="true"><path d="M4.5 15.5 15 5M6 5h9v9" /></svg>';
  const fullArrow = '<svg class="arrow-icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M4.5 15.5 15 5M6 5h9v9" /></svg>';
  const tagRow = items => `<div class="tag-row">${items.map(item => `<span>${esc(item)}</span>`).join('')}</div>`;

  function art(category) {
    if (category === 'ai') return `<div class="project-art ai"><div class="rag-diagram"><span class="rag-node source">MEDIA</span><i></i><span class="rag-node embed">BGE-M3</span><i></i><span class="rag-node store">CHROMA</span><i></i><span class="rag-node model">LLAMA</span></div></div>`;
    if (category === 'ml') return `<div class="project-art ml"><div class="prediction-art"><div class="pulse-ring"></div><div class="pulse-core">95<span>%</span></div><span class="chart-caption">CLASSIFIER / OUTPUT</span><div class="bar-set"><i></i><i></i><i></i><i></i><i></i></div></div></div>`;
    return `<div class="project-art research"><div class="research-art"><div class="wave wave-a"></div><div class="wave wave-b"></div><div class="wave wave-c"></div><span>CONFORMER / LID</span></div></div>`;
  }

  function projectCard(project) {
    return `<article class="project-card">
      <div class="project-card-top"><span class="project-no">${esc(project.number)} / 03</span><span class="project-kind">${esc(project.kind)}</span></div>
      ${art(project.category)}
      <div class="project-card-body"><div class="project-status"><span class="status-dot"></span>${esc(project.status)}</div>
        <h3>${esc(project.title)}</h3><p>${esc(project.summary)}</p>
        <div class="project-metric"><strong>${esc(project.metric)}</strong><span>${esc(project.metricLabel)}</span></div>
        <div class="project-card-actions"><a href="projects.html" class="card-text-link">Project details ${arrow}</a>${project.demo ? `<a class="live-link" href="${esc(project.demo)}" target="_blank" rel="noreferrer">LIVE DEMO ${arrow}</a>` : ''}</div>
      </div></article>`;
  }

  function projectDetail(project) {
    const links = `${project.repo ? `<a href="${esc(project.repo)}" target="_blank" rel="noreferrer">SOURCE CODE ${arrow}</a>` : ''}${project.demo ? `<a href="${esc(project.demo)}" target="_blank" rel="noreferrer">LIVE DEMO ${arrow}</a>` : ''}`;
    return `<article class="project-detail">
      <div class="detail-index"><span>${esc(project.number)}</span><span>${esc(project.kind)}</span></div>
      <div class="detail-main">
        <div class="detail-head"><div><div class="project-status"><span class="status-dot"></span>${esc(project.status)}</div><h2>${esc(project.title)}</h2></div><div class="detail-metric"><strong>${esc(project.metric)}</strong><span>${esc(project.metricLabel)}</span></div></div>
        <p class="detail-summary">${esc(project.summary)}</p>
        <div class="detail-approach"><span class="mini-label">APPROACH</span><p>${esc(project.approach)}</p></div>
        <div class="detail-bottom">${tagRow(project.stack)}<div class="detail-links">${links}</div></div>
        ${project.note ? `<p class="project-note">${esc(project.note)}</p>` : ''}
      </div></article>`;
  }

  const year = document.querySelectorAll('[data-year]');
  year.forEach(el => el.textContent = new Date().getFullYear());
  document.querySelectorAll('[data-email]').forEach(el => { el.textContent = profile.email; el.href = `mailto:${profile.email}`; });
  document.querySelectorAll('[data-github]').forEach(el => el.href = profile.github);
  document.querySelectorAll('[data-linkedin]').forEach(el => el.href = profile.linkedin);
  document.querySelectorAll('[data-publication]').forEach(el => el.href = profile.publication);

  const preview = document.querySelector('#project-preview');
  if (preview) preview.innerHTML = projects.slice(0, 2).map(projectCard).join('');
  const certificateList = document.querySelector('#certificate-list');
  if (certificateList) certificateList.innerHTML = certificates.map((cert, i) => `<a class="cert-item" href="${esc(cert.url)}" target="_blank" rel="noreferrer"><span class="cert-number">0${i + 1}</span><span class="cert-copy"><b>${esc(cert.name)}</b><small>${esc(cert.issuer)}</small></span>${fullArrow}</a>`).join('');
  const skillList = document.querySelector('#skill-groups');
  if (skillList) skillList.innerHTML = skillGroups.map((group, i) => `<div class="skill-group"><div class="skill-group-head"><span>0${i + 1}</span><b>${esc(group.title)}</b></div><div class="skill-pills">${group.items.map(item => `<span>${esc(item)}</span>`).join('')}</div></div>`).join('');

  const projectList = document.querySelector('#projects-list');
  if (projectList) {
    const filters = document.querySelectorAll('[data-filter]');
    const render = category => {
      const matches = category === 'all' ? projects : projects.filter(project => project.category === category);
      projectList.innerHTML = matches.map(projectDetail).join('');
    };
    filters.forEach(button => button.addEventListener('click', () => {
      filters.forEach(item => item.classList.toggle('selected', item === button));
      render(button.dataset.filter);
    }));
    render('all');
  }

  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (toggle && nav) toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  if (nav) nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));
})();
