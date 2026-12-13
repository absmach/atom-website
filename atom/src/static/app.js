const $ = (selector) => document.querySelector(selector);
const menu = $('.menu');
const nav = $('#main-nav');
const products = $('.products');
function setIcon(button, icon, label) {
  button.querySelector('use').setAttribute('href', '#' + icon);
  if (label) button.setAttribute('aria-label', label);
}
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
  setIcon(menu, open ? 'close' : 'menu', open ? 'Close navigation' : 'Open navigation');
  if (!open) products.open = false;
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('click', (event) => {
  if (!menu.contains(event.target) && (!nav.contains(event.target) || event.target.closest('a')))
    setMenu(false);
});
document.addEventListener('focusin', (event) => {
  if (!products.contains(event.target)) products.open = false;
  if (!nav.contains(event.target) && !menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (products.open) {
    products.open = false;
    products.querySelector('summary').focus();
  } else if (nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
matchMedia('(max-width: 52rem)').addEventListener('change', () => setMenu(false));

document.querySelectorAll('.codebox').forEach((box) => {
  const tabs = box.querySelectorAll('[data-tab]');
  const samples = box.querySelectorAll('.sample');
  const copy = box.querySelector('.copy');
  const statusText = box.querySelector('.copy-status');
  let current = 0,
    timer;
  function reset() {
    clearTimeout(timer);
    statusText.textContent = '';
    setIcon(copy, 'copy');
  }
  tabs.forEach((tab, i) =>
    tab.addEventListener('click', () => {
      reset();
      current = i;
      tabs.forEach((item, j) => {
        item.setAttribute('aria-pressed', j === i);
        samples[j].hidden = j !== i;
      });
    }),
  );
  copy.addEventListener('click', async () => {
    reset();
    const index = current;
    const snippet = samples[index].querySelector('code');
    try {
      await navigator.clipboard.writeText(snippet.textContent);
      if (index !== current) return;
      statusText.textContent = 'Copied';
      setIcon(copy, 'check');
    } catch {
      if (index !== current) return;
      const range = document.createRange();
      range.selectNodeContents(snippet);
      getSelection().removeAllRanges();
      getSelection().addRange(range);
      statusText.textContent = 'Selected for manual copy';
    }
    timer = setTimeout(reset, 2000);
  });
});

const themeButton = $('.theme');
function applyTheme(mode) {
  const light = mode === 'light';
  document.documentElement.dataset.theme = mode;
  $('meta[name="theme-color"]').content = light ? '#fbfdfd' : '#090b0a';
  themeButton.title = light ? 'Switch to dark mode' : 'Switch to light mode';
  setIcon(themeButton, light ? 'moon' : 'sun', themeButton.title);
  document.querySelectorAll('.brand img, .family-atom').forEach((mark) => {
    mark.src = light ? 'assets/atom-light.svg' : 'assets/atom.svg';
  });

  // File URLs can have independent storage per page. Carry the mode in
  // internal links there, or when the browser disallows storing preferences.
  let useQuery = location.protocol === 'file:';
  try {
    localStorage.setItem('atom-theme', mode);
  } catch {
    useQuery = true;
  }
  if (useQuery) {
    document.querySelectorAll('a[href*=".html"]:not([href^="http"])').forEach((link) => {
      link.search = '?theme=' + mode;
    });
  }
}
applyTheme(document.documentElement.dataset.theme);
themeButton.addEventListener('click', () => {
  const mode = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  const url = new URL(location.href);
  if (url.searchParams.has('theme')) {
    url.searchParams.set('theme', mode);
    try {
      history.replaceState(null, '', url);
    } catch {
      // Local files may disallow URL changes. Keep the current view intact.
    }
  }
  applyTheme(mode);
});

// Keep each capability and deployment selector independent.
document.querySelectorAll('.chooser').forEach((group) => {
  const choices = group.querySelectorAll('[data-choice]');
  const panels = group.querySelectorAll('[data-panel]');
  choices.forEach((button) =>
    button.addEventListener('click', () => {
      choices.forEach((item) => item.setAttribute('aria-pressed', item === button));
      panels.forEach((panel) => {
        panel.hidden = panel.dataset.panel !== button.dataset.choice;
      });
    }),
  );
});

const roleToggle = $('[data-role-toggle]');
roleToggle?.addEventListener('click', () => {
  const denied = $('.decision').classList.toggle('rejected');
  $('.result strong').textContent = denied ? 'Deny' : 'Allow';
  $('.result span').textContent = denied
    ? 'No role grants publish access.'
    : 'The publisher role grants access.';
  roleToggle.textContent = denied ? 'Restore publisher role' : 'Remove publisher role';
});

// Animate only visible illustrations. CSS handles changes to reduced motion.
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) entry.target.classList.toggle('moving', entry.isIntersecting);
    },
    { threshold: 0.18 },
  );
  document.querySelectorAll('.drawing').forEach((element) => observer.observe(element));
}
