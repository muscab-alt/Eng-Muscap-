// Hide the intro loader after the page assets finish loading.
window.addEventListener('load',()=>{const loader=document.getElementById('page-loader');window.setTimeout(()=>{loader?.classList.add('is-hidden');document.body.classList.remove('page-loading');window.setTimeout(()=>loader?.remove(),700);},450);});
const toggle=document.querySelector('.hamb');const links=document.querySelector('.links');toggle.addEventListener('click',()=>links.classList.toggle('open'));document.querySelectorAll('.links a').forEach(a=>a.addEventListener('click',()=>links.classList.remove('open')));document.getElementById('year').textContent=new Date().getFullYear();
// Public repositories only: GitHub's unauthenticated public user endpoint.
(async()=>{const grid=document.getElementById('github-projects'),status=document.getElementById('repo-status');try{const response=await fetch('https://api.github.com/users/muscab-alt/repos?per_page=100&sort=updated');if(!response.ok)throw new Error('GitHub API returned '+response.status);const repos=await response.json();const publicRepos=repos.filter(repo=>repo.private===false);if(!publicRepos.length){grid.innerHTML='<p class="note">No public repositories were found for this account.</p>';status.textContent='Public repositories are fetched live from GitHub.';return;}grid.innerHTML=publicRepos.map((repo,i)=>{const language=repo.language||'Not specified';const description=repo.description||'A public project by Eng Muscab. Visit the repository to explore its source code and details.';const updated=new Date(repo.updated_at).toLocaleDateString();return `<article class="project"><div class="project-shot repo-shot"><span>${escapeHTML(repo.name.slice(0,22))}</span><small>PUBLIC GITHUB REPOSITORY</small></div><div class="project-body"><span class="project-type">${escapeHTML(language.toUpperCase())} · PUBLIC</span><h3>${escapeHTML(repo.name)}</h3><p>${escapeHTML(description)}</p><div class="tags"><span>${escapeHTML(language)}</span><span>★ ${repo.stargazers_count}</span><span>Updated ${updated}</span></div><a href="${repo.html_url}" target="_blank" rel="noopener">View Project ↗</a></div></article>`}).join('');status.textContent=`Showing ${publicRepos.length} public repositories from github.com/muscab-alt. Private repositories are excluded.`;}catch(error){grid.innerHTML='<p class="note">Could not load GitHub projects right now. Please check your internet connection or open the GitHub profile.</p>';status.textContent='GitHub public repository feed is temporarily unavailable.';}})();
function escapeHTML(value){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}

// Reveal portfolio sections as they enter the viewport.
const revealTargets = document.querySelectorAll(
  '.section-title, .about-pic, .about-content, .interest, .skill, .project, .timeline article, .facts div, .contact-box'
);

revealTargets.forEach((element, index) => {
  element.classList.add('reveal');
  element.style.setProperty('--reveal-delay', `${Math.min(index % 6, 5) * 70}ms`);
});

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealTargets.forEach((target) => revealObserver.observe(target));
} else {
  revealTargets.forEach((target) => target.classList.add('is-visible'));
}

// Highlight the navigation item for the section currently in view.
const pageSections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.links a[href^="#"]');

if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: '-35% 0px -55% 0px' });

  pageSections.forEach((section) => sectionObserver.observe(section));
}

// Subtle pointer tilt on the profile, disabled for touch and reduced-motion users.
const portrait = document.querySelector('.portrait');
const heroPhoto = document.querySelector('.hero-photo');

if (portrait && heroPhoto && window.matchMedia('(pointer: fine)').matches) {
  heroPhoto.addEventListener('pointermove', (event) => {
    const bounds = heroPhoto.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    portrait.style.transform = `translate3d(${x * 8}px, ${y * 8}px, 0) rotateY(${x * 5}deg) rotateX(${y * -5}deg)`;
  });

  heroPhoto.addEventListener('pointerleave', () => {
    portrait.style.transform = '';
  });
}
