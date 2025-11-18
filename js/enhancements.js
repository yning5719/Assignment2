// =============================
// GLOBAL WORKSHOP LIST
// =============================
const workshops = [
  "Handtied Bouquet Class",
  "Florist to Be 1",
  "Florist to Be 2",
  "Hobby Class"
];

// =============================
// MAIN INITIALIZATION FUNCTION
// =============================
function initAll() {
    console.log('Initializing all enhancements...');
    
    // Initialize all components safely with existence checks
    initSlider();
    initNavigationMenu();
    initCardHover();
    initProductModals();
    initCarousels();
    initExpandableCards();
    initFormHints();
    initWorkshopFeatures();
	initFormValidation();
	initTestimonialSlider();
	initScrollHero();
	initTitleAnimation();
    
    console.log('All enhancements initialized successfully');
}

// =============================
// SLIDER FUNCTIONALITY
// =============================
function initSlider() {
    const slides = document.getElementById('slides');
    const dots = document.querySelectorAll('.navigation label');
    
    // Check if slider elements exist
    if (!slides || dots.length === 0) {
        console.log('No slider found on this page');
        return;
    }
    
    console.log('Initializing slider...');
    const totalSlides = 5;
    let counter = 1;
    let slideWidth;
    let autoSlideInterval;

    function updateSlideWidth() {
        const slide = document.querySelector('.slide');
        if (slide) {
            slideWidth = slide.clientWidth;
        }
    }

    function moveToSlide(index, smooth = true) {
        slides.style.transition = smooth ? 'margin-left 2s ease-in-out' : 'none';
        slides.style.marginLeft = `-${slideWidth * index}px`;

        dots.forEach(d => d.classList.remove('active'));
        let realIndex = (index - 1 + totalSlides) % totalSlides;
        if (dots[realIndex]) {
            dots[realIndex].classList.add('active');
        }
    }

    function startAutoSlide() {
        autoSlideInterval = setInterval(() => {
            counter++;
            moveToSlide(counter);

            if (counter === totalSlides + 1) {
                setTimeout(() => {
                    slides.style.transition = 'none';
                    counter = 1;
                    moveToSlide(counter, false);
                }, 2000);
            }

            if (counter === 0) {
                setTimeout(() => {
                    slides.style.transition = 'none';
                    counter = totalSlides;
                    moveToSlide(counter, false);
                }, 2000);
            }
        }, 4000);
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            clearInterval(autoSlideInterval);
            counter = index + 1;
            moveToSlide(counter);
            startAutoSlide();
        });
    });

    window.addEventListener('resize', updateSlideWidth);
    updateSlideWidth();
    moveToSlide(counter);
    startAutoSlide();
}

// =============================
// NAVIGATION MENU FUNCTIONALITY
// =============================
function initNavigationMenu() {
    const navItems = document.querySelectorAll('nav li');
    
    if (navItems.length === 0) {
        console.log('No navigation found on this page');
        return;
    }
    
    console.log('Initializing navigation menu...');
    let menuCloseTimer;

    function showSubmenu(submenu) {
        clearTimeout(menuCloseTimer);
        hideAllSubmenus();
        if (submenu) {
            submenu.style.display = 'block';
        }
    }

    function hideAllSubmenus() {
        const allSubmenus = document.querySelectorAll('.submenu');
        allSubmenus.forEach(submenu => {
            submenu.style.display = 'none';
        });
    }

    function hideSubmenuWithDelay(submenu) {
        menuCloseTimer = setTimeout(() => {
            if (submenu) {
                submenu.style.display = 'none';
            }
        }, 200);
    }

    function cancelMenuClose() {
        clearTimeout(menuCloseTimer);
    }

    navItems.forEach(navItem => {
        const submenu = navItem.querySelector('.submenu');
        
        if (submenu) {
            navItem.addEventListener('mouseenter', function() {
                showSubmenu(submenu);
            });

            navItem.addEventListener('mouseleave', function() {
                hideSubmenuWithDelay(submenu);
            });

            submenu.addEventListener('mouseenter', function() {
                cancelMenuClose();
            });

            submenu.addEventListener('mouseleave', function() {
                hideSubmenuWithDelay(submenu);
            });
        }
    });

    document.addEventListener('click', function(event) {
        if (!event.target.closest('nav li')) {
            hideAllSubmenus();
        }
    });

    const menuToggle = document.getElementById('menu-toggle');
    if (menuToggle) {
        menuToggle.addEventListener('change', function() {
            if (!this.checked) {
                hideAllSubmenus();
            }
        });
    }

    window.addEventListener('resize', function() {
        hideAllSubmenus();
    });
}

// =============================
// PRODUCT MODALS FUNCTIONALITY
// =============================
function initProductModals() {
    const modal = document.querySelectorAll('.modal');
    
    if (modal.length === 0) {
        console.log('No product modals found on this page');
        return;
    }
    
    console.log('Initializing product modals...');
    const cardBtn = document.querySelectorAll('.card__product');
    const modalClose = document.querySelectorAll('.modal__close');
    const modalCard = document.querySelectorAll('.modal__card');

    let activeModal = (modalClick) => {
        modal[modalClick].classList.add('active-modal');
    }

    cardBtn.forEach((cardBtn, i) => {
        cardBtn.addEventListener('click', () => {
            activeModal(i);
        });
    });

    modalClose.forEach((modalClose) => {
        modalClose.addEventListener('click', () => {
            modal.forEach((modalRemove) => {
                modalRemove.classList.remove('active-modal');
            });
        });
    });

    modal.forEach((modal) => {
        modal.addEventListener('click', () => {
            modal.classList.remove('active-modal');
        });
    });

    modalCard.forEach((modalCard) => {
        modalCard.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            modal.forEach((modalRemove) => {
                modalRemove.classList.remove('active-modal');
            });
        }
    });
}

// =============================
// CAROUSEL FUNCTIONALITY
// =============================
function initCarousels() {
    const carouselContainers = document.querySelectorAll('.carousel-container');
    
    if (carouselContainers.length === 0) {
        console.log('No carousels found on this page');
        return;
    }
    
    console.log('Initializing carousels...');
    
    carouselContainers.forEach(container => {
        const tracks = container.querySelectorAll('.carousel__content');
        
        tracks.forEach(track => {
            const images = [...track.children];
            
            if (images.length > 0 && !track.classList.contains('cloned')) {
                for (const image of images) {
                    track.appendChild(image.cloneNode(true));
                }
                track.classList.add('cloned');
            }
        });
    });
}

// =============================
// EXPANDABLE CARDS FUNCTIONALITY
// =============================
function initExpandableCards() {
    const cardItems = document.querySelectorAll('.card-item');
    
    if (cardItems.length === 0) {
        console.log('No expandable cards found on this page');
        return;
    }
    
    console.log('Initializing expandable cards...');
    
    cardItems.forEach(item => {
        item.addEventListener('click', () => {
            document.querySelectorAll('.card-item').forEach(i => i.classList.remove('active'));
            item.classList.add('active');
        });
    });
    
    if (cardItems.length > 0 && !document.querySelector('.card-item.active')) {
        cardItems[0].classList.add('active');
    }
}

// =============================
// CARD HOVER FUNCTIONALITY
// =============================
function initCardHover() {
    const boxes = document.querySelectorAll('.box2');
    
    if (boxes.length === 0) {
        console.log('No box2 elements found on this page');
        return;
    }
    
    console.log('Initializing card hover effects...');
    
    boxes.forEach(box => {
        box.addEventListener('mouseenter', function() {
            const img = this.querySelector('img');
            const overlay = this.querySelector('.overlay');
            
            if (img && overlay) {
                img.style.transform = 'scale(1.1)';
                overlay.style.height = '100%';
            }
        });
        
        box.addEventListener('mouseleave', function() {
            const img = this.querySelector('img');
            const overlay = this.querySelector('.overlay');
            
            if (img && overlay) {
                img.style.transform = 'scale(1)';
                overlay.style.height = '0';
            }
        });
        
        box.addEventListener('touchstart', function(e) {
            e.preventDefault();
            const img = this.querySelector('img');
            const overlay = this.querySelector('.overlay');
            
            if (img && overlay) {
                if (overlay.style.height === '100%') {
                    img.style.transform = 'scale(1)';
                    overlay.style.height = '0';
                } else {
                    img.style.transform = 'scale(1.1)';
                    overlay.style.height = '100%';
                }
            }
        });
    });
}

// =============================
// FORM HINTS FUNCTIONALITY
// =============================
function initFormHints() {
    const formInputs = document.querySelectorAll('.form-input');
    
    if (formInputs.length === 0) {
        console.log('No form inputs found on this page');
        return;
    }
    
    console.log('Initializing form hints...');
    
    formInputs.forEach(input => {
        const hint = input.nextElementSibling;
        
        if (hint && hint.classList.contains('form-hint')) {
            
            input.addEventListener('focus', () => {
                hint.style.display = 'block';
            });
            
            input.addEventListener('blur', () => {
                setTimeout(() => {
                    if (!input.matches(':hover')) {
                        hint.style.display = 'none';
                    }
                }, 100);
            });
        }
    });
}

// =============================
// WORKSHOP FEATURES FUNCTIONALITY
// =============================
/* =====================================================
   MAIN INITIALIZER
===================================================== */
function initWorkshopFeatures() {
    console.log('Initializing workshop features...');

    // Only run form-related setup if form elements exist
    const hasWorkshopElements = document.getElementById("section") || document.getElementById("enquiry");
    if (hasWorkshopElements) {
        populateWorkshopDropdown();

        // Delay to allow dropdown population
        setTimeout(() => {
            prefillWorkshopAndSubject();
            setupAutoSubject();
            setupEnquirySubject();
            prefillEnquiryFromSession();
        }, 100);
    }

    // Run on every page — handles all Enquiry buttons
    setupEnquiryButtons();

    // Setup workshop registration buttons
    const workshopButtons = document.querySelectorAll(".register-btn");
    if (workshopButtons.length > 0) {
        workshopButtons.forEach(btn => {
            // Prevent duplicate listeners
            btn.replaceWith(btn.cloneNode(true));
        });

        document.querySelectorAll(".register-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const workshopName = btn.getAttribute("data-workshop");
                if (workshopName) {
                    saveWorkshopSelection(workshopName);
                }
            });
        });
    }
}

/* =====================================================
   WORKSHOP DROPDOWN FUNCTIONS
===================================================== */
function populateWorkshopDropdown() {
    console.log('Populating workshop dropdowns...');

    const dropdown = document.getElementById("section");
    if (dropdown) {
        dropdown.innerHTML = '<option value="">Select Workshop Section</option>';
        if (typeof workshops !== "undefined" && Array.isArray(workshops)) {
            workshops.forEach(ws => {
                const opt = document.createElement("option");
                opt.value = ws;
                opt.textContent = ws;
                dropdown.appendChild(opt);
            });
        }
        console.log('Workshop section dropdown populated');
    }

    // Populate enquiry.html dropdown
    const enquiryDropdown = document.getElementById("enquiry");
    if (enquiryDropdown) {
        const enquiries = [
            { value: "hand bouquet", text: "Handtied Bouquet" },
            { value: "decorations", text: "Decorations" },
            { value: "workshop", text: "Workshop" },
            { value: "membership", text: "Membership" },
            { value: "promotion", text: "Promotion" },
            { value: "others", text: "Others" }
        ];

        enquiryDropdown.innerHTML = '<option value="">Select Enquiry</option>';
        enquiries.forEach(item => {
            const opt = document.createElement("option");
            opt.value = item.value;
            opt.textContent = item.text;
            enquiryDropdown.appendChild(opt);
        });
        console.log('Enquiry dropdown populated');
    }
}

/* =====================================================
   WORKSHOP → REGISTER PAGE LOGIC
===================================================== */
function saveWorkshopSelection(workshopName) {
    if (!workshopName) return;
    console.log('Saving workshop selection:', workshopName);
    sessionStorage.setItem("selectedWorkshop", workshopName);
    window.location.href = "register.html";
}

function prefillWorkshopAndSubject() {
    const selectedWorkshop = sessionStorage.getItem("selectedWorkshop");
    if (!selectedWorkshop) return;

    const subjectInput = document.getElementById("subject");
    const sectionDropdown = document.getElementById("section");

    if (subjectInput) {
        subjectInput.value = `RE: Register on ${selectedWorkshop}`;
        console.log('Subject prefilled:', subjectInput.value);
    }

    if (sectionDropdown) {
        Array.from(sectionDropdown.options).forEach(opt => {
            if (opt.value === selectedWorkshop) opt.selected = true;
        });
    }

    sessionStorage.removeItem("selectedWorkshop");
    console.log('Workshop selection cleared from session storage');
}

function setupAutoSubject() {
    const sectionDropdown = document.getElementById("section");
    const subjectInput = document.getElementById("subject");

    if (sectionDropdown && subjectInput) {
        sectionDropdown.addEventListener("change", () => {
            subjectInput.value = sectionDropdown.value
                ? `RE: Register on ${sectionDropdown.value}`
                : "";
        });
        console.log('Workshop auto-subject setup complete');
    }
}

/* =====================================================
   ENQUIRY PAGE LOGIC
===================================================== */
function setupEnquirySubject() {
    const enquiryDropdown = document.getElementById("enquiry");
    const subjectInput = document.getElementById("subject");

    if (enquiryDropdown && subjectInput) {
        enquiryDropdown.addEventListener("change", () => {
            if (enquiryDropdown.value !== "") {
                const selectedText = enquiryDropdown.options[enquiryDropdown.selectedIndex].text;
                subjectInput.value = `RE: Enquiry on ${selectedText}`;
            } else {
                subjectInput.value = "";
            }
        });
        console.log('Enquiry auto-subject setup complete');
    }
}

/* =====================================================
   UNIVERSAL ENQUIRY REDIRECT HANDLER
   Works for product1.html, product2.html, workshop.html, promotion.html
===================================================== */
function setupEnquiryButtons() {
    const enquiryLinks = document.querySelectorAll('.social a[href="enquiry.html"], .modal__button');
    if (enquiryLinks.length === 0) return;

    console.log('Setting up enquiry buttons...');
    const pageName = window.location.pathname.split("/").pop().toLowerCase();
    let enquiryType = "others";
    let subjectText = "RE: General Enquiry";

    if (pageName.includes("product1")) {
        enquiryType = "hand bouquet";
        subjectText = "RE: Enquiry on Handtied Bouquet";
    } else if (pageName.includes("product2")) {
        enquiryType = "decorations";
        subjectText = "RE: Enquiry on Decorations";
    } else if (pageName.includes("promotion")) {
        enquiryType = "promotion";
        subjectText = "RE: Enquiry on Promotion";
    } else if (pageName.includes("workshop")) {
        enquiryType = "workshop";
        subjectText = "RE: Enquiry on Workshop";
    }

    enquiryLinks.forEach(link => {
        // Prevent duplicate listeners
        const newLink = link.cloneNode(true);
        link.parentNode.replaceChild(newLink, link);

        newLink.addEventListener("click", (e) => {
            e.preventDefault();
            console.log('Enquiry clicked → saving type:', enquiryType);
            sessionStorage.setItem("autoEnquiryType", enquiryType);
            sessionStorage.setItem("autoSubjectText", subjectText);
            window.location.href = "enquiry.html";
        });
    });
}

/* =====================================================
   PREFILL ENQUIRY FORM ON enquiry.html
===================================================== */
function prefillEnquiryFromSession() {
    const enquiryDropdown = document.getElementById("enquiry");
    const subjectInput = document.getElementById("subject");
    const savedType = sessionStorage.getItem("autoEnquiryType");
    const savedSubject = sessionStorage.getItem("autoSubjectText");

    if (!savedType && !savedSubject) return;

    console.log('Prefilling enquiry form with:', savedType, savedSubject);

    if (enquiryDropdown && savedType) {
        setTimeout(() => {
            Array.from(enquiryDropdown.options).forEach(opt => {
                if (opt.value === savedType) opt.selected = true;
            });
        }, 150);
    }

    if (subjectInput && savedSubject) {
        subjectInput.value = savedSubject;
    }

    sessionStorage.removeItem("autoEnquiryType");
    sessionStorage.removeItem("autoSubjectText");
}

/* =====================================================
   INITIALIZATION
===================================================== */
document.addEventListener("DOMContentLoaded", initWorkshopFeatures);


// =============================
// FORM VALIDATION FUNCTIONALITY
// =============================
function initFormValidation() {
    const form = document.getElementById("registrationForm");
    
    if (!form) {
        console.log("Registration form not found on this page");
        return;
    }

    console.log('Initializing form validation...');

    function setFieldError(id, message) {
        const field = document.getElementById(id);
        if (field) {
            field.style.border = "2px solid red";
            field.title = message;
        }
    }

    function clearFieldErrors() {
        const inputs = form.querySelectorAll("input, select, textarea");
        inputs.forEach(input => {
            input.style.border = "";
            input.title = "";
        });
    }

    function scrollToFirstError() {
        const firstErrorField = form.querySelector('[style*="border: 2px solid red"]');
        if (firstErrorField) {
            firstErrorField.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'center' 
            });
            firstErrorField.focus();
        }
    }

    function isAlphabetic(value, maxLength = 25) {
        if (typeof value !== 'string') return false;
        return /^[A-Za-z ]+$/.test(value) && value.length <= maxLength && value.length > 0;
    }

    function isEmail(value) {
        if (typeof value !== 'string') return false;
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }

    function isPhone(value) {
        if (typeof value !== 'string') return false;
        return /^[0-9]{10}$/.test(value);
    }

    function isPostcode(value) {
        if (typeof value !== 'string') return false;
        return /^[0-9]{5}$/.test(value);
    }

    function isParticipantNumber(value) {
        if (typeof value !== 'string') return false;
        return /^[0-9]{1,2}$/.test(value);
    }

    function isSubjectValid(value) {
        if (typeof value !== 'string') return false;
        return value.trim().length > 0 && value.trim().length <= 100;
    }

    form.addEventListener("submit", function (event) {
        clearFieldErrors();
        let errorMsg = "";

        const firstName = document.getElementById("firstName")?.value.trim() || "";
        const lastName = document.getElementById("lastName")?.value.trim() || "";
        const email = document.getElementById("email")?.value.trim() || "";
        const phone = document.getElementById("phone")?.value.trim() || "";
        const street = document.getElementById("street")?.value.trim() || "";
        const city = document.getElementById("city")?.value.trim() || "";
        const state = document.getElementById("state")?.value.trim() || "";
        const postcode = document.getElementById("postcode")?.value.trim() || "";
        const section = document.getElementById("section")?.value.trim() || "";
        const dateFrom = document.getElementById("workshopDateFrom")?.value.trim() || "";
        const dateTo = document.getElementById("workshopDateTo")?.value.trim() || "";
        const participants = document.getElementById("participants")?.value.trim() || "";
        const subject = document.getElementById("subject")?.value.trim() || "";

        // Validation checks
        if (!isAlphabetic(firstName)) {
            errorMsg += "• Invalid first name (alphabetic only, max 25 chars)\n";
            setFieldError("firstName", "Invalid first name");
        }
        if (!isAlphabetic(lastName)) {
            errorMsg += "• Invalid last name (alphabetic only, max 25 chars)\n";
            setFieldError("lastName", "Invalid last name");
        }
        if (!isEmail(email)) {
            errorMsg += "• Invalid email format\n";
            setFieldError("email", "Invalid email");
        }
        if (!isPhone(phone)) {
            errorMsg += "• Phone number must be 10 digits\n";
            setFieldError("phone", "10 digits only");
        }
        if (street === "") {
            errorMsg += "• Street address is required\n";
            setFieldError("street", "Street address required");
        }
        if (city === "") {
            errorMsg += "• City/Town is required\n";
            setFieldError("city", "City required");
        }
        if (state === "") {
            errorMsg += "• State must be selected\n";
            setFieldError("state", "State required");
        }
        if (!isPostcode(postcode)) {
            errorMsg += "• Postcode must be exactly 5 digits\n";
            setFieldError("postcode", "Exactly 5 digits");
        }
        if (section === "") {
            errorMsg += "• Please select a workshop section\n";
            setFieldError("section", "Select a section");
        }
        if (dateFrom === "") {
            errorMsg += "• Please select a start date\n";
            setFieldError("workshopDateFrom", "Start date required");
        }
        if (dateTo === "") {
            errorMsg += "• Please select an end date\n";
            setFieldError("workshopDateTo", "End date required");
        }
        if (dateFrom && dateTo && dateFrom > dateTo) {
            errorMsg += "• 'From' date cannot be after 'To' date\n";
            setFieldError("workshopDateFrom", "Invalid date range");
            setFieldError("workshopDateTo", "Invalid date range");
        }
        if (!isParticipantNumber(participants)) {
            errorMsg += "• Number of participants must be 1–2 digits\n";
            setFieldError("participants", "1–2 digit number only");
        }
        if (!isSubjectValid(subject)) {
            errorMsg += "• Subject is required and cannot exceed 100 characters\n";
            setFieldError("subject", "Subject required (max 100 chars)");
        }

        if (errorMsg !== "") {
            event.preventDefault();
            alert("⚠️ Please fix the following errors:\n\n" + errorMsg);
            
            setTimeout(() => {
                scrollToFirstError();
            }, 100);
        } else {
            alert("Form is valid. Opening your email client...");
            setTimeout(() => {
                form.reset();
                clearFieldErrors();
            }, 2000);
        }
    });
}

function initTestimonialSlider() {
  const cards = document.querySelectorAll(".testimonial__card");
  const nextBtn = document.getElementById("nextBtn");
  const prevBtn = document.getElementById("prevBtn");

  if (!cards.length || !nextBtn || !prevBtn) return;

  let current = 0;

  function updateCards() {
    cards.forEach(card => card.classList.remove("prev", "active", "next"));

    cards[current].classList.add("active");

    const next = (current + 1) % cards.length;
    const prev = (current - 1 + cards.length) % cards.length;

    cards[next].classList.add("next");
    cards[prev].classList.add("prev");
  }

  nextBtn.addEventListener("click", () => {
    current = (current + 1) % cards.length;
    updateCards();
  });

  prevBtn.addEventListener("click", () => {
    current = (current - 1 + cards.length) % cards.length;
    updateCards();
  });

  // Initialize the slider on load
  updateCards();
}

// Hide/Show Hero
function initScrollHero() {
    const heroSection = document.querySelector(".hero");
    const navbar = document.getElementById("navbar");

    if (!heroSection) {
        console.log("Hero section not found.");
        return;
    }

    // Hero behaves like modal banner
    heroSection.style.backgroundAttachment = "fixed";
    heroSection.style.transition = "opacity 0.4s ease";

    // Navbar must ALWAYS stay visible
    if (navbar) {
        navbar.style.position = "fixed";
        navbar.style.top = "0";
        navbar.style.width = "100%";
        navbar.style.zIndex = "999";
    }

    window.addEventListener("scroll", () => {
        const scrollY = window.scrollY;

        // Fade out hero gradually as the user scrolls
        let opacity = 1 - scrollY / 400;
        if (opacity < 0) opacity = 0;
        if (opacity > 1) opacity = 1;

        heroSection.style.opacity = opacity;
    });
}

// Typing animation for page titles
function initTypingAnimation() {
    const titleElement = document.getElementById('page-title');
    
    // Safety check - exit if element doesn't exist
    if (!titleElement) {
        console.log('No page-title element found for typing animation');
        return;
    }
    
    // Safety check - ensure element is visible and has no existing animation
    if (titleElement.style.visibility === 'hidden' || titleElement.offsetParent === null) {
        console.log('Page-title element is not visible, skipping animation');
        return;
    }
    
    console.log('Initializing typing animation...');
    
    const originalText = titleElement.textContent.trim();
    const titleText = originalText || "Workshop Registration"; // Fallback text
    
    // Clear existing content
    titleElement.textContent = '';
    titleElement.style.visibility = 'visible'; // Ensure it's visible
    
    let index = 0;
    let titleInterval;

    function typeTitle() {
        // Safety check - ensure element still exists
        if (!document.getElementById('page-title')) {
            clearInterval(titleInterval);
            console.log('Page-title element removed during animation, stopping');
            return;
        }
        
        // Add next character
        titleElement.textContent = titleText.slice(0, index);
        index++;

        // Stop when finished
        if (index > titleText.length) {
            clearInterval(titleInterval);
            console.log('Typing animation completed');
            
            // Optional: Add blinking cursor effect after completion
            addBlinkingCursor(titleElement);
        }
    }

    // Start typing with error handling
    try {
        titleInterval = setInterval(typeTitle, 120);
        console.log('Typing animation started');
    } catch (error) {
        console.error('Error starting typing animation:', error);
        // Fallback: show full text immediately
        titleElement.textContent = titleText;
    }
}

function addBlinkingCursor(element) {
    if (!element) return;
    
    const cursor = document.createElement('span');
    cursor.textContent = '|';
    cursor.className = 'typing-cursor';
    cursor.style.animation = 'blink 1s infinite';
    element.appendChild(cursor);
    
    // Add CSS for blinking animation if not already present
    if (!document.querySelector('style[data-typing-cursor]')) {
        const style = document.createElement('style');
        style.setAttribute('data-typing-cursor', 'true');
        style.textContent = `
            @keyframes blink {
                0%, 50% { opacity: 1; }
                51%, 100% { opacity: 0; }
            }
            .typing-cursor {
                color: currentColor;
                font-weight: normal;
                margin-left: 2px;
            }
        `;
        document.head.appendChild(style);
    }
}

function initAdvancedTypingAnimation() {
    const titleElement = document.getElementById('page-title');
    
    if (!titleElement) {
        console.log('No page-title element found for advanced typing animation');
        return;
    }
    
    // Configuration
    const config = {
        text: titleElement.textContent.trim(),
        speed: 120, // milliseconds per character
        cursor: true, // Add blinking cursor
        loop: false, // Loop animation (not recommended for titles)
        onComplete: function() {
            console.log('Advanced typing animation completed');
        }
    };
    
    console.log('Initializing advanced typing animation with config:', config);
    
    // Clear existing content and prepare
    titleElement.textContent = '';
    titleElement.style.visibility = 'visible';
    
    let index = 0;
    let animationInterval;

    function typeCharacter() {
        // Safety checks
        if (!document.contains(titleElement)) {
            clearInterval(animationInterval);
            console.warn('Title element detached from DOM during animation');
            return;
        }
        
        if (index >= config.text.length) {
            clearInterval(animationInterval);
            
            // Add cursor if enabled
            if (config.cursor) {
                addBlinkingCursor(titleElement);
            }
            
            // Call completion callback
            if (typeof config.onComplete === 'function') {
                config.onComplete();
            }
            
            return;
        }
        
        // Add next character with error handling
        try {
            titleElement.textContent = config.text.slice(0, index + 1);
            index++;
        } catch (error) {
            console.error('Error in typing animation:', error);
            clearInterval(animationInterval);
            titleElement.textContent = config.text; // Show full text as fallback
        }
    }

    // Start animation with error boundary
    try {
        animationInterval = setInterval(typeCharacter, config.speed);
    } catch (error) {
        console.error('Failed to start typing animation:', error);
        titleElement.textContent = config.text; // Fallback
    }
}

function initTitleAnimation() {
    const titleElement = document.getElementById('page-title');
    
    if (!titleElement) {
        console.log('Page-title element not found, skipping animation');
        return false;
    }
    
    // Check if animation should run (not on slow devices, etc.)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        console.log('Reduced motion preferred, skipping typing animation');
        return false;
    }
    
    // Choose which version to use
    if (titleElement.textContent.length > 50) {
        console.log('Text too long for animation, showing immediately');
        return false;
    }
    
    // Use the advanced version for better features
    initAdvancedTypingAnimation();
    return true;
}

// =============================
// FINAL INITIALIZATION
// =============================
document.addEventListener('DOMContentLoaded', function() {
    initAll();
});
