// Enhanced Dashboard JavaScript functionality

document.addEventListener('DOMContentLoaded', function() {
    console.log('🎨 Enhanced Analytics Dashboard Loading...');

    // Initialize enhanced dashboard
    initializeEnhancedDashboard();

    // Auto-submit country selection on change
    const countrySelect = document.getElementById('country-select');
    if (countrySelect) {
        countrySelect.addEventListener('change', function() {
            showLoadingAnimation();
            this.form.submit();
        });
    }

    // Enhanced loading states
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function() {
            showLoadingAnimation();
        });
    });

    // Initialize tooltips with enhanced styling
    initializeEnhancedTooltips();

    // Add smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';

    // Initialize scroll animations
    initializeScrollAnimations();

    // Create floating print button
    createEnhancedPrintButton();

    console.log('✅ Enhanced Analytics Dashboard loaded successfully');
});

function initializeEnhancedDashboard() {
    // Add enhanced hover effects to cards
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        // Stagger the initial animation
        card.style.animationDelay = `${index * 0.1}s`;

        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
            this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Enhanced table row animations
    const tableRows = document.querySelectorAll('.table tbody tr');
    tableRows.forEach((row, index) => {
        row.style.animationDelay = `${0.5 + (index * 0.05)}s`;
        row.classList.add('fade-in-row');
    });

    // Add hover effects to insight and action items
    const items = document.querySelectorAll('.insight-item, .action-item');
    items.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.borderLeftWidth = '6px';
            this.style.transform = 'translateY(-3px) scale(1.02)';
        });

        item.addEventListener('mouseleave', function() {
            this.style.borderLeftWidth = '4px';
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

function showLoadingAnimation() {
    // Create a beautiful loading overlay
    const loadingOverlay = document.createElement('div');
    loadingOverlay.className = 'loading-overlay';
    loadingOverlay.innerHTML = `
        <div class="loading-spinner">
            <div class="spinner-ring"></div>
            <div class="loading-text">
                <i class="fas fa-chart-line me-2"></i>
                Updating Dashboard...
            </div>
        </div>
    `;

    // Add loading styles
    const style = document.createElement('style');
    style.textContent = `
        .loading-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(10px);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
            animation: fadeInOverlay 0.3s ease-out;
        }

        .loading-spinner {
            text-align: center;
        }

        .spinner-ring {
            width: 60px;
            height: 60px;
            border: 4px solid rgba(37, 99, 235, 0.1);
            border-top: 4px solid #2563eb;
            border-radius: 50%;
            animation: spin 1s linear infinite;
            margin: 0 auto 1rem;
        }

        .loading-text {
            font-size: 1.1rem;
            font-weight: 600;
            color: #2563eb;
            animation: pulse 2s infinite;
        }

        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }

        @keyframes fadeInOverlay {
            from { opacity: 0; }
            to { opacity: 1; }
        }

        @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.7; }
        }

        .fade-in-row {
            animation: fadeInUp 0.6s ease-out both;
        }
    `;

    document.head.appendChild(style);
    document.body.appendChild(loadingOverlay);
}

function initializeEnhancedTooltips() {
    // Enhanced tooltips for badges
    const badges = document.querySelectorAll('.badge');
    badges.forEach(badge => {
        const value = parseFloat(badge.textContent.replace('%', '').replace('+', ''));
        let tooltipText = '';
        let tooltipClass = '';

        if (value > 20) {
            tooltipText = 'Excellent performance - significantly above expectations';
            tooltipClass = 'tooltip-success';
        } else if (value > 0) {
            tooltipText = 'Good performance - positive growth indicator';
            tooltipClass = 'tooltip-success';
        } else if (value > -10) {
            tooltipText = 'Slight decline - monitor closely';
            tooltipClass = 'tooltip-warning';
        } else {
            tooltipText = 'Performance concern - requires attention';
            tooltipClass = 'tooltip-danger';
        }

        badge.setAttribute('title', tooltipText);
        badge.setAttribute('data-bs-toggle', 'tooltip');
        badge.setAttribute('data-bs-custom-class', tooltipClass);
    });

    // Initialize Bootstrap tooltips with custom styling
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    const tooltipList = tooltipTriggerList.map(function(tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl, {
            animation: true,
            delay: { show: 300, hide: 100 },
            html: true
        });
    });

    // Add custom tooltip styles
    const tooltipStyle = document.createElement('style');
    tooltipStyle.textContent = `
        .tooltip-success .tooltip-inner {
            background-color: #059669;
            border-radius: 8px;
            font-weight: 500;
        }
        .tooltip-warning .tooltip-inner {
            background-color: #d97706;
            border-radius: 8px;
            font-weight: 500;
        }
        .tooltip-danger .tooltip-inner {
            background-color: #dc2626;
            border-radius: 8px;
            font-weight: 500;
        }
    `;
    document.head.appendChild(tooltipStyle);
}

function initializeScrollAnimations() {
    // Simple scroll-triggered animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe insight and action items
    const animateElements = document.querySelectorAll('.insight-item, .action-item');
    animateElements.forEach(element => {
        element.style.opacity = '0.7';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        observer.observe(element);
    });
}

function createEnhancedPrintButton() {
    const printBtn = document.createElement('button');
    printBtn.className = 'btn position-fixed enhanced-print-btn';
    printBtn.style.cssText = `
        bottom: 30px;
        right: 30px;
        z-index: 1000;
        width: 60px;
        height: 60px;
        border-radius: 50%;
        background: linear-gradient(135deg, #1f2937, #374151);
        border: none;
        box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        backdrop-filter: blur(10px);
    `;
    printBtn.innerHTML = '<i class="fas fa-print text-white"></i>';
    printBtn.title = 'Print Dashboard';

    printBtn.addEventListener('click', function() {
        window.print();
    });

    printBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1) translateY(-5px)';
        this.style.boxShadow = '0 12px 24px rgba(0, 0, 0, 0.3)';
    });

    printBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1) translateY(0)';
        this.style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.2)';
    });

    document.body.appendChild(printBtn);
}

// Add some visual feedback for form interactions
document.addEventListener('change', function(e) {
    if (e.target.classList.contains('form-select')) {
        e.target.style.background = 'rgba(37, 99, 235, 0.05)';
        setTimeout(() => {
            e.target.style.background = 'rgba(255, 255, 255, 0.9)';
        }, 200);
    }
});

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    if (e.key === 'Tab') {
        // Add focus styles for better accessibility
        const focusStyle = document.createElement('style');
        focusStyle.textContent = `
            *:focus {
                outline: 2px solid #2563eb;
                outline-offset: 2px;
                border-radius: 4px;
            }
        `;
        if (!document.querySelector('#focus-styles')) {
            focusStyle.id = 'focus-styles';
            document.head.appendChild(focusStyle);
        }
    }
});