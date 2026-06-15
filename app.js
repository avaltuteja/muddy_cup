/* ==========================================================================
   MUDDY CUP ALIGARH - APPLICATION LOGIC
   Features: Preloader, theme switcher, digital menu, drag-and-drop sticky wall,
   stats counter, reviews slider, category gallery, modals, forms.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* --------------------------------------------------------------------------
     1. Preloader fade out
     -------------------------------------------------------------------------- */
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('fade-out');
      // Initialize stats counters right away if already in view
      checkStatsInView();
    }, 1200); // Allow loader animation to play
  });

  /* --------------------------------------------------------------------------
     2. Sticky Header & Active Nav Links
     -------------------------------------------------------------------------- */
  const header = document.getElementById('main-header');
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('#desktop-nav a');

  window.addEventListener('scroll', () => {
    // Header background toggle
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Active link highlighting
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= (sectionTop - 150)) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').slice(1) === current) {
        link.classList.add('active');
      }
    });
  });

  /* --------------------------------------------------------------------------
     3. Mobile Menu Overlay
     -------------------------------------------------------------------------- */
  const mobileMenuTrigger = document.getElementById('mobile-menu-trigger');
  const mobileNavOverlay = document.getElementById('mobile-nav-overlay');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  const toggleMobileMenu = () => {
    mobileMenuTrigger.classList.toggle('active');
    mobileNavOverlay.classList.toggle('active');
    document.body.classList.toggle('no-scroll');
  };

  mobileMenuTrigger.addEventListener('click', toggleMobileMenu);

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      // Close menu when clicking link
      mobileMenuTrigger.classList.remove('active');
      mobileNavOverlay.classList.remove('active');
      document.body.classList.remove('no-scroll');
    });
  });

  /* --------------------------------------------------------------------------
     4. Cozy Night & Daylight Theme Switching
     -------------------------------------------------------------------------- */
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeIcon = themeToggleBtn.querySelector('i');
  
  // Check local storage theme or default to dark (Cozy Night)
  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
  });

  function updateThemeIcon(theme) {
    if (theme === 'dark') {
      themeIcon.className = 'fas fa-sun';
      themeToggleBtn.setAttribute('title', 'Switch to Daylight mode');
    } else {
      themeIcon.className = 'fas fa-moon';
      themeToggleBtn.setAttribute('title', 'Switch to Cozy Night mode');
    }
  }

  /* --------------------------------------------------------------------------
     5. Stats Counter Animation
     -------------------------------------------------------------------------- */
  const statNumbers = document.querySelectorAll('.stat-number');
  let countersAnimated = false;

  const animateCounters = () => {
    statNumbers.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'), 10);
      const speed = target / 80; // duration speed ratio
      
      const updateCount = () => {
        const currentCount = parseInt(counter.innerText, 10);
        if (currentCount < target) {
          counter.innerText = Math.ceil(currentCount + speed);
          setTimeout(updateCount, 20);
        } else {
          counter.innerText = target.toLocaleString();
        }
      };
      updateCount();
    });
  };

  function checkStatsInView() {
    const statsSection = document.getElementById('stats');
    if (!statsSection) return;
    
    const rect = statsSection.getBoundingClientRect();
    const isVisible = (rect.top <= window.innerHeight - 50) && (rect.bottom >= 0);
    
    if (isVisible && !countersAnimated) {
      animateCounters();
      countersAnimated = true;
    }
  }

  window.addEventListener('scroll', checkStatsInView);

  /* --------------------------------------------------------------------------
     6. Digital Menu Tab Switcher
     -------------------------------------------------------------------------- */
  const menuTabBtns = document.querySelectorAll('.menu-tab-btn');
  const menuItemCards = document.querySelectorAll('.menu-item-card');

  menuTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active button class
      menuTabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const selectedCategory = btn.getAttribute('data-category');

      // Filter cards
      menuItemCards.forEach(card => {
        if (card.getAttribute('data-category') === selectedCategory) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  /* --------------------------------------------------------------------------
     7. Photo Gallery Masonry Filter
     -------------------------------------------------------------------------- */
  const galleryFilters = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  galleryFilters.forEach(btn => {
    btn.addEventListener('click', () => {
      galleryFilters.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      galleryItems.forEach(item => {
        if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  /* --------------------------------------------------------------------------
     8. Customer Reviews Testimonial Slider
     -------------------------------------------------------------------------- */
  const reviewsSlider = document.getElementById('reviews-slider');
  const slides = document.querySelectorAll('.review-slide');
  const dots = document.querySelectorAll('#slider-dots .dot');
  let currentSlide = 0;
  let slideInterval;

  const goToSlide = (index) => {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    currentSlide = index;
    reviewsSlider.style.transform = `translateX(-${currentSlide * 100}%)`;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
  };

  const nextSlide = () => {
    let next = (currentSlide + 1) % slides.length;
    goToSlide(next);
  };

  // Autoplay slider
  const startAutoplay = () => {
    slideInterval = setInterval(nextSlide, 5000);
  };

  const stopAutoplay = () => {
    clearInterval(slideInterval);
  };

  dots.forEach(dot => {
    dot.addEventListener('click', (e) => {
      stopAutoplay();
      const idx = parseInt(e.target.getAttribute('data-index'), 10);
      goToSlide(idx);
      startAutoplay();
    });
  });

  startAutoplay();

  /* --------------------------------------------------------------------------
     9. Interactive Sticky Notes Wall (With Drag & Drop)
     -------------------------------------------------------------------------- */
  const notesCanvas = document.getElementById('notes-canvas');
  const btnAddNote = document.getElementById('btn-add-note');
  const noteModal = document.getElementById('note-modal');
  const btnCloseNoteModal = document.getElementById('btn-close-note-modal');
  const noteForm = document.getElementById('note-form');

  // Default seed notes
  const seedNotes = [
    { id: 'seed-1', author: '@tuisha_sachdeva', message: "Welcome to Muddy Cup! Aligarh's aesthetic co-working space. JUST F*CKING TRY!", color: 'note-pink', x: 8, y: 15 },
    { id: 'seed-2', author: '@samcounts_7_teen', message: "Double-shot hazelnut espresso keeps me writing code. Drop your coffee recommendations here!", color: 'note-blue', x: 65, y: 10 },
    { id: 'seed-3', author: 'Adnan_K', message: "High speed Wi-Fi, good food, and sports vibe. Love studying in the corner near the hoop.", color: 'note-yellow', x: 20, y: 50 },
    { id: 'seed-4', author: 'AMU_Basketball', message: "We post up here after every practice game. Swish!", color: 'note-green', x: 70, y: 48 },
    { id: 'seed-5', author: 'CoffeeLover01', message: "Irish Cheesecake cold coffee is a absolute work of art. Must try!", color: 'note-yellow', x: 42, y: 30 }
  ];

  // Retrieve user notes from localStorage
  let userNotes = JSON.parse(localStorage.getItem('muddy_sticky_notes')) || [];

  // Initialize Board Notes
  function initStickyWall() {
    notesCanvas.innerHTML = '';
    const allNotes = [...seedNotes, ...userNotes];
    allNotes.forEach(note => createNoteElement(note));
  }

  // Generate note HTML
  function createNoteElement(note) {
    const el = document.createElement('div');
    el.className = `sticky-note ${note.color}`;
    el.id = note.id;
    
    // Set position percentage
    el.style.left = `${note.x}%`;
    el.style.top = `${note.y}%`;

    // Random rotation for handwritten realism (-8 to 8deg)
    const randomRot = (Math.random() * 14) - 7;
    el.style.transform = `rotate(${randomRot}deg)`;

    el.innerHTML = `
      <div class="note-body">${escapeHtml(note.message)}</div>
      <div class="note-author">${escapeHtml(note.author)}</div>
    `;

    notesCanvas.appendChild(el);
    setupNoteDrag(el, note);
  }

  // Simple HTML Escaper
  function escapeHtml(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
  }

  // Drag & Drop Functionality for both Desktop Mouse and Mobile Touch
  function setupNoteDrag(el, noteObj) {
    let isDragging = false;
    let startX, startY;
    let originalX, originalY;

    // Helper to calculate percentages relative to canvas
    const updatePosition = (clientX, clientY) => {
      const rect = notesCanvas.getBoundingClientRect();
      const xDiff = clientX - startX;
      const yDiff = clientY - startY;

      // New pixels coordinate
      let newLeft = originalX + xDiff;
      let newTop = originalY + yDiff;

      // Boundaries
      const noteWidth = el.offsetWidth;
      const noteHeight = el.offsetHeight;

      if (newLeft < 0) newLeft = 0;
      if (newLeft > rect.width - noteWidth) newLeft = rect.width - noteWidth;
      if (newTop < 0) newTop = 0;
      if (newTop > rect.height - noteHeight) newTop = rect.height - noteHeight;

      // Convert to percentages
      const xPct = (newLeft / rect.width) * 100;
      const yPct = (newTop / rect.height) * 100;

      el.style.left = `${xPct}%`;
      el.style.top = `${yPct}%`;

      // Update values in objects for tracking
      noteObj.x = xPct;
      noteObj.y = yPct;
    };

    const dragStart = (clientX, clientY) => {
      isDragging = true;
      startX = clientX;
      startY = clientY;
      originalX = el.offsetLeft;
      originalY = el.offsetTop;
      el.style.cursor = 'grabbing';
      el.style.zIndex = '100';
    };

    const dragMove = (clientX, clientY) => {
      if (!isDragging) return;
      updatePosition(clientX, clientY);
    };

    const dragEnd = () => {
      if (!isDragging) return;
      isDragging = false;
      el.style.cursor = 'grab';
      el.style.zIndex = '10';

      // Save new coordinates if it's a user note
      const isUserNote = userNotes.some(n => n.id === noteObj.id);
      if (isUserNote) {
        localStorage.setItem('muddy_sticky_notes', JSON.stringify(userNotes));
      }
    };

    // Mouse Listeners
    el.addEventListener('mousedown', (e) => {
      if (e.target.closest('button')) return;
      dragStart(e.clientX, e.clientY);
      e.preventDefault();
    });

    document.addEventListener('mousemove', (e) => {
      if (isDragging) {
        dragMove(e.clientX, e.clientY);
      }
    });

    document.addEventListener('mouseup', dragEnd);

    // Touch Listeners (Mobile compatibility)
    el.addEventListener('touchstart', (e) => {
      if (e.target.closest('button')) return;
      const touch = e.touches[0];
      dragStart(touch.clientX, touch.clientY);
    }, { passive: true });

    document.addEventListener('touchmove', (e) => {
      if (isDragging) {
        const touch = e.touches[0];
        dragMove(touch.clientX, touch.clientY);
      }
    }, { passive: false });

    document.addEventListener('touchend', dragEnd);
  }

  // Sticky Note Modals Toggle
  btnAddNote.addEventListener('click', () => {
    noteModal.classList.remove('hidden');
    document.body.classList.add('no-scroll');
  });

  const closeNoteModal = () => {
    noteModal.classList.add('hidden');
    document.body.classList.remove('no-scroll');
    noteForm.reset();
  };

  btnCloseNoteModal.addEventListener('click', closeNoteModal);
  noteModal.addEventListener('click', (e) => {
    if (e.target === noteModal) closeNoteModal();
  });

  // Sticky Note Submission Form
  noteForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const authorVal = document.getElementById('note-author').value.trim();
    const msgVal = document.getElementById('note-message').value.trim();
    const colorVal = document.querySelector('input[name="note-color"]:checked').value;

    // Random safe position (centered 30%-60% zone to prevent overlapping board borders)
    const newX = 25 + Math.random() * 45;
    const newY = 20 + Math.random() * 45;

    const newNote = {
      id: 'note-' + Date.now(),
      author: authorVal,
      message: msgVal,
      color: colorVal,
      x: newX,
      y: newY
    };

    // Save and Render
    userNotes.push(newNote);
    localStorage.setItem('muddy_sticky_notes', JSON.stringify(userNotes));
    createNoteElement(newNote);
    
    closeNoteModal();
  });

  initStickyWall();

  /* --------------------------------------------------------------------------
     10. Table Reservation Modal Trigger
     -------------------------------------------------------------------------- */
  const resTriggers = document.querySelectorAll('.btn-reserve-trigger');
  const resModal = document.getElementById('reservation-modal');
  const btnCloseModal = document.getElementById('btn-close-modal');
  const resForm = document.getElementById('reservation-form');
  const resSuccessScreen = document.getElementById('res-success-message');
  const btnCloseSuccess = document.getElementById('btn-close-success');

  const openResModal = () => {
    resModal.classList.remove('hidden');
    document.body.classList.add('no-scroll');
    // Set default reservation date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    document.getElementById('res-date').value = tomorrow.toISOString().split('T')[0];
  };

  const closeResModal = () => {
    resModal.classList.add('hidden');
    document.body.classList.remove('no-scroll');
    // reset screens inside modal
    setTimeout(() => {
      resForm.classList.remove('hidden');
      resSuccessScreen.classList.add('hidden');
      resForm.reset();
    }, 300);
  };

  resTriggers.forEach(btn => {
    btn.addEventListener('click', openResModal);
  });

  btnCloseModal.addEventListener('click', closeResModal);
  resModal.addEventListener('click', (e) => {
    if (e.target === resModal) closeResModal();
  });

  // Handle Reservation Form Submit
  resForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Simulate API call and transition to success
    resForm.classList.add('hidden');
    resSuccessScreen.classList.remove('hidden');
  });

  btnCloseSuccess.addEventListener('click', closeResModal);

  /* --------------------------------------------------------------------------
     11. Contact Inquiry Form Submission
     -------------------------------------------------------------------------- */
  const inquiryForm = document.getElementById('inquiry-form');
  const formSuccessMsg = document.getElementById('form-success-msg');

  if (inquiryForm) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Clear inputs and show success text
      inquiryForm.classList.add('hidden');
      formSuccessMsg.classList.remove('hidden');

      setTimeout(() => {
        inquiryForm.reset();
        inquiryForm.classList.remove('hidden');
        formSuccessMsg.classList.add('hidden');
      }, 5000);
    });
  }
});
