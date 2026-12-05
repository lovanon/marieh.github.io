// "description" is optional: one or two sentences about what the course or webinar covered.
// To add a verification link, paste the public badge or certificate URL into the "link" field. To add Networking Basics later, add { title: 'Networking Basics', issuer: 'Cisco Networking Academy', type: 'Certification', date: '', detail: '', src: 'images/certificates/cisco-networking-basics.jpg', link: '' }
// "folder" decides which folder a certificate goes into. Use an existing name or add a new one.
const certificates = [
  { title: 'Data Analytics Essentials', issuer: 'Cisco Networking Academy', type: 'Certification', date: '', detail: '', description: '', src: 'images/certificates/cisco-data-analytics.jpg', link: '', folder: 'Cisco' },
  { title: 'Digital Safety and Security Awareness', issuer: 'Cisco Networking Academy', type: 'Certification', date: '', detail: '', description: '', src: 'images/certificates/cisco-digital-safety.jpg', link: '', folder: 'Cisco' },
  { title: 'Programming (Java) NC III', issuer: 'TESDA', type: 'Certification', date: 'January 2025', detail: '360 hours of training', description: '', src: 'images/certificates/tesda-java-nciii.jpg', link: '', folder: 'TESDA' },
  { title: 'Supervised Industry Learning: Programming (Java) NC III', issuer: 'Ollopa Corporation', type: 'Training', date: 'February 19 – March 12, 2025', detail: '120 training hours · Certificate of Enterprise Training Completion', description: 'Industry-based learning for the Programming (Java) NC III qualification, applying object-oriented analysis and design and building Java applications.', src: 'images/certificates/ollopa-sil-java.jpg', link: '', folder: 'TESDA' },
  { title: 'AWS Well-Architected Framework: Building Secure & Scalable Cloud Solutions', issuer: 'Koenig Solutions', type: 'Webinar', date: 'April 7, 2025', detail: 'Certificate of Participation', description: 'An introduction to AWS’s best-practice framework for designing cloud systems that are secure, reliable, and scalable.', src: 'images/certificates/webinar-aws-well-architected.jpg', link: '', folder: 'Seminars & Webinars' },
  { title: 'Threats to Trust: How ISO 27001 Strengthens Cybersecurity & Reduces Risks', issuer: 'Koenig Solutions', type: 'Webinar', date: 'April 14, 2025', detail: 'Certificate of Participation', description: 'A session on how the ISO 27001 information security standard helps organizations spot cybersecurity threats and reduce risk.', src: 'images/certificates/webinar-iso-27001.jpg', link: '', folder: 'Seminars & Webinars' },
  { title: 'AWS Security Best Practices: Safeguarding Your Cloud Environment', issuer: 'Koenig Solutions', type: 'Webinar', date: 'April 15, 2025', detail: 'Certificate of Participation', description: 'A session on best practices for keeping cloud environments on AWS secure.', src: 'images/certificates/webinar-aws-security.jpg', link: '', folder: 'Seminars & Webinars' },
  { title: 'Generative AI for Developers', issuer: 'Koenig Solutions', type: 'Webinar', date: 'April 17, 2025', detail: 'Certificate of Participation', description: 'A session on how developers can use generative AI tools in their work.', src: 'images/certificates/webinar-genai-developers.jpg', link: '', folder: 'Seminars & Webinars' },
  { title: 'Freelancing Basics 101: A BUeño’s Guide to Starting Their Freelance Journey', issuer: 'BU Polangui (TSA and BUILDS)', type: 'Seminar', date: 'February 20, 2026', detail: 'Certificate of Participation · Seminar and workshop', description: 'An on-campus seminar and workshop-oriented guided session on starting a freelance career.', src: 'images/certificates/seminar-freelancing-basics-101.jpg', link: '', folder: 'Seminars & Webinars' },
  { title: 'SPARK YOUR VA JOURNEY: Create, Post, Engage! Getting Started as an Administrative VA', issuer: 'Albay Institute for Artificial Intelligence (AI4AI)', type: 'Webinar', date: 'December 5, 2026', detail: 'Certificate of Participation · Online via Zoom', description: 'A webinar on getting started as an administrative virtual assistant (VA), covering how to create, post, and engage online.', src: 'images/certificates/webinar-spark-your-va-journey.jpg', link: '', folder: 'Seminars & Webinars' }
];

const showcase = certificates
  .filter(c => c.src)
  .map(c => ({ src: c.src, caption: (c.issuer ? c.issuer + ': ' : '') + c.title }));
// To add Escape the Lab screenshots later, uncomment and edit:
// showcase.push({ src: 'images/showcase/escape-the-lab-1.jpg', caption: 'Escape the Lab: gameplay' });
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let revealObserver = null;

// Mobile menu
const toggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('menu');
toggle.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
menu.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => {
    menu.classList.remove('open');
    toggle.setAttribute('aria-expanded', false);
  })
);

// Certificate wall
const certificateSection = document.getElementById('certificates');
const certificateFolderSystem = certificateSection.querySelector('.certificate-folder-system');
const certificateFolderRow = document.createElement('div');
certificateFolderRow.className = 'certificate-folder-row';
certificateFolderRow.setAttribute('role', 'group');
certificateFolderRow.setAttribute('aria-label', 'Certificate folders');
const certificateFolderPanels = document.createElement('div');
certificateFolderPanels.className = 'certificate-folder-panels';
certificateFolderSystem.append(certificateFolderRow, certificateFolderPanels);
const certificateFolders = [...new Set(certificates.map(certificate => certificate.folder))];
const certificateRotations = [-2, 1.5, -1];
const folderCloseTimers = new WeakMap();
const mobileCertificateFolders = window.matchMedia('(max-width: 820px)');
let activeCertificateFolder = null;
let lightboxCertificateIndex = -1;
let lightboxReturnFocus = null;
let lightboxImageRequest = 0;
let swipeStartX = null;

function certificateCountText(count) {
  return `${count} ${count === 1 ? 'certificate' : 'certificates'}`;
}

function appendCertificateImage(frame, certificate, withButton) {
  const mat = document.createElement('div');
  mat.className = 'certificate-mat';
  const placeholder = document.createElement('div');
  placeholder.className = 'certificate-placeholder';
  placeholder.textContent = 'Image coming soon';

  if (certificate.src) {
    const image = document.createElement('img');
    image.className = 'certificate-image';
    image.loading = 'lazy';
    image.alt = `${certificate.title} certificate${certificate.issuer ? ` from ${certificate.issuer}` : ''}`;
    image.addEventListener('error', () => {
      image.hidden = true;
      placeholder.hidden = false;
    }, { once: true });
    image.src = certificate.src;
    placeholder.hidden = true;
    mat.append(image, placeholder);
  } else {
    placeholder.hidden = false;
    mat.appendChild(placeholder);
  }

  const tape = document.createElement('span');
  tape.className = 'certificate-tape';
  tape.setAttribute('aria-hidden', 'true');
  frame.append(mat, tape);

  if (withButton) {
    const view = document.createElement('span');
    view.className = 'certificate-view';
    view.textContent = 'View';
    return view;
  }
  return null;
}

function createCertificateCard(certificate, index, positionInFolder) {
  const card = document.createElement('article');
  card.className = 'certificate-card reveal';
  card.dataset.folder = certificate.folder;
  card.style.setProperty('--card-angle', `${certificateRotations[positionInFolder % certificateRotations.length]}deg`);
  card.style.setProperty('--enter-delay', `${positionInFolder * 0.09}s`);
  const frame = document.createElement('div');
  frame.className = 'certificate-frame';

  if (certificate.src) {
    const frameButton = document.createElement('button');
    frameButton.className = 'certificate-frame-button';
    frameButton.type = 'button';
    frameButton.setAttribute('aria-label', `View ${certificate.title} certificate`);
    const view = appendCertificateImage(frame, certificate, true);
    frameButton.append(frame, view);
    frameButton.addEventListener('click', () => openCertificateLightbox(index, frameButton));
    card.appendChild(frameButton);
  } else {
    appendCertificateImage(frame, certificate, false);
    card.appendChild(frame);
  }

  const info = document.createElement('div');
  info.className = 'certificate-card-info';
  const typeBadge = document.createElement('span');
  typeBadge.className = 'certificate-type-badge';
  typeBadge.textContent = certificate.type;
  const title = document.createElement('h4');
  title.textContent = certificate.title;
  info.append(typeBadge, title);

  const metadata = [certificate.issuer, certificate.date].filter(Boolean).join(' · ');
  if (metadata) {
    const meta = document.createElement('p');
    meta.className = 'certificate-meta';
    meta.textContent = metadata;
    info.appendChild(meta);
  }
  if (certificate.description) {
    const description = document.createElement('p');
    description.className = 'certificate-description';
    description.textContent = certificate.description;
    info.appendChild(description);
  }
  card.appendChild(info);
  return card;
}

const folderPalette = [
  { background: 'var(--ivory)', text: 'var(--plum)' },
  { background: 'var(--blue)', text: 'var(--plum)' },
  { background: 'var(--red)', text: 'var(--ivory)' }
];

function createCertificateFolder(folderName, folderIndex) {
  const folderCertificates = certificates
    .map((certificate, index) => ({ certificate, index }))
    .filter(item => item.certificate.folder === folderName);
  const button = document.createElement('button');
  const panelId = `certificate-folder-panel-${folderIndex}`;
  const headingId = `certificate-folder-heading-${folderIndex}`;
  button.className = 'certificate-folder-button reveal';
  button.type = 'button';
  button.setAttribute('aria-expanded', 'false');
  button.setAttribute('aria-controls', panelId);
  button.setAttribute('aria-label', `Open ${folderName} folder, ${certificateCountText(folderCertificates.length)}`);
  button.style.setProperty('--folder-delay', `${folderIndex * 0.12}s`);
  button.style.setProperty('--folder-background', folderPalette[folderIndex % folderPalette.length].background);
  button.style.setProperty('--folder-text', folderPalette[folderIndex % folderPalette.length].text);

  const art = document.createElement('span');
  art.className = 'certificate-folder-art';
  art.setAttribute('aria-hidden', 'true');
  for (let sheetIndex = 0; sheetIndex < 3; sheetIndex += 1) {
    const sheet = document.createElement('span');
    sheet.className = `certificate-folder-paper paper-${sheetIndex + 1}`;
    art.appendChild(sheet);
  }
  const body = document.createElement('span');
  body.className = 'certificate-folder-body';
  const tab = document.createElement('span');
  tab.className = 'certificate-folder-tab';
  tab.textContent = folderName;
  const flap = document.createElement('span');
  flap.className = 'certificate-folder-flap';
  const frontTitle = document.createElement('span');
  frontTitle.className = 'certificate-folder-name';
  frontTitle.textContent = folderName;
  const count = document.createElement('span');
  count.className = 'certificate-folder-count';
  count.textContent = certificateCountText(folderCertificates.length);
  const hint = document.createElement('span');
  hint.className = 'certificate-folder-hint';
  hint.textContent = 'Open →';
  flap.append(frontTitle, count, hint);
  body.append(tab, flap);
  art.appendChild(body);
  button.appendChild(art);
  certificateFolderRow.appendChild(button);

  const panel = document.createElement('div');
  panel.className = 'certificate-folder-panel';
  panel.id = panelId;
  panel.setAttribute('role', 'region');
  panel.setAttribute('aria-labelledby', headingId);
  panel.hidden = true;
  const panelInner = document.createElement('div');
  panelInner.className = 'certificate-folder-panel-inner';
  const panelHeader = document.createElement('div');
  panelHeader.className = 'certificate-folder-panel-header';
  const folderHeading = document.createElement('h3');
  folderHeading.className = 'certificate-folder-panel-title';
  folderHeading.id = headingId;
  folderHeading.textContent = folderName;
  const closeButton = document.createElement('button');
  closeButton.className = 'certificate-folder-close';
  closeButton.type = 'button';
  closeButton.textContent = 'Close folder';
  panelHeader.append(folderHeading, closeButton);
  const wall = document.createElement('div');
  wall.className = 'certificate-wall';
  const cards = folderCertificates.map((item, position) => createCertificateCard(item.certificate, item.index, position));
  cards.forEach(card => wall.appendChild(card));
  panelInner.append(panelHeader, wall);
  panel.appendChild(panelInner);
  certificateFolderPanels.appendChild(panel);

  const record = { name: folderName, button, panel, cards };
  button.addEventListener('click', () => toggleCertificateFolder(record));
  closeButton.addEventListener('click', () => closeCertificateFolder(record, true, true));
}

certificateFolders.forEach(createCertificateFolder);

const certificateLightbox = document.querySelector('.certificate-lightbox');
const certificateLightboxImage = certificateLightbox.querySelector('.certificate-lightbox-image');
const certificateLightboxPlaceholder = certificateLightbox.querySelector('.certificate-lightbox-placeholder');
const certificateLightboxTitle = certificateLightbox.querySelector('#certificate-lightbox-title');
const certificateLightboxIssuer = certificateLightbox.querySelector('.certificate-lightbox-issuer');
const certificateLightboxDate = certificateLightbox.querySelector('.certificate-lightbox-date');
const certificateLightboxDetail = certificateLightbox.querySelector('.certificate-lightbox-detail');
const certificateLightboxVerify = certificateLightbox.querySelector('.certificate-lightbox-verify');
const certificateLightboxInfo = certificateLightbox.querySelector('.certificate-lightbox-info');
const certificateLightboxDescription = document.createElement('p');
certificateLightboxDescription.className = 'certificate-lightbox-description';
certificateLightboxInfo.insertBefore(certificateLightboxDescription, certificateLightboxVerify);
const certificateLightboxClose = certificateLightbox.querySelector('.certificate-lightbox-close');
const certificateLightboxPrevious = certificateLightbox.querySelector('.certificate-lightbox-prev');
const certificateLightboxNext = certificateLightbox.querySelector('.certificate-lightbox-next');
const certificateLightboxFrame = certificateLightbox.querySelector('.certificate-lightbox-frame');

function getOpenFolderImageIndexes() {
  if (!activeCertificateFolder) return [];
  return certificates.reduce((indexes, certificate, index) => {
    if (certificate.src && certificate.folder === activeCertificateFolder.name) {
      indexes.push(index);
    }
    return indexes;
  }, []);
}

function updateCertificateLightbox(index) {
  lightboxCertificateIndex = index;
  const certificate = certificates[index];
  certificateLightboxTitle.textContent = certificate.title;
  certificateLightboxIssuer.textContent = certificate.issuer;
  certificateLightboxIssuer.hidden = !certificate.issuer;
  certificateLightboxDate.textContent = certificate.date;
  certificateLightboxDate.hidden = !certificate.date;
  certificateLightboxDetail.textContent = certificate.detail;
  certificateLightboxDetail.hidden = !certificate.detail;
  certificateLightboxDescription.textContent = certificate.description;
  certificateLightboxDescription.hidden = !certificate.description;
  certificateLightboxVerify.hidden = !certificate.link;
  if (certificate.link) certificateLightboxVerify.href = certificate.link;
  else certificateLightboxVerify.removeAttribute('href');
  certificateLightboxImage.alt = `${certificate.title} certificate${certificate.issuer ? ` from ${certificate.issuer}` : ''}`;
  certificateLightboxImage.hidden = false;
  certificateLightboxPlaceholder.hidden = true;

  const request = ++lightboxImageRequest;
  certificateLightboxImage.onload = () => {
    if (request === lightboxImageRequest) {
      certificateLightboxImage.hidden = false;
      certificateLightboxPlaceholder.hidden = true;
    }
  };
  certificateLightboxImage.onerror = () => {
    if (request === lightboxImageRequest) {
      certificateLightboxImage.hidden = true;
      certificateLightboxPlaceholder.hidden = false;
    }
  };
  certificateLightboxImage.src = certificate.src;
  if (certificateLightboxImage.complete) {
    if (certificateLightboxImage.naturalWidth > 0) certificateLightboxImage.onload();
    else certificateLightboxImage.onerror();
  }

  const onlyOne = getOpenFolderImageIndexes().length < 2;
  certificateLightboxPrevious.disabled = onlyOne;
  certificateLightboxNext.disabled = onlyOne;
}

function openCertificateLightbox(index, trigger) {
  const indexes = getOpenFolderImageIndexes();
  if (!indexes.includes(index)) return;
  lightboxReturnFocus = trigger;
  certificateLightbox.hidden = false;
  updateCertificateLightbox(index);
  certificateLightboxClose.focus();
}

function closeCertificateLightbox() {
  certificateLightbox.hidden = true;
  lightboxCertificateIndex = -1;
  if (lightboxReturnFocus && lightboxReturnFocus.isConnected) lightboxReturnFocus.focus();
  lightboxReturnFocus = null;
}

function moveCertificateLightbox(direction) {
  const indexes = getOpenFolderImageIndexes();
  if (indexes.length < 2) return;
  const currentPosition = indexes.indexOf(lightboxCertificateIndex);
  const nextPosition = (currentPosition + direction + indexes.length) % indexes.length;
  updateCertificateLightbox(indexes[nextPosition]);
}

certificateLightboxClose.addEventListener('click', closeCertificateLightbox);
certificateLightboxPrevious.addEventListener('click', () => moveCertificateLightbox(-1));
certificateLightboxNext.addEventListener('click', () => moveCertificateLightbox(1));
certificateLightbox.addEventListener('click', event => {
  if (event.target === certificateLightbox) closeCertificateLightbox();
});
certificateLightbox.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    event.preventDefault();
    closeCertificateLightbox();
  } else if (event.key === 'ArrowLeft') {
    event.preventDefault();
    moveCertificateLightbox(-1);
  } else if (event.key === 'ArrowRight') {
    event.preventDefault();
    moveCertificateLightbox(1);
  } else if (event.key === 'Tab') {
    const focusable = [...certificateLightbox.querySelectorAll('button:not(:disabled)')];
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});
certificateLightboxFrame.addEventListener('touchstart', event => {
  swipeStartX = event.changedTouches[0].clientX;
}, { passive: true });
certificateLightboxFrame.addEventListener('touchend', event => {
  if (swipeStartX === null) return;
  const swipeDistance = event.changedTouches[0].clientX - swipeStartX;
  swipeStartX = null;
  if (Math.abs(swipeDistance) >= 50) moveCertificateLightbox(swipeDistance < 0 ? 1 : -1);
}, { passive: true });

function placeCertificatePanel(record) {
  if (mobileCertificateFolders.matches) {
    certificateFolderRow.insertBefore(record.panel, record.button.nextSibling);
  } else {
    certificateFolderPanels.appendChild(record.panel);
  }
}

function resetCertificateCardReveals(record) {
  record.cards.forEach(card => {
    if (revealObserver) revealObserver.unobserve(card);
    card.classList.remove('in');
  });
}

function finishClosingCertificateFolder(record) {
  if (record.button.getAttribute('aria-expanded') === 'true') return;
  record.panel.hidden = true;
  record.panel.classList.remove('is-open');
  certificateFolderPanels.appendChild(record.panel);
  folderCloseTimers.delete(record.panel);
}

function closeCertificateFolder(record, animate, returnFocus) {
  if (!record || activeCertificateFolder !== record) return;
  activeCertificateFolder = null;
  record.button.setAttribute('aria-expanded', 'false');
  record.button.setAttribute('aria-label', `Open ${record.name} folder, ${certificateCountText(record.cards.length)}`);
  resetCertificateCardReveals(record);
  record.panel.classList.remove('is-open');

  const timer = folderCloseTimers.get(record.panel);
  if (timer) window.clearTimeout(timer);
  if (!animate || reducedMotion.matches) {
    finishClosingCertificateFolder(record);
  } else {
    folderCloseTimers.set(record.panel, window.setTimeout(() => {
      finishClosingCertificateFolder(record);
    }, 450));
  }
  if (returnFocus) record.button.focus();
}

function toggleCertificateFolder(record) {
  if (activeCertificateFolder === record) {
    closeCertificateFolder(record, true, false);
    return;
  }
  if (activeCertificateFolder) closeCertificateFolder(activeCertificateFolder, false, false);

  const timer = folderCloseTimers.get(record.panel);
  if (timer) window.clearTimeout(timer);
  activeCertificateFolder = record;
  record.button.setAttribute('aria-expanded', 'true');
  record.button.setAttribute('aria-label', `Close ${record.name} folder, ${certificateCountText(record.cards.length)}`);
  placeCertificatePanel(record);
  record.panel.hidden = false;
  record.panel.classList.remove('is-open');
  window.requestAnimationFrame(() => {
    if (activeCertificateFolder !== record) return;
    record.panel.classList.add('is-open');
    if (mobileCertificateFolders.matches) {
      window.requestAnimationFrame(() => record.panel.scrollIntoView({
        behavior: reducedMotion.matches ? 'auto' : 'smooth',
        block: 'start'
      }));
    }
  });
  record.cards.forEach(card => {
    card.classList.remove('in');
    if (revealObserver) {
      revealObserver.unobserve(card);
      revealObserver.observe(card);
    } else {
      card.classList.add('in');
    }
  });
}

mobileCertificateFolders.addEventListener?.('change', () => {
  if (activeCertificateFolder) placeCertificatePanel(activeCertificateFolder);
});

// Fade in on scroll
const items = [...document.querySelectorAll('.reveal')].filter(el => !el.closest('#work'));
if ('IntersectionObserver' in window) {
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
      } else {
        e.target.classList.remove('in');
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -10% 0px' });
  items.forEach(el => revealObserver.observe(el));
} else {
  items.forEach(el => el.classList.add('in'));
}

// Replay project animations whenever the section enters view
const workSection = document.getElementById('work');
const workHeading = workSection?.querySelector('h2');
const workCards = workSection?.querySelectorAll('.card') || [];
if (workHeading) {
  const headingText = workHeading.textContent.trim();
  const headingWords = headingText.split(/\s+/);
  workHeading.setAttribute('aria-label', headingText);
  workHeading.textContent = '';
  headingWords.forEach((word, index) => {
    const mask = document.createElement('span');
    const wordSpan = document.createElement('span');
    mask.className = 'work-word-mask';
    mask.setAttribute('aria-hidden', 'true');
    wordSpan.className = 'work-word';
    wordSpan.style.setProperty('--word-delay', `${index * 0.12}s`);
    wordSpan.setAttribute('aria-hidden', 'true');
    wordSpan.textContent = word;
    mask.appendChild(wordSpan);
    workHeading.appendChild(mask);
    if (index < headingWords.length - 1) {
      workHeading.appendChild(document.createTextNode(' '));
    }
  });
}
workCards.forEach((card, index) => {
  card.style.setProperty('--card-delay', `${index * 0.15}s`);
  card.querySelectorAll('.chips span').forEach((chip, chipIndex) => {
    chip.style.setProperty('--chip-index', chipIndex);
  });
});
if (workSection) {
  if ('IntersectionObserver' in window) {
    const workObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        workSection.classList.toggle('work-visible', entry.isIntersecting);
      });
    }, { threshold: 0.1 });
    workObserver.observe(workSection);
  } else {
    workSection.classList.add('work-visible');
  }
}

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Split hero title into animated letters
const heroTitle = document.querySelector('.hero-title h1');
if (heroTitle) {
  const title = heroTitle.getAttribute('aria-label') || heroTitle.textContent.trim();
  heroTitle.textContent = '';
  [...title].forEach((letter, index) => {
    const span = document.createElement('span');
    span.className = 'hero-letter char';
    span.style.setProperty('--letter-delay', `${(0.08 + index * 0.07).toFixed(2)}s`);
    span.setAttribute('aria-hidden', 'true');
    span.textContent = letter;
    heroTitle.appendChild(span);
  });
}

// Scroll parallax and progress bar
const hero = document.querySelector('.hero');
const echoLines = document.querySelectorAll('.echo span');
const progressBar = document.querySelector('.scroll-progress');
let scrollTicking = false;

// Laptop slideshow
const laptop = document.querySelector('.hero-laptop');
const showcaseFrame = document.querySelector('.showcase-frame');
const showcaseTrack = document.querySelector('.showcase-track');
const showcasePlaceholder = document.querySelector('.showcase-placeholder');
const showcaseCaption = document.querySelector('.showcase-caption');
const showcaseDots = document.querySelector('.showcase-dots');
const showcaseCounter = document.querySelector('.showcase-counter');
const lightbox = document.querySelector('.showcase-lightbox');
const lightboxImage = document.querySelector('.lightbox-image');
const lightboxPlaceholder = document.querySelector('.lightbox-placeholder');
const lightboxCaption = document.querySelector('.lightbox-caption');
const lightboxClose = document.querySelector('.lightbox-close');
let currentSlide = -1;
let pendingLoopPosition = null;
let autoplayTimer = null;
let isHoveringLaptop = false;
let isFocusedInLaptop = false;
let isLightboxOpen = false;
let heroIsVisible = true;
let showcaseSwipeStartX = null;
let suppressShowcaseClick = false;
let suppressShowcaseClickTimer = null;
const imageRequests = new WeakMap();
const showcaseSlides = showcase.map((slide, index) => {
  const element = document.createElement('div');
  element.className = 'showcase-slide';
  const image = document.createElement('img');
  image.className = 'showcase-image';
  image.alt = '';
  image.setAttribute('aria-hidden', 'true');
  image.draggable = false;
  image.addEventListener('load', () => {
    if (currentSlide === index) showcasePlaceholder.hidden = true;
  });
  image.addEventListener('error', () => {
    if (currentSlide === index) showcasePlaceholder.hidden = false;
  });
  image.src = slide.src;
  element.appendChild(image);
  return element;
});
const showcaseImages = showcaseSlides.map(slide => slide.querySelector('.showcase-image'));
showcaseTrack.append(
  showcaseSlides[showcaseSlides.length - 1].cloneNode(true),
  ...showcaseSlides,
  showcaseSlides[0].cloneNode(true)
);
const dotButtons = showcase.map((slide, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.setAttribute('aria-label', `Show slide ${index + 1}: ${slide.caption}`);
  button.addEventListener('click', () => showSlide(index));
  showcaseDots.appendChild(button);
  return button;
});

function setTrackPosition(position, instant = false) {
  if (instant || reducedMotion.matches) {
    showcaseTrack.style.transition = 'none';
    showcaseTrack.style.transform = `translateX(-${position * 100}%)`;
    void showcaseTrack.offsetWidth;
    showcaseTrack.style.transition = '';
    return;
  }
  showcaseTrack.style.transform = `translateX(-${position * 100}%)`;
}

function normalizeLoopPosition() {
  if (pendingLoopPosition === null) return;
  const position = pendingLoopPosition;
  pendingLoopPosition = null;
  setTrackPosition(position, true);
}

function loadShowcaseImage(image, placeholder, slide) {
  const request = (imageRequests.get(image) || 0) + 1;
  imageRequests.set(image, request);
  const isCurrentRequest = () =>
    imageRequests.get(image) === request && image.getAttribute('src') === slide.src;
  const loadImage = () => {
    if (imageRequests.get(image) !== request) return;
    image.classList.remove('is-ready', 'is-fading');
    image.hidden = false;
    placeholder.hidden = true;
    image.onload = () => {
      if (!isCurrentRequest()) return;
      image.hidden = false;
      placeholder.hidden = true;
      image.classList.add('is-ready');
    };
    image.onerror = () => {
      if (!isCurrentRequest()) return;
      image.hidden = true;
      placeholder.hidden = false;
    };

    if (image.dataset.showcaseSrc === slide.src && image.complete) {
      if (image.naturalWidth > 0) image.onload();
      else image.onerror();
      return;
    }
    image.dataset.showcaseSrc = slide.src;
    image.src = slide.src;
    if (image.complete) {
      if (image.naturalWidth > 0) image.onload();
      else image.onerror();
    }
  };

  if (image.dataset.showcaseSrc && image.dataset.showcaseSrc !== slide.src &&
      image.classList.contains('is-ready') && !reducedMotion.matches) {
    image.classList.add('is-fading');
    window.setTimeout(loadImage, 450);
  } else {
    loadImage();
  }
}

function showSlide(index, direction = Math.sign(index - currentSlide), instant = false) {
  normalizeLoopPosition();
  const previousSlide = currentSlide;
  currentSlide = ((index % showcase.length) + showcase.length) % showcase.length;
  const slide = showcase[currentSlide];
  const canAnimate = !instant && !reducedMotion.matches;
  let trackPosition = currentSlide + 1;
  pendingLoopPosition = null;
  if (canAnimate && direction > 0 && previousSlide === showcase.length - 1 && currentSlide === 0) {
    trackPosition = showcase.length + 1;
    pendingLoopPosition = 1;
  } else if (canAnimate && direction < 0 && previousSlide === 0 && currentSlide === showcase.length - 1) {
    trackPosition = 0;
    pendingLoopPosition = showcase.length;
  }
  setTrackPosition(trackPosition, instant);

  showcasePlaceholder.hidden = showcaseImages[currentSlide].complete &&
    showcaseImages[currentSlide].naturalWidth > 0;
  showcaseCaption.textContent = slide.caption;
  showcaseFrame.setAttribute('aria-label', `Open ${slide.caption} in full size`);
  showcaseCounter.textContent = `${currentSlide + 1} / ${showcase.length}`;
  showcaseCaption.classList.remove('is-updating');
  if (previousSlide !== currentSlide && !instant && !reducedMotion.matches) {
    void showcaseCaption.offsetWidth;
    showcaseCaption.classList.add('is-updating');
  }
  dotButtons.forEach((button, dotIndex) => {
    if (dotIndex === currentSlide) button.setAttribute('aria-current', 'true');
    else button.removeAttribute('aria-current');
  });

  if (isLightboxOpen) {
    lightboxCaption.textContent = slide.caption;
    loadShowcaseImage(lightboxImage, lightboxPlaceholder, slide);
  }
}

function updateShowcaseAutoplay() {
  window.clearInterval(autoplayTimer);
  autoplayTimer = null;
  if (reducedMotion.matches || isHoveringLaptop || isFocusedInLaptop || isLightboxOpen || !heroIsVisible) return;
  autoplayTimer = window.setInterval(() => showSlide(currentSlide + 1, 1), 3000);
}

function openShowcaseLightbox(event) {
  if (event.type === 'click' && suppressShowcaseClick) {
    suppressShowcaseClick = false;
    window.clearTimeout(suppressShowcaseClickTimer);
    return;
  }
  isLightboxOpen = true;
  lightbox.hidden = false;
  lightboxCaption.textContent = showcase[currentSlide].caption;
  loadShowcaseImage(lightboxImage, lightboxPlaceholder, showcase[currentSlide]);
  updateShowcaseAutoplay();
  lightboxClose.focus();
}

function closeShowcaseLightbox() {
  isLightboxOpen = false;
  lightbox.hidden = true;
  showcaseFrame.focus();
  updateShowcaseAutoplay();
}

showcaseFrame.addEventListener('click', openShowcaseLightbox);
showcaseFrame.addEventListener('keydown', event => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    openShowcaseLightbox(event);
  }
});
document.querySelector('.showcase-prev').addEventListener('click', () => showSlide(currentSlide - 1, -1));
document.querySelector('.showcase-next').addEventListener('click', () => showSlide(currentSlide + 1, 1));
document.querySelector('.lightbox-prev').addEventListener('click', () => showSlide(currentSlide - 1, -1));
document.querySelector('.lightbox-next').addEventListener('click', () => showSlide(currentSlide + 1, 1));
lightboxClose.addEventListener('click', closeShowcaseLightbox);
lightbox.addEventListener('click', event => {
  if (event.target === lightbox) closeShowcaseLightbox();
});
showcaseTrack.addEventListener('transitionend', event => {
  if (event.target !== showcaseTrack || event.propertyName !== 'transform' || pendingLoopPosition === null) return;
  normalizeLoopPosition();
});
showcaseFrame.addEventListener('touchstart', event => {
  if (event.changedTouches.length === 1) showcaseSwipeStartX = event.changedTouches[0].clientX;
}, { passive: true });
showcaseFrame.addEventListener('touchend', event => {
  if (showcaseSwipeStartX === null) return;
  const swipeDistance = event.changedTouches[0].clientX - showcaseSwipeStartX;
  showcaseSwipeStartX = null;
  if (Math.abs(swipeDistance) < 50) return;
  suppressShowcaseClick = true;
  window.clearTimeout(suppressShowcaseClickTimer);
  suppressShowcaseClickTimer = window.setTimeout(() => {
    suppressShowcaseClick = false;
  }, 500);
  const direction = swipeDistance < 0 ? 1 : -1;
  showSlide(currentSlide + direction, direction);
}, { passive: true });
showcaseFrame.addEventListener('touchcancel', () => {
  showcaseSwipeStartX = null;
}, { passive: true });
document.addEventListener('keydown', event => {
  if (!isLightboxOpen) return;
  if (event.key === 'Escape') {
    closeShowcaseLightbox();
  } else if (event.key === 'ArrowLeft') {
    event.preventDefault();
    showSlide(currentSlide - 1, -1);
  } else if (event.key === 'ArrowRight') {
    event.preventDefault();
    showSlide(currentSlide + 1, 1);
  } else if (event.key === 'Tab') {
    const focusable = [lightboxClose, document.querySelector('.lightbox-prev'), document.querySelector('.lightbox-next')];
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});
laptop.addEventListener('mouseenter', () => {
  isHoveringLaptop = true;
  updateShowcaseAutoplay();
});
laptop.addEventListener('mouseleave', () => {
  isHoveringLaptop = false;
  updateShowcaseAutoplay();
});
laptop.addEventListener('focusin', () => {
  isFocusedInLaptop = true;
  updateShowcaseAutoplay();
});
laptop.addEventListener('focusout', event => {
  if (!laptop.contains(event.relatedTarget)) {
    isFocusedInLaptop = false;
    updateShowcaseAutoplay();
  }
});
reducedMotion.addEventListener?.('change', () => {
  if (reducedMotion.matches) showSlide(0, 0, true);
  updateShowcaseAutoplay();
});
showSlide(0, 0, true);
updateShowcaseAutoplay();

// Replay hero title and echo animations when the hero re-enters view
if (hero) {
  hero.classList.add('play');
  if ('IntersectionObserver' in window) {
    const heroObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        heroIsVisible = entry.isIntersecting;
        if (entry.isIntersecting && entry.intersectionRatio >= 0.4) {
          if (!hero.classList.contains('play')) {
            showSlide(0, 0, true);
            hero.classList.add('play');
          }
        } else if (!entry.isIntersecting) {
          hero.classList.remove('play');
        }
        updateShowcaseAutoplay();
      });
    }, { threshold: [0, 0.4], rootMargin: '0px 0px -10% 0px' });
    heroObserver.observe(hero);
  }
}

function updateScrollEffects() {
  const scrollY = window.scrollY;
  const heroHeight = hero ? hero.offsetHeight : window.innerHeight;
  const drift = Math.min(Math.max(scrollY / heroHeight * 80, 0), 80);

  echoLines.forEach(line => line.style.setProperty('--echo-drift', `${drift}px`));

  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? Math.min(scrollY / scrollable, 1) : 0;
  if (progressBar) progressBar.style.transform = `scaleX(${progress})`;

  scrollTicking = false;
}

window.addEventListener('scroll', () => {
  if (!scrollTicking) {
    window.requestAnimationFrame(updateScrollEffects);
    scrollTicking = true;
  }
}, { passive: true });
updateScrollEffects();

// Hero photo tilt
const photoBlock = document.querySelector('.hero .photo-block');
const desktopHover = window.matchMedia('(hover: hover) and (min-width: 821px)');
let tiltEnabled = false;

function resetPhotoTilt() {
  if (!photoBlock) return;
  photoBlock.style.setProperty('--tilt-x', '0deg');
  photoBlock.style.setProperty('--tilt-y', '0deg');
}

function handlePhotoTilt(event) {
  if (!photoBlock) return;
  const rect = photoBlock.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;
  photoBlock.style.setProperty('--tilt-x', `${(-y * 14).toFixed(2)}deg`);
  photoBlock.style.setProperty('--tilt-y', `${(x * 14).toFixed(2)}deg`);
}

function setupPhotoTilt() {
  if (!hero || !photoBlock) return;
  hero.removeEventListener('mousemove', handlePhotoTilt);
  hero.removeEventListener('mouseleave', resetPhotoTilt);
  resetPhotoTilt();
  tiltEnabled = desktopHover.matches && !reducedMotion.matches;
  if (tiltEnabled) {
    hero.addEventListener('mousemove', handlePhotoTilt);
    hero.addEventListener('mouseleave', resetPhotoTilt);
  }
}

setupPhotoTilt();
desktopHover.addEventListener?.('change', setupPhotoTilt);
reducedMotion.addEventListener?.('change', setupPhotoTilt);

// Project card tilt and cursor-following glare
const workTiltMedia = window.matchMedia('(hover: hover) and (min-width: 821px)');
const workTiltCards = workSection?.querySelectorAll('.card') || [];
function resetWorkTilt(card) {
  card.style.setProperty('--tilt-x', '0deg');
  card.style.setProperty('--tilt-y', '0deg');
  card.style.setProperty('--glare-x', '50%');
  card.style.setProperty('--glare-y', '50%');
}
function handleWorkTiltLeave(event) {
  resetWorkTilt(event.currentTarget);
}
function handleWorkTilt(event) {
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
  const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
  card.style.setProperty('--tilt-x', `${((0.5 - y) * 16).toFixed(2)}deg`);
  card.style.setProperty('--tilt-y', `${((x - 0.5) * 16).toFixed(2)}deg`);
  card.style.setProperty('--glare-x', `${(x * 100).toFixed(1)}%`);
  card.style.setProperty('--glare-y', `${(y * 100).toFixed(1)}%`);
}
function setupWorkTilt() {
  workTiltCards.forEach(card => {
    card.removeEventListener('mousemove', handleWorkTilt);
    card.removeEventListener('mouseleave', handleWorkTiltLeave);
    resetWorkTilt(card);
    if (workTiltMedia.matches && !reducedMotion.matches) {
      card.addEventListener('mousemove', handleWorkTilt);
      card.addEventListener('mouseleave', handleWorkTiltLeave);
    }
  });
}
setupWorkTilt();
workTiltMedia.addEventListener?.('change', setupWorkTilt);
reducedMotion.addEventListener?.('change', setupWorkTilt);