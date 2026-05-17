// ===== COPY TO CLIPBOARD =====
function copyToClipboard(text, buttonElement) {
    var feedbackElement = buttonElement.nextElementSibling;

    // Try modern Clipboard API first
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
            showFeedback(feedbackElement);
        }).catch(function () {
            // Fallback if Clipboard API fails
            fallbackCopy(text, feedbackElement);
        });
    } else {
        // Fallback for older browsers
        fallbackCopy(text, feedbackElement);
    }
}

// Fallback copy method using textarea
function fallbackCopy(text, feedbackElement) {
    var textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    textarea.style.top = '-9999px';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();

    try {
        var successful = document.execCommand('copy');
        if (successful) {
            showFeedback(feedbackElement);
        }
    } catch (err) {
        // Silent fail
    }

    document.body.removeChild(textarea);
}

// Show "Disalin!" feedback
function showFeedback(element) {
    element.textContent = 'Disalin!';
    element.classList.add('show');

    setTimeout(function () {
        element.classList.remove('show');
        setTimeout(function () {
            element.textContent = '';
        }, 300);
    }, 2000);
}

// ===== MOBILE NAV TOGGLE =====
document.addEventListener('DOMContentLoaded', function () {
    var navToggle = document.getElementById('navToggle');
    var navMenu = document.getElementById('navMenu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function () {
            navMenu.classList.toggle('active');
        });

        // Close menu when a link is clicked
        var navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(function (link) {
            link.addEventListener('click', function () {
                navMenu.classList.remove('active');
            });
        });
    }

    // Close menu when clicking outside
    document.addEventListener('click', function (event) {
        if (navMenu && navToggle) {
            if (!navMenu.contains(event.target) && !navToggle.contains(event.target)) {
                navMenu.classList.remove('active');
            }
        }
    });
});

// ===== NAVBAR SCROLL EFFECT =====
window.addEventListener('scroll', function () {
    var navbar = document.getElementById('navbar');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.06)';
        }
    }
});
