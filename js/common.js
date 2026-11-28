const header = document.getElementById('site-header');
const floatBox = document.getElementById('contact-float');

// scrollbar width, so the fixed contact button lines up with the centred 1400px container
const setScrollbarWidth = () => document.documentElement.style.setProperty('--sbw', window.innerWidth - document.documentElement.clientWidth + 'px');
setScrollbarWidth();
window.addEventListener('resize', setScrollbarWidth);

// header: solid-state on scroll hides the ad bar
const headerWasSolid = 'solid' in header.dataset;
// "solid" pages are always white on desktop; "light" pages (light body) are white on phones too;
// dark pages stay transparent on phones until scrolled. An open search panel is always white.
const desktopMq = window.matchMedia('(min-width: 1024px)');
const onScroll = () => {
  const forced = 'light' in header.dataset || header.dataset.search === 'true';
  header.dataset.scrolled = window.scrollY > 10 || forced ? 'true' : 'false';
  // compact (slimmer bar, smaller logo) follows the real scroll position only
  header.dataset.compact = window.scrollY > 10 ? 'true' : 'false';
};
desktopMq.addEventListener('change', onScroll);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// systems shares the products mega menu on desktop and gets its own mobile dropdown
// Desktop systems trigger
const desktopSystemsLink = [...header.querySelectorAll('nav a')]
  .find((link) => link.textContent.trim() === 'سیستم ها');

if (desktopSystemsLink) {
  const systemsTrigger = desktopSystemsLink.parentElement;

  systemsTrigger.dataset.menuTrigger = 'systems';

  systemsTrigger.classList.add(
    'relative',
    'after:absolute',
    'after:inset-x-0',
    'after:-bottom-px',
    'after:h-px',
    'after:bg-leaf',
    'after:opacity-0',
    'after:transition-opacity',
    'hover:after:opacity-100'
  );

  desktopSystemsLink.setAttribute('aria-haspopup', 'true');
  desktopSystemsLink.setAttribute('aria-expanded', 'false');
  desktopSystemsLink.setAttribute('aria-controls', 'mega-systems');
}

// Mobile systems submenu
const mobileMenu = document.getElementById('mobile-menu');
const productsSubmenu = mobileMenu.querySelector('[data-mobile-sub]');

const mobileSystemsLink = [...mobileMenu.querySelectorAll('a')]
  .find((link) => link.textContent.trim() === 'سیستم ها');

if (productsSubmenu && mobileSystemsLink) {
  const systemsSubmenu = productsSubmenu.cloneNode(true);

  systemsSubmenu.style.setProperty('--i', '2');
  systemsSubmenu.dataset.open = 'false';

  const systemsButton = systemsSubmenu.querySelector('[data-mobile-sub-toggle]');

  const textNode = [...systemsButton.childNodes].find(
    (node) => node.nodeType === Node.TEXT_NODE &&
      node.textContent.includes('محصولات')
  );

  if (textNode) textNode.textContent = 'سیستم ها';

  systemsButton.setAttribute('aria-expanded', 'false');

  mobileSystemsLink.closest('li').replaceWith(systemsSubmenu);
}


// Mega menus
const triggers = [...header.querySelectorAll('[data-menu-trigger]')];

const megaPanels = {
  products: document.getElementById('mega-products'),
  systems: document.getElementById('mega-systems')
};

let closeTimer;
let activeTrigger = null;

const setMenu = (open, trigger = null) => {
  clearTimeout(closeTimer);

  const menuName = open && trigger
    ? trigger.dataset.menuTrigger
    : '';

  header.dataset.menu = menuName;

  activeTrigger = open ? trigger : null;

  Object.entries(megaPanels).forEach(([name, panel]) => {
    if (!panel) return;

    panel.dataset.open = String(name === menuName);
    panel.setAttribute('aria-hidden', String(name !== menuName));
  });

  triggers.forEach((el) => {
    const link = el.querySelector('a');

    if (link) {
      link.setAttribute(
        'aria-expanded',
        String(open && el === activeTrigger)
      );
    }
  });
};

const scheduleClose = () => {
  closeTimer = setTimeout(() => setMenu(false), 140);
};


// Hover / focus / click
const allMenuElements = [
  ...triggers,
  ...Object.values(megaPanels).filter(Boolean)
];

allMenuElements.forEach((el) => {
  el.addEventListener('mouseenter', () => {
    if (el.matches('[data-menu-trigger]')) {
      setMenu(true, el);
    } else {
      const menuName = el.id.replace('mega-', '');
      const trigger = triggers.find(
        (item) => item.dataset.menuTrigger === menuName
      );

      if (trigger) setMenu(true, trigger);
    }
  });

  el.addEventListener('mouseleave', scheduleClose);
});

triggers.forEach((trigger) => {
  const triggerLink = trigger.querySelector('a');

  if (!triggerLink) return;

  triggerLink.addEventListener('focus', () => {
    setMenu(true, trigger);
  });

  triggerLink.addEventListener('click', (e) => {
    e.preventDefault();

    const isSameMenu =
      header.dataset.menu === trigger.dataset.menuTrigger &&
      activeTrigger === trigger;

    setMenu(!isSameMenu, trigger);
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') setMenu(false);
});

document.addEventListener('click', (e) => {
  if (!header.contains(e.target)) setMenu(false);
});


// Active items for each mega menu
const setMegaActive = (panel, index) => {
  const items = panel.querySelectorAll('[data-mega-item]');
  const photos = panel.querySelectorAll('[data-mega-photo]');

  items.forEach((el) => {
    el.dataset.active =
      el.dataset.megaItem === index ? 'true' : 'false';
  });

  photos.forEach((el) => {
    el.dataset.active =
      el.dataset.megaPhoto === index ? 'true' : 'false';
  });
};

Object.values(megaPanels).filter(Boolean).forEach((panel) => {
  panel.querySelectorAll('[data-mega-item]').forEach((el) => {
    el.addEventListener('mouseenter', () => {
      setMegaActive(panel, el.dataset.megaItem);
    });

    el.addEventListener('focus', () => {
      setMegaActive(panel, el.dataset.megaItem);
    });
  });
});

// floating contact
const floatToggles = floatBox.querySelectorAll('[data-float-toggle]');
floatToggles.forEach((btn) =>
  btn.addEventListener('click', () => {
    const open = floatBox.dataset.open !== 'true';
    floatBox.dataset.open = open;
    floatToggles.forEach((b) => b.setAttribute('aria-expanded', open));
  })
);

const footer = document.querySelector('footer');
if (footer) {
  floatBox.style.transition = 'opacity 300ms ease';
  const footerObserver = new IntersectionObserver(([entry]) => {
    floatBox.style.setProperty('opacity', entry.isIntersecting ? '0' : '1', 'important');
    floatBox.style.pointerEvents = entry.isIntersecting ? 'none' : '';
  });
  footerObserver.observe(footer);
}

// entrance animations
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.dataset.revealed = '';
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.05 }
);
document.querySelectorAll('[data-reveal]').forEach((el) => {
  if (el.dataset.delay) el.style.setProperty('--d', el.dataset.delay + 'ms');
  revealObserver.observe(el);
});

const projectStacks = [...document.querySelectorAll('#proj-stack')];
if (projectStacks.length) {
  let projectStackUpdateQueued = false;

  const updateProjectStacks = () => {
    projectStackUpdateQueued = false;
    if (window.innerWidth > 767) return;

    projectStacks.forEach((list) => {
      const items = [...list.querySelectorAll('[data-stack-item]')];
      let activeIndex = 0;

      items.forEach((item, index) => {
        item.style.setProperty('--stack-index', index);
        if (item.getBoundingClientRect().top <= 90 + index * 40) activeIndex = index;
      });

      items.forEach((item, index) => {
        item.dataset.cardState = index < activeIndex ? 'previous' : index === activeIndex ? 'active' : 'next';
      });
    });
  };

  const queueProjectStackUpdate = () => {
    if (projectStackUpdateQueued) return;
    projectStackUpdateQueued = true;
    window.requestAnimationFrame(updateProjectStacks);
  };

  window.addEventListener('scroll', queueProjectStackUpdate, { passive: true });
  window.addEventListener('resize', queueProjectStackUpdate);
  updateProjectStacks();
}

// mobile menu
const burger = header.querySelector('[data-mobile-toggle]');
const setMobileMenu = (open) => {
  header.dataset.menu = open ? 'mobile' : '';
  burger.setAttribute('aria-expanded', open);
  document.body.classList.toggle('overflow-hidden', open);
};
burger.addEventListener('click', () => setMobileMenu(header.dataset.menu !== 'mobile'));
header.querySelectorAll('[data-mobile-sub-toggle]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.closest('[data-mobile-sub]');
    const open = item.dataset.open !== 'true';
    item.dataset.open = String(open);
    btn.setAttribute('aria-expanded', open);
  });
});
window.matchMedia('(min-width: 1024px)').addEventListener('change', (e) => {
  if (e.matches) setMobileMenu(false);
});


// full-screen search
const searchPanel = document.getElementById('search-panel');
const searchOpenBtn = header.querySelector('[data-search-open]');
const searchInput = document.getElementById('search-input');
const searchEmpty = searchPanel.querySelector('[data-search-empty]');
const setSearch = (open) => {
  searchPanel.dataset.open = String(open);
  searchPanel.setAttribute('aria-hidden', String(!open));
  searchOpenBtn.setAttribute('aria-expanded', open);
  header.dataset.search = String(open);
  if (open) {
    setMobileMenu(false);
    setMenu(false);
    header.dataset.solid = '';
    searchInput.focus({ preventScroll: true });
  } else if (!headerWasSolid) {
    delete header.dataset.solid;
  }
  document.body.classList.toggle('overflow-hidden', open);
  onScroll();
};
searchOpenBtn.addEventListener('click', () => setSearch(searchPanel.dataset.open !== 'true'));
searchPanel.querySelector('[data-search-close]').addEventListener('click', () => setSearch(false));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && searchPanel.dataset.open === 'true') setSearch(false);
});
// searchPanel.querySelector('[data-search-form]').addEventListener('submit', (e) => {
//   e.preventDefault();
//   // placeholder until the search endpoint exists: show the "nothing found" state from the design
//   searchEmpty.hidden = false;
// });
searchInput.addEventListener('input', () => {
  searchEmpty.hidden = true;
});
