// Theme Management
class ThemeManager {
  constructor() {
    this.theme = localStorage.getItem('theme') || 'light';
    this.init();
  }

  init() {
    this.applyTheme();
    this.setupToggle();
  }

  applyTheme() {
    document.documentElement.setAttribute('data-theme', this.theme);
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
      const icon = themeToggle.querySelector('i');
      icon.className = this.theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
  }

  toggleTheme() {
    this.theme = this.theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('theme', this.theme);
    this.applyTheme();
  }

  setupToggle() {
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', () => this.toggleTheme());
    }
  }
}

// Tab Management
class TabManager {
  constructor() {
    this.activeTab = 'home';
    this.init();
  }

  init() {
    this.setupTabListeners();
    this.showTab(this.activeTab);
  }

  setupTabListeners() {
    const navLinks = document.querySelectorAll('.nav-link[data-tab]');
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const tabName = link.getAttribute('data-tab');
        this.showTab(tabName);
      });
    });
  }

  showTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
      tab.classList.remove('active');
    });

    // Remove active class from all nav links
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active');
    });

    // Show selected tab
    const selectedTab = document.getElementById(tabName);
    if (selectedTab) {
      selectedTab.classList.add('active');
    }

    // Add active class to corresponding nav link
    const selectedNavLink = document.querySelector(`[data-tab="${tabName}"]`);
    if (selectedNavLink) {
      selectedNavLink.classList.add('active');
    }

    this.activeTab = tabName;
  }
}

// Visitor Counter
class VisitorCounter {
  constructor() {
    this.init();
  }

  async init() {
    await this.incrementVisitor();
    await this.updateDisplay();
  }

  async incrementVisitor() {
    try {
      const response = await fetch('/api/visitors/increment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (!response.ok) {
        throw new Error('Failed to increment visitor count');
      }
    } catch (error) {
      console.error('Error incrementing visitor count:', error);
    }
  }

  async updateDisplay() {
    try {
      const response = await fetch('/api/visitors');
      if (!response.ok) {
        throw new Error('Failed to fetch visitor count');
      }
      
      const data = await response.json();
      const counterElement = document.getElementById('visitorCount');
      if (counterElement) {
        this.animateCounter(counterElement, data.count);
      }
    } catch (error) {
      console.error('Error fetching visitor count:', error);
      const counterElement = document.getElementById('visitorCount');
      if (counterElement) {
        counterElement.textContent = 'Error';
      }
    }
  }

  animateCounter(element, targetCount) {
    const duration = 1000; // 1 second
    const startTime = Date.now();
    const startCount = 0;

    const updateCounter = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentCount = Math.floor(startCount + (targetCount - startCount) * easeOutQuart);
      
      element.textContent = currentCount.toLocaleString();
      
      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      }
    };

    updateCounter();
  }
}

// Registration Form Handler
class RegistrationForm {
  constructor() {
    this.form = document.getElementById('registrationForm');
    this.init();
  }

  init() {
    if (this.form) {
      this.form.addEventListener('submit', (e) => this.handleSubmit(e));
      this.setupValidation();
    }
  }

  setupValidation() {
    const inputs = this.form.querySelectorAll('input');
    inputs.forEach(input => {
      input.addEventListener('blur', () => this.validateField(input));
      input.addEventListener('input', () => this.clearError(input));
    });
  }

  validateField(input) {
    const value = input.value.trim();
    const fieldName = input.name;
    let isValid = true;
    let errorMessage = '';

    switch (fieldName) {
      case 'name':
        if (!value) {
          errorMessage = 'Name is required';
          isValid = false;
        } else if (value.length < 2) {
          errorMessage = 'Name must be at least 2 characters';
          isValid = false;
        }
        break;

      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!value) {
          errorMessage = 'Email is required';
          isValid = false;
        } else if (!emailRegex.test(value)) {
          errorMessage = 'Please enter a valid email address';
          isValid = false;
        }
        break;

      case 'phone':
        if (value && !/^[\+]?[1-9][\d]{0,15}$/.test(value.replace(/[\s\-\(\)]/g, ''))) {
          errorMessage = 'Please enter a valid phone number';
          isValid = false;
        }
        break;
    }

    this.showFieldError(input, errorMessage);
    return isValid;
  }

  showFieldError(input, message) {
    const errorElement = document.getElementById(`${input.name}Error`);
    if (errorElement) {
      errorElement.textContent = message;
    }
    
    if (message) {
      input.style.borderColor = '#e74c3c';
    } else {
      input.style.borderColor = '';
    }
  }

  clearError(input) {
    this.showFieldError(input, '');
  }

  async handleSubmit(e) {
    e.preventDefault();
    
    // Validate all fields
    const inputs = this.form.querySelectorAll('input[required]');
    let isFormValid = true;
    
    inputs.forEach(input => {
      if (!this.validateField(input)) {
        isFormValid = false;
      }
    });

    if (!isFormValid) {
      return;
    }

    // Prepare form data
    const formData = new FormData(this.form);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (response.ok) {
        this.showSuccess();
      } else {
        this.showError(result.error || 'Registration failed');
      }
    } catch (error) {
      console.error('Registration error:', error);
      this.showError('Network error. Please try again.');
    }
  }

  showSuccess() {
    this.form.style.display = 'none';
    const successMessage = document.getElementById('successMessage');
    if (successMessage) {
      successMessage.style.display = 'block';
    }
  }

  showError(message) {
    alert(message); // Simple error display - can be enhanced with a modal
  }
}

// Utility Functions
function switchTab(tabName) {
  if (window.tabManager) {
    window.tabManager.showTab(tabName);
  }
}

function scrollToFooter() {
  document.querySelector('.footer').scrollIntoView({ 
    behavior: 'smooth' 
  });
}

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  // Initialize all components
  window.themeManager = new ThemeManager();
  window.tabManager = new TabManager();
  window.visitorCounter = new VisitorCounter();
  window.registrationForm = new RegistrationForm();
  
  console.log('Team Wolf Registration Portal initialized successfully!');
});
