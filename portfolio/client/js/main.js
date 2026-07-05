/**
 * Alex Carter | Personal Portfolio Website Frontend Logic
 * Beginner-friendly, well-commented ES6 Vanilla JavaScript.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide icons
  lucide.createIcons();

  // --- 1. STATE & CONSTANTS ---
  const TYPING_WORDS = ['Full Stack Engineer', 'Creative Architect', 'Problem Solver', 'MongoDB Enthusiast'];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let activeTab = 'messages'; // 'messages' or 'projects' in admin panel

  // --- 2. DOM ELEMENT SELECTORS ---
  // Navigation elements
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const drawerOverlay = document.getElementById('drawer-overlay');
  const menuIcon = document.getElementById('menu-icon');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  // Typing Effect
  const typingTextSpan = document.getElementById('typing-text');

  // Projects Grid Elements
  const projectsGrid = document.getElementById('projects-grid');
  const projectsLoadingSpinner = document.getElementById('projects-loading-spinner');
  const openProjectModalBtn = document.getElementById('open-project-modal-btn');
  const closeProjectModalBtn = document.getElementById('close-project-modal-btn');
  const projectModal = document.getElementById('project-modal');
  const projectForm = document.getElementById('project-form');

  // Contact Form & Validation Elements
  const contactForm = document.getElementById('contact-form');
  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const subjectInput = document.getElementById('contact-subject');
  const messageInput = document.getElementById('contact-message');
  const submitBtn = document.getElementById('submit-btn');
  
  const nameError = document.getElementById('name-error');
  const emailError = document.getElementById('email-error');
  const subjectError = document.getElementById('subject-error');
  const messageError = document.getElementById('message-error');
  const charCountSpan = document.getElementById('char-count');
  const formFeedback = document.getElementById('form-feedback');
  const feedbackCloseBtn = document.getElementById('feedback-close-btn');

  // Admin Drawer Submissions Elements
  const adminPanelBtn = document.getElementById('admin-panel-btn');
  const mobileAdminPanelBtn = document.getElementById('mobile-admin-panel-btn');
  const closeAdminDrawerBtn = document.getElementById('close-admin-drawer-btn');
  const adminDrawer = document.getElementById('admin-drawer');
  const adminOverlay = document.getElementById('admin-overlay');
  
  const tabMessagesBtn = document.getElementById('tab-messages-btn');
  const tabProjectsBtn = document.getElementById('tab-projects-btn');
  const adminMessagesPanel = document.getElementById('admin-messages-panel');
  const adminProjectsPanel = document.getElementById('admin-projects-panel');
  
  const messagesLoading = document.getElementById('messages-loading');
  const messagesContainer = document.getElementById('messages-container');
  const adminProjectsLoading = document.getElementById('admin-projects-loading');
  const adminProjectsContainer = document.getElementById('admin-projects-container');
  const mongoStateBadge = document.getElementById('mongo-state-badge');

  // --- 3. DYNAMIC SUBTITLE TYPING EFFECT ---
  function typeEffect() {
    const currentWord = TYPING_WORDS[wordIndex];
    
    if (isDeleting) {
      charIndex--;
    } else {
      charIndex++;
    }

    typingTextSpan.textContent = currentWord.substring(0, charIndex);

    let typingSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === currentWord.length) {
      typingSpeed = 2000; // Pause at full word
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % TYPING_WORDS.length;
      typingSpeed = 500; // Pause before typing next word
    }

    setTimeout(typeEffect, typingSpeed);
  }
  
  // Start the typing loop
  if (typingTextSpan) {
    typeEffect();
  }


  // --- 4. MOBILE DRAWER SYSTEM ---
  function toggleMobileDrawer(forceClose = false) {
    const isOpen = !mobileDrawer.classList.contains('translate-x-full');
    
    if (isOpen || forceClose) {
      mobileDrawer.classList.add('translate-x-full');
      drawerOverlay.classList.add('hidden');
      menuIcon.setAttribute('data-lucide', 'menu');
    } else {
      mobileDrawer.classList.remove('translate-x-full');
      drawerOverlay.classList.remove('hidden');
      menuIcon.setAttribute('data-lucide', 'x');
    }
    lucide.createIcons();
  }

  mobileMenuToggle.addEventListener('click', () => toggleMobileDrawer());
  drawerOverlay.addEventListener('click', () => toggleMobileDrawer(true));
  mobileNavLinks.forEach(link => link.addEventListener('click', () => toggleMobileDrawer(true)));


  // --- 5. SMOOTH SCROLLING & NAV ACTIVE LINK HIGHLIGHTS ---
  // Update nav-links active styling based on scrolling viewport
  window.addEventListener('scroll', () => {
    let currentSection = 'home';
    const sections = document.querySelectorAll('section');
    const scrollPosition = window.scrollY + 160;

    sections.forEach(section => {
      if (scrollPosition >= section.offsetTop) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  });


  // --- 6. PROJECTS SECTION - API FETCH & LOAD ---
  async function fetchProjects() {
    try {
      projectsLoadingSpinner.classList.remove('hidden');
      projectsGrid.classList.add('hidden');

      const response = await fetch('/api/projects');
      const result = await response.json();

      if (result.success && result.data) {
        renderProjects(result.data);
      } else {
        projectsGrid.innerHTML = `
          <div class="col-span-full py-12 text-center text-gray-500 font-mono text-sm">
            <i data-lucide="alert-circle" class="w-8 h-8 text-red-400 mx-auto mb-2"></i>
            <p>Failed to retrieve project schemas from backend.</p>
          </div>
        `;
        lucide.createIcons();
      }
    } catch (error) {
      console.error('Fetch Projects Error:', error);
      projectsGrid.innerHTML = `
        <div class="col-span-full py-12 text-center text-gray-500 font-mono text-sm">
          <i data-lucide="alert-triangle" class="w-8 h-8 text-yellow-500 mx-auto mb-2"></i>
          <p>Unable to connect to the portfolio API server.</p>
        </div>
      `;
      lucide.createIcons();
    } finally {
      projectsLoadingSpinner.classList.add('hidden');
      projectsGrid.classList.remove('hidden');
    }
  }

  function renderProjects(projects) {
    if (projects.length === 0) {
      projectsGrid.innerHTML = `
        <div class="col-span-full py-12 text-center text-gray-500 font-mono text-sm">
          <i data-lucide="folder-open" class="w-8 h-8 mx-auto mb-2 text-gray-600"></i>
          <p>No projects loaded. Click 'Add New Project' to populate database records!</p>
        </div>
      `;
      lucide.createIcons();
      return;
    }

    projectsGrid.innerHTML = projects.map(proj => {
      // Create technologies badges
      const techBadges = (proj.technologies || [])
        .map(tech => `<span class="px-2.5 py-1 rounded-sm bg-slate-950 text-emerald-300 font-mono text-[10px] tracking-wide border border-slate-800">${tech}</span>`)
        .join('');

      // Build project card in "Bold Typography" theme style
      return `
        <div class="bg-slate-900 border border-slate-800 p-5 rounded-lg group flex flex-col h-full hover:border-emerald-500/50 transition-all duration-300">
          <!-- Image Header -->
          <div class="relative h-44 bg-slate-800 rounded mb-4 overflow-hidden">
            <img src="${proj.image}" alt="${proj.title}" referrerPolicy="no-referrer" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
          </div>
          <!-- Body Content -->
          <h3 class="text-white font-bold mb-2 group-hover:text-emerald-400 transition-colors">${proj.title}</h3>
          <p class="text-slate-400 text-xs line-clamp-3 mb-4 italic flex-1">${proj.description}</p>
          <!-- Tech badges inline -->
          <div class="flex flex-wrap gap-1.5 mb-4">
            ${techBadges}
          </div>
          <!-- Action info -->
          <div class="flex justify-between items-center pt-3 border-t border-slate-800/60 mt-auto">
            <span class="text-[10px] font-mono text-emerald-500">#FetchAPI</span>
            <div class="flex space-x-3 text-white text-xs font-bold uppercase tracking-wider">
              ${proj.githubLink ? `<a href="${proj.githubLink}" target="_blank" class="hover:text-emerald-400 flex items-center space-x-1 transition-colors"><i data-lucide="github" class="w-3.5 h-3.5"></i><span>Code</span></a>` : ''}
              ${proj.liveLink ? `<a href="${proj.liveLink}" target="_blank" class="hover:text-emerald-400 flex items-center space-x-1 transition-colors"><span>VIEW →</span></a>` : ''}
            </div>
          </div>
        </div>
      `;
    }).join('');

    // Re-trigger icon rendering
    lucide.createIcons();
  }

  // Load projects on page load
  fetchProjects();


  // --- 7. ADD NEW PROJECT MODAL SYSTEM ---
  openProjectModalBtn.addEventListener('click', () => {
    projectModal.classList.remove('hidden');
    projectModal.classList.add('flex');
    document.body.classList.add('overflow-hidden');
  });

  function closeProjectModal() {
    projectModal.classList.add('hidden');
    projectModal.classList.remove('flex');
    document.body.classList.remove('overflow-hidden');
    projectForm.reset();
  }

  closeProjectModalBtn.addEventListener('click', closeProjectModal);
  
  // Close modal when clicking outside form box
  projectModal.addEventListener('click', (e) => {
    if (e.target === projectModal) closeProjectModal();
  });

  // Project Form Submission API Connection
  projectForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const title = document.getElementById('project-title').value.trim();
    const description = document.getElementById('project-description').value.trim();
    const technologies = document.getElementById('project-technologies').value.trim();
    const githubLink = document.getElementById('project-github').value.trim();
    const liveLink = document.getElementById('project-live').value.trim();
    const image = document.getElementById('project-image').value.trim();

    try {
      const payload = { title, description, technologies, githubLink, liveLink, image };

      const response = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (result.success) {
        closeProjectModal();
        // Reload projects instantly
        await fetchProjects();
        
        // Open Admin Drawer to show the newly added database project record!
        openAdminInbox();
        switchTab('projects');
      } else {
        alert('Server validation error: ' + (result.error || 'Failed to register project'));
      }
    } catch (err) {
      console.error('Project submission failed:', err);
      alert('Network failure. Cannot connect to API endpoints.');
    }
  });


  // --- 8. CONTACT FORM VALIDATION & API SUBMISSION ---
  
  // Character counter for textarea
  messageInput.addEventListener('input', () => {
    const chars = messageInput.value.length;
    charCountSpan.textContent = `${chars} / 20 characters minimum`;
    
    if (chars >= 20) {
      charCountSpan.classList.remove('text-gray-500', 'text-red-400');
      charCountSpan.classList.add('text-accent-emerald');
    } else {
      charCountSpan.classList.remove('text-accent-emerald');
      charCountSpan.classList.add('text-gray-500');
    }
  });

  // Custom visual validation helper on input change
  function validateInput(element, condition, errorElement) {
    const parent = element.closest('.relative');
    const badge = parent.querySelector('.validation-badge');

    if (condition) {
      element.classList.remove('border-gray-800', 'focus:border-accent-indigo', 'border-red-500');
      element.classList.add('border-accent-emerald/50', 'bg-accent-emerald/5');
      badge.classList.remove('hidden');
      errorElement.classList.add('hidden');
      return true;
    } else {
      element.classList.remove('border-accent-emerald/50', 'bg-accent-emerald/5', 'border-gray-800');
      element.classList.add('border-red-500');
      badge.classList.add('hidden');
      return false;
    }
  }

  // Live validator key events
  nameInput.addEventListener('keyup', () => {
    validateInput(nameInput, nameInput.value.trim().length > 0, nameError);
  });

  emailInput.addEventListener('keyup', () => {
    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    validateInput(emailInput, emailRegex.test(emailInput.value.trim()), emailError);
  });

  subjectInput.addEventListener('keyup', () => {
    validateInput(subjectInput, subjectInput.value.trim().length > 0, subjectError);
  });

  messageInput.addEventListener('keyup', () => {
    validateInput(messageInput, messageInput.value.trim().length >= 20, messageError);
  });

  // Contact Form submit connection
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const subject = subjectInput.value.trim();
    const message = messageInput.value.trim();

    // Final Form Validations
    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    
    const isNameValid = validateInput(nameInput, name.length > 0, nameError);
    const isEmailValid = validateInput(emailInput, emailRegex.test(email), emailError);
    const isSubjectValid = validateInput(subjectInput, subject.length > 0, subjectError);
    const isMessageValid = validateInput(messageInput, message.length >= 20, messageError);

    if (!isNameValid) nameError.classList.remove('hidden');
    if (!isEmailValid) emailError.classList.remove('hidden');
    if (!isSubjectValid) subjectError.classList.remove('hidden');
    if (!isMessageValid) messageError.classList.remove('hidden');

    if (!isNameValid || !isEmailValid || !isSubjectValid || !isMessageValid) {
      return; // Stop execution
    }

    // Disable Submit Button & Show Loading State
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <div class="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin"></div>
      <span>Sending Database Record...</span>
    `;

    try {
      const payload = { name, email, subject, message };
      
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (result.success) {
        // Success notification modal overlay
        document.getElementById('feedback-icon-box').className = "h-16 w-16 rounded-2xl flex items-center justify-center mb-4 bg-accent-emerald/10 text-accent-emerald border border-accent-emerald/30";
        document.getElementById('feedback-icon-box').innerHTML = `<i data-lucide="check-circle-2" class="w-8 h-8"></i>`;
        document.getElementById('feedback-title').textContent = "Stored in Database!";
        document.getElementById('feedback-desc').textContent = `Hi ${name}, your message has been stored successfully! You can view it inside the Admin Inbox panel.`;
        
        formFeedback.classList.remove('hidden');
        contactForm.reset();
        
        // Remove input highlight styles
        [nameInput, emailInput, subjectInput, messageInput].forEach(el => {
          el.classList.remove('border-accent-emerald/50', 'bg-accent-emerald/5');
          el.classList.add('border-gray-800');
          const badge = el.closest('.relative').querySelector('.validation-badge');
          if (badge) badge.classList.add('hidden');
        });
        charCountSpan.textContent = `0 / 20 characters minimum`;
        charCountSpan.classList.add('text-gray-500');
        charCountSpan.classList.remove('text-accent-emerald');
      } else {
        showSubmitError(result.error || 'Server rejected message.');
      }
    } catch (error) {
      console.error('Contact Form Fetch Error:', error);
      showSubmitError('Failed to contact server API. Please check your connections.');
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = `
        <i data-lucide="send" class="w-4 h-4"></i>
        <span>Send Message</span>
      `;
      lucide.createIcons();
    }
  });

  function showSubmitError(msg) {
    document.getElementById('feedback-icon-box').className = "h-16 w-16 rounded-2xl flex items-center justify-center mb-4 bg-red-500/10 text-red-400 border border-red-500/30";
    document.getElementById('feedback-icon-box').innerHTML = `<i data-lucide="x-circle" class="w-8 h-8"></i>`;
    document.getElementById('feedback-title').textContent = "Submission Failed";
    document.getElementById('feedback-desc').textContent = msg;
    formFeedback.classList.remove('hidden');
  }

  feedbackCloseBtn.addEventListener('click', () => {
    formFeedback.classList.add('hidden');
  });


  // --- 9. ADMIN INBOX SUBMISSIONS DRAWER (GET /api/contact) ---
  function openAdminInbox() {
    adminDrawer.classList.remove('translate-x-full');
    adminOverlay.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
    fetchSubmissions();
  }

  function closeAdminInbox() {
    adminDrawer.classList.add('translate-x-full');
    adminOverlay.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
  }

  adminPanelBtn.addEventListener('click', openAdminInbox);
  mobileAdminPanelBtn.addEventListener('click', () => {
    toggleMobileDrawer(true);
    openAdminInbox();
  });
  closeAdminDrawerBtn.addEventListener('click', closeAdminInbox);
  adminOverlay.addEventListener('click', closeAdminInbox);

  // Switch between Messages vs Projects tabs inside admin
  function switchTab(tab) {
    activeTab = tab;
    if (tab === 'messages') {
      tabMessagesBtn.classList.add('bg-accent-indigo', 'text-white');
      tabMessagesBtn.classList.remove('bg-gray-800/60', 'text-gray-400');
      tabProjectsBtn.classList.remove('bg-accent-indigo', 'text-white');
      tabProjectsBtn.classList.add('bg-gray-800/60', 'text-gray-400');
      
      adminMessagesPanel.classList.remove('hidden');
      adminProjectsPanel.classList.add('hidden');
    } else {
      tabProjectsBtn.classList.add('bg-accent-indigo', 'text-white');
      tabProjectsBtn.classList.remove('bg-gray-800/60', 'text-gray-400');
      tabMessagesBtn.classList.remove('bg-accent-indigo', 'text-white');
      tabMessagesBtn.classList.add('bg-gray-800/60', 'text-gray-400');
      
      adminProjectsPanel.classList.remove('hidden');
      adminMessagesPanel.classList.add('hidden');
    }
  }

  tabMessagesBtn.addEventListener('click', () => switchTab('messages'));
  tabProjectsBtn.addEventListener('click', () => switchTab('projects'));

  // Fetch all contact messages & projects for admin view
  async function fetchSubmissions() {
    try {
      // Toggle loaders
      messagesLoading.classList.remove('hidden');
      messagesContainer.classList.add('hidden');
      adminProjectsLoading.classList.remove('hidden');
      adminProjectsContainer.classList.add('hidden');

      // 1. Fetch Contact Messages (GET /api/contact)
      const resContact = await fetch('/api/contact');
      const dataContact = await resContact.json();

      // 2. Fetch Projects (GET /api/projects)
      const resProjects = await fetch('/api/projects');
      const dataProjects = await resProjects.json();

      // Check database connection state
      const isFallback = (dataContact.database && dataContact.database.includes('Local Fallback')) ||
                         (dataProjects.database && dataProjects.database.includes('Local Fallback'));
      
      if (isFallback) {
        mongoStateBadge.className = 'px-2.5 py-1 rounded-full bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 text-[9px] flex items-center space-x-1 font-semibold';
        mongoStateBadge.innerHTML = `<span class="h-1.5 w-1.5 rounded-full bg-yellow-500 animate-ping"></span><span>FALLBACK (Local JSON File)</span>`;
      } else {
        mongoStateBadge.className = 'px-2.5 py-1 rounded-full bg-accent-emerald/10 text-accent-emerald border border-accent-emerald/20 text-[9px] flex items-center space-x-1 font-semibold';
        mongoStateBadge.innerHTML = `<span class="h-1.5 w-1.5 rounded-full bg-accent-emerald animate-ping"></span><span>MongoDB Atlas Online</span>`;
      }

      // Render messages
      if (dataContact.success && dataContact.data) {
        renderAdminMessages(dataContact.data);
      } else {
        messagesContainer.innerHTML = `<p class="text-xs text-red-400 font-mono">Error reading contact entries.</p>`;
      }

      // Render projects
      if (dataProjects.success && dataProjects.data) {
        renderAdminProjects(dataProjects.data);
      } else {
        adminProjectsContainer.innerHTML = `<p class="text-xs text-red-400 font-mono">Error reading projects schemas.</p>`;
      }

    } catch (err) {
      console.error('Error fetching submissions dashboard:', err);
      messagesContainer.innerHTML = `<p class="text-xs text-red-400 font-mono">Fetch endpoints unreachable.</p>`;
      adminProjectsContainer.innerHTML = `<p class="text-xs text-red-400 font-mono">Fetch endpoints unreachable.</p>`;
    } finally {
      messagesLoading.classList.add('hidden');
      messagesContainer.classList.remove('hidden');
      adminProjectsLoading.classList.add('hidden');
      adminProjectsContainer.classList.remove('hidden');
    }
  }

  function renderAdminMessages(messages) {
    if (messages.length === 0) {
      messagesContainer.innerHTML = `
        <div class="py-12 text-center text-slate-500 font-mono text-xs border border-dashed border-slate-800">
          <p>Inbox is empty. Submit a contact message in the contact section!</p>
        </div>
      `;
      return;
    }

    messagesContainer.innerHTML = messages.map(msg => {
      const dateStr = new Date(msg.createdAt).toLocaleString();
      return `
        <div class="p-5 bg-slate-950 border border-slate-800 hover:border-accent-indigo transition-all duration-300 text-xs space-y-3 font-mono">
          <div class="flex justify-between items-start">
            <div>
              <h4 class="font-black text-white text-sm uppercase tracking-tight">${msg.name}</h4>
              <p class="text-slate-500 mt-0.5 text-[10px]">${msg.email}</p>
            </div>
            <span class="text-[9px] text-slate-500">${dateStr}</span>
          </div>
          <div class="h-px bg-slate-800/60 my-2"></div>
          <div>
            <p class="text-accent-indigo font-bold tracking-tight mb-1 uppercase text-[10px]">SUB: ${msg.subject}</p>
            <p class="text-slate-300 leading-relaxed whitespace-pre-wrap font-sans">${msg.message}</p>
          </div>
        </div>
      `;
    }).join('');
  }

  function renderAdminProjects(projects) {
    if (projects.length === 0) {
      adminProjectsContainer.innerHTML = `
        <div class="py-12 text-center text-slate-500 font-mono text-xs border border-dashed border-slate-800">
          <p>No projects present in the collection.</p>
        </div>
      `;
      return;
    }

    adminProjectsContainer.innerHTML = projects.map(proj => {
      const techs = (proj.technologies || []).map(t => `<code class="bg-slate-950 border border-slate-800 px-1 py-0.5 text-[10px] text-emerald-300 font-mono">${t}</code>`).join(' ');
      return `
        <div class="p-4 bg-slate-950 border border-slate-800 hover:border-accent-indigo transition-all duration-300 text-xs flex space-x-4 font-mono">
          <img src="${proj.image}" alt="${proj.title}" referrerPolicy="no-referrer" class="w-16 h-16 object-cover border border-slate-800 flex-shrink-0">
          <div class="flex-1 min-w-0 space-y-1.5">
            <h4 class="font-black text-white truncate text-sm uppercase tracking-tight">${proj.title}</h4>
            <p class="text-slate-400 text-[11px] line-clamp-2 font-sans italic">${proj.description}</p>
            <div class="flex flex-wrap gap-1 pt-1">
              ${techs}
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

});
