document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const toggleButton = document.getElementById('mobile-menu');
  const menuPanel = document.getElementById('mobile-menu-panel');

  if (toggleButton && menuPanel) {
    toggleButton.addEventListener('click', () => {
      menuPanel.classList.toggle('hidden');
    });

    // Close mobile menu when a link is clicked
    const mobileLinks = menuPanel.querySelectorAll('a');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuPanel.classList.add('hidden');
      });
    });
  }

  const animatedElements = document.querySelectorAll('[data-animate]');
  if (animatedElements.length > 0) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: '0px 0px -10% 0px',
      }
    );

    animatedElements.forEach((element) => {
      if (element instanceof HTMLElement) {
        const delay = element.style.getPropertyValue('--delay');
        if (!delay && element.dataset.delay) {
          element.style.setProperty('--delay', `${element.dataset.delay}ms`);
        }
        observer.observe(element);
      }
    });
  }

  const profilePhoto = document.querySelector('[data-profile-photo]');
  const profilePlaceholder = document.querySelector('[data-profile-placeholder]');

  if (profilePhoto instanceof HTMLImageElement && profilePlaceholder instanceof HTMLElement) {
    const showProfile = () => {
      profilePlaceholder.classList.add('hidden');
      profilePhoto.classList.remove('hidden');
    };

    const showPlaceholder = () => {
      profilePhoto.classList.add('hidden');
      profilePlaceholder.classList.remove('hidden');
    };

    if (profilePhoto.complete) {
      if (profilePhoto.naturalWidth > 0 && profilePhoto.naturalHeight > 0) {
        showProfile();
      } else {
        showPlaceholder();
      }
    }

    profilePhoto.addEventListener('load', showProfile);
    profilePhoto.addEventListener('error', showPlaceholder);
  }

  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');
  const formFeedback = document.getElementById('form-feedback');
  const successMessage = document.getElementById('success-message');
  const errorMessage = document.getElementById('error-message');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');
  const nameError = document.getElementById('name-error');
  const emailError = document.getElementById('email-error');
  const messageError = document.getElementById('message-error');

  function showError(element, message) {
    element.textContent = message;
    element.classList.remove('hidden');
  }

  function hideError(element) {
    element.classList.add('hidden');
  }

  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  function validateForm() {
    let isValid = true;
    hideError(nameError);
    hideError(emailError);
    hideError(messageError);

    if (!nameInput.value.trim()) {
      showError(nameError, 'Name is required.');
      isValid = false;
    }

    if (!emailInput.value.trim()) {
      showError(emailError, 'Email is required.');
      isValid = false;
    } else if (!validateEmail(emailInput.value.trim())) {
      showError(emailError, 'Please enter a valid email.');
      isValid = false;
    }

    if (!messageInput.value.trim()) {
      showError(messageError, 'Message is required.');
      isValid = false;
    }

    return isValid;
  }

  if (form instanceof HTMLFormElement) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      formFeedback.classList.add('hidden');
      successMessage.classList.add('hidden');
      errorMessage.classList.add('hidden');

      if (validateForm()) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';

        // Simulate form submission (replace with actual API call)
        setTimeout(() => {
          formFeedback.classList.remove('hidden');
          successMessage.classList.remove('hidden');
          form.reset();
          submitBtn.disabled = false;
          submitBtn.textContent = 'Send Message';
        }, 1000);
      }
    });

    // Real-time validation on blur
    nameInput.addEventListener('blur', () => {
      if (!nameInput.value.trim()) {
        showError(nameError, 'Name is required.');
      } else {
        hideError(nameError);
      }
    });

    emailInput.addEventListener('blur', () => {
      if (!emailInput.value.trim()) {
        showError(emailError, 'Email is required.');
      } else if (!validateEmail(emailInput.value.trim())) {
        showError(emailError, 'Please enter a valid email.');
      } else {
        hideError(emailError);
      }
    });

    messageInput.addEventListener('blur', () => {
      if (!messageInput.value.trim()) {
        showError(messageError, 'Message is required.');
      } else {
        hideError(messageError);
      }
    });
  }

  // Lightbox: click images in projects/certificates to open full view
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  function openLightbox(src, alt) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || '';
    lightboxCaption.textContent = alt || '';
    lightbox.classList.remove('hidden');
    lightbox.setAttribute('aria-hidden', 'false');
    document.documentElement.style.overflow = 'hidden';
    lightboxClose?.focus();
  }

  function closeLightbox() {
    if (!lightbox || !lightboxImg) return;
    lightbox.classList.add('hidden');
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxImg.src = '';
    document.documentElement.style.overflow = '';
  }

  // Attach handlers to images in projects and certificates
  const imageSelectors = document.querySelectorAll('#projects img, #certificates img, .grid img');
  imageSelectors.forEach((img) => {
    if (!(img instanceof HTMLImageElement)) return;
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', (e) => {
      e.preventDefault();
      openLightbox(img.src, img.alt);
    });
  });

  // Close interactions
  lightboxClose?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  // Project modal: collect project cards and enable viewing with Next/Prev
  const projectModal = document.getElementById('project-modal');
  const projectModalImg = document.getElementById('project-modal-img');
  const projectModalTitle = document.getElementById('project-modal-title');
  const projectModalDesc = document.getElementById('project-modal-desc');
  const projectClose = document.getElementById('project-close');
  const projectPrev = document.getElementById('project-prev');
  const projectNext = document.getElementById('project-next');

  const projectArticles = Array.from(document.querySelectorAll('#projects article'));
  const projects = projectArticles.map((article) => {
    const img = article.querySelector('img');
    const title = article.querySelector('h3')?.textContent || '';
    const desc = article.querySelector('p')?.textContent || '';
    return { imgSrc: img?.src || '', imgAlt: img?.alt || '', title, desc };
  });

  let currentProject = 0;

  function showProject(index) {
    if (!projectModal) return;
    const p = projects[index];
    if (!p) return;
    projectModalImg.src = p.imgSrc;
    projectModalImg.alt = p.imgAlt || p.title;
    projectModalTitle.textContent = p.title;
    projectModalDesc.textContent = p.desc;
    currentProject = index;
  }

  function openProjectModal(index) {
    if (!projectModal) return;
    showProject(index);
    projectModal.classList.remove('hidden');
    projectModal.setAttribute('aria-hidden', 'false');
    document.documentElement.style.overflow = 'hidden';
    // focus close button for accessibility
    projectClose?.focus();
  }

  function closeProjectModal() {
    if (!projectModal) return;
    projectModal.classList.add('hidden');
    projectModal.setAttribute('aria-hidden', 'true');
    projectModalImg.src = '';
    document.documentElement.style.overflow = '';
  }

  // attach handlers to project view buttons
  const viewButtons = document.querySelectorAll('.project-view-button');
  viewButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const idx = Number(btn.getAttribute('data-project-index')) || 0;
      openProjectModal(idx);
    });
  });

  // Add an inline 'next' arrow button to each project card that opens the next project
  projectArticles.forEach((article, i) => {
    const nextIndex = (i + 1) % projects.length;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'project-inline-next';
    btn.setAttribute('aria-label', `Open next project (${projects[nextIndex]?.title || nextIndex})`);
    btn.dataset.nextIndex = String(nextIndex);
    btn.innerText = '›';
    // Append into article; article is position:relative via CSS
    article.appendChild(btn);
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openProjectModal(nextIndex);
    });
  });

  projectClose?.addEventListener('click', closeProjectModal);
  projectModal?.addEventListener('click', (e) => {
    if (e.target === projectModal) closeProjectModal();
  });

  projectPrev?.addEventListener('click', () => {
    const next = (currentProject - 1 + projects.length) % projects.length;
    showProject(next);
  });
  projectNext?.addEventListener('click', () => {
    const next = (currentProject + 1) % projects.length;
    showProject(next);
  });

  document.addEventListener('keydown', (e) => {
    if (!projectModal || projectModal.classList.contains('hidden')) return;
    if (e.key === 'ArrowLeft') {
      const next = (currentProject - 1 + projects.length) % projects.length;
      showProject(next);
    } else if (e.key === 'ArrowRight') {
      const next = (currentProject + 1) % projects.length;
      showProject(next);
    } else if (e.key === 'Escape') {
      closeProjectModal();
    }
  });


});

