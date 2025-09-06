document.addEventListener('DOMContentLoaded', function () {
  const path = location.pathname || '';
  const isIndex = /index\.html$/.test(path) || path === '/' || path === '';
  const isDetail = /project-detail\.html$/.test(path);

  // Always try to set up SPA navigation if nav exists (more robust across hosts)
  try { setupSPANavigation(); } catch { /* no-op */ }

  if (isIndex) {
    initIndexPage();
  }
  if (isDetail) {
    initDetailPage();
  }
});

async function fetchJSON(path) {
  const res = await fetch(path);
  if (!res.ok) throw new Error('加载数据失败');
  return await res.json();
}

async function fetchMarkdown(path) {
  const res = await fetch(path);
  if (!res.ok) throw new Error('加载Markdown失败');
  return await res.text();
}

async function initIndexPage() {
  try {
    const data = await fetchJSON('content/main.json');
    // Normalize project ids and infer covers if not provided
    data.projects = (data.projects || []).map(p => {
      const normalizedId = (p.id || '').replace(/\s+/g, '-');
      const proj = { ...p, id: normalizedId || p.id };
      if (!proj.cover) {
        // Try jpg then png under assets/images/projects/<id>/cover.*
        proj.cover = `assets/images/projects/${proj.id}/cover.jpg`;
      }
      return proj;
    });
    populateHero(data.hero, data.socialLinks);
    populateProjects(data.projects);
    populateAbout(data.about);
    populateFooter(data.hero.name, data.socialLinks);
  } catch (e) {
    document.body.innerHTML = '<p style="color:red;text-align:center;">加载失败: ' + e.message + '</p>';
  }
}

async function initDetailPage() {
  try {
    const params = new URLSearchParams(location.search);
    const id = params.get('id');
    const data = await fetchJSON('content/main.json');
    const projects = (data.projects || []).map(p => ({
      ...p,
      id: (p.id || '').replace(/\s+/g, '-') || p.id,
      cover: p.cover || `assets/images/projects/${(p.id || '').replace(/\s+/g, '-')}/cover.jpg`
    }));
    const project = projects.find(p => p.id == id);
    if (project) {
      populateProjectDetails(project);
      populateFooter(data.hero.name, data.socialLinks);
    } else {
      document.querySelector('main').innerHTML = '<p style="color:red;text-align:center;padding:4rem;">项目未找到</p>';
    }
  } catch (e) {
    document.body.innerHTML = '<p style="color:red;text-align:center;">加载失败: ' + e.message + '</p>';
  }
}

function setupSPANavigation() {
  const navProjects = document.getElementById('nav-projects');
  const navAbout = document.getElementById('nav-about');
  const navResume = document.getElementById('nav-resume');
  
  navProjects.addEventListener('click', function(e) {
    e.preventDefault();
    showSection('spa-projects');
    setActiveNav('nav-projects');
  });
  
  navAbout.addEventListener('click', function(e) {
    e.preventDefault();
    showSection('spa-about');
    setActiveNav('nav-about');
  });
  
  navResume.addEventListener('click', function(e) {
    e.preventDefault();
    showSection('spa-resume');
    setActiveNav('nav-resume');
  });
}

function showSection(sectionId) {
  // 隐藏所有section
  document.querySelectorAll('.spa-section').forEach(section => {
    section.classList.remove('active');
  });
  
  // 显示目标section
  const targetSection = document.getElementById(sectionId);
  if (targetSection) {
    targetSection.classList.add('active');
  }
}

function setActiveNav(activeNavId) {
  // 移除所有导航链接的active状态
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
  });
  
  // 设置当前导航链接为active
  const activeNav = document.getElementById(activeNavId);
  if (activeNav) {
    activeNav.classList.add('active');
  }
}

function populateHero(hero, socialLinks) {
  const avatarEl = document.getElementById('hero-avatar');
  if (avatarEl && hero.avatar) {
  avatarEl.src = hero.avatar;
  avatarEl.onerror = () => { avatarEl.src = 'assets/images/common/avatar-120.svg'; };
  }
  
  const nameEl = document.getElementById('hero-name');
  if (nameEl) {
    nameEl.textContent = hero.name;
  }
  
  const taglineEl = document.getElementById('hero-tagline');
  if (taglineEl) {
    taglineEl.textContent = hero.tagline;
  }
  
  const socialsEl = document.getElementById('hero-socials');
  if (socialsEl) {
    const links = Array.isArray(socialLinks) ? socialLinks : [];
    socialsEl.innerHTML = links.map(s =>
      `<a href="${s.url}" target="_blank">${s.name}</a>`
    ).join('');
  }
}

function populateProjects(projects) {
  const container = document.getElementById('project-cards-container');
  if (!container) return;
  
  container.innerHTML = '';
  (projects || []).forEach(project => {
    const card = document.createElement('a');
    card.className = 'project-card';
    card.href = `project-detail.html?id=${project.id}`;
    
    card.innerHTML = `
      <div class="project-card-image">
  <img src="${project.cover}" alt="${project.title}" onerror="this.onerror=null;this.src='assets/images/common/placeholder-400x200.svg';" />
      </div>
      <div class="project-card-content">
        <h3 class="project-card-title">${project.title}</h3>
        <p class="project-card-summary">${project.summary}</p>
        <div class="tags">
          ${(Array.isArray(project.skills) ? project.skills : []).map(skill => createTagElement(skill, 'skill')).join('')}
          ${(Array.isArray(project.metaTags) ? project.metaTags : []).map(tag => createTagElement(tag, 'meta')).join('')}
        </div>
      </div>
    `;
    
    container.appendChild(card);
  });
}

async function populateAbout(about) {
  const aboutDiv = document.getElementById('about-content');
  if (!aboutDiv) return;
  
  try {
    const md = await fetchMarkdown(about.markdownFile);
    aboutDiv.innerHTML = marked.parse(md);
  } catch {
    aboutDiv.textContent = '加载简介失败';
  }
}

function populateFooter(name, socialLinks) {
  const copyrightEl = document.getElementById('footer-copyright');
  if (copyrightEl) {
    copyrightEl.textContent = `© ${new Date().getFullYear()} ${name}`;
  }
  
  const socialsEl = document.getElementById('footer-socials');
  if (socialsEl) {
    const links = Array.isArray(socialLinks) ? socialLinks : [];
    socialsEl.innerHTML = links.map(s => 
      `<a href="${s.url}" target="_blank">${s.name}</a>`
    ).join('');
  }
}

async function populateProjectDetails(project) {
  const titleEl = document.getElementById('project-title');
  if (titleEl) {
    titleEl.textContent = project.title;
  }
  
  const tagsDiv = document.getElementById('project-tags-container');
  if (tagsDiv) {
    tagsDiv.innerHTML = `
  ${(Array.isArray(project.skills) ? project.skills : []).map(skill => createTagElement(skill, 'skill')).join('')}
  ${(Array.isArray(project.metaTags) ? project.metaTags : []).map(tag => createTagElement(tag, 'meta')).join('')}
    `;
  }
  
  // 主视觉区支持图片或视频
  const heroMediaDiv = document.getElementById('project-hero-media');
  if (heroMediaDiv) {
    if (project.heroMedia) {
      if (project.heroMedia.endsWith('.mp4')) {
        heroMediaDiv.innerHTML = `<video src="${project.heroMedia}" controls>您的浏览器不支持视频标签</video>`;
      } else {
        heroMediaDiv.innerHTML = `<img src="${project.heroMedia}" alt="${project.title}" onerror="this.onerror=null;this.src='assets/images/common/placeholder-400x200.svg';" />`;
      }
    } else if (project.cover) {
      heroMediaDiv.innerHTML = `<img src="${project.cover}" alt="${project.title}" onerror="this.onerror=null;this.src='assets/images/common/placeholder-400x200.svg';" />`;
    }
  }
  
  try {
    const md = await fetchMarkdown(project.markdownFile);
    const contentEl = document.getElementById('project-markdown-content');
    if (contentEl) {
      contentEl.innerHTML = marked.parse(md);
    }
  } catch {
    const contentEl = document.getElementById('project-markdown-content');
    if (contentEl) {
      contentEl.textContent = '加载项目内容失败';
    }
  }
}

function createTagElement(text, type) {
  if (!text) return '';
  return `<span class="tag-${type}">${text}</span>`;
}
