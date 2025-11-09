// FAQ page functionality

// FAQ search functionality
const faqSearch = document.getElementById('faq-search');
if (faqSearch) {
    faqSearch.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const faqItems = document.querySelectorAll('.faq-item');
        
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question span').textContent.toLowerCase();
            const answer = item.querySelector('.faq-answer p').textContent.toLowerCase();
            
            if (question.includes(searchTerm) || answer.includes(searchTerm)) {
                item.style.display = 'block';
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
                
                // Highlight search term
                if (searchTerm && searchTerm.length > 2) {
                    highlightSearchTerm(item, searchTerm);
                }
            } else {
                item.style.opacity = '0';
                item.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    if (!question.includes(searchTerm) && !answer.includes(searchTerm)) {
                        item.style.display = 'none';
                    }
                }, 300);
            }
        });
    });
}

// Highlight search terms
function highlightSearchTerm(element, term) {
    const questionElement = element.querySelector('.faq-question span');
    const answerElement = element.querySelector('.faq-answer p');
    
    [questionElement, answerElement].forEach(el => {
        if (el) {
            const originalText = el.textContent;
            const regex = new RegExp(`(${term})`, 'gi');
            const highlightedText = originalText.replace(regex, '<mark style="background-color: #00ff88; color: #000000; padding: 0 2px; border-radius: 2px;">$1</mark>');
            el.innerHTML = highlightedText;
        }
    });
}

// FAQ Category switching
document.querySelectorAll('.category-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        const category = tab.dataset.category;
        
        // Update active tab
        document.querySelectorAll('.category-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        // Show/hide FAQ categories
        document.querySelectorAll('.faq-category').forEach(categoryEl => {
            if (categoryEl.dataset.category === category) {
                categoryEl.style.display = 'block';
                
                // Animate FAQ items
                const faqItems = categoryEl.querySelectorAll('.faq-item');
                faqItems.forEach((item, index) => {
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(20px)';
                    
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, index * 100);
                });
            } else {
                categoryEl.style.display = 'none';
            }
        });
    });
});

// FAQ accordion functionality (enhanced)
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
        const faqItem = question.parentElement;
        const faqAnswer = faqItem.querySelector('.faq-answer');
        const icon = question.querySelector('i');
        const isActive = faqAnswer.classList.contains('active');
        
        // Close all other FAQ items in the current category
        const currentCategory = question.closest('.faq-category');
        if (currentCategory) {
            currentCategory.querySelectorAll('.faq-item').forEach(item => {
                if (item !== faqItem) {
                    const otherAnswer = item.querySelector('.faq-answer');
                    const otherIcon = item.querySelector('i');
                    otherAnswer.classList.remove('active');
                    otherIcon.classList.remove('fa-minus');
                    otherIcon.classList.add('fa-plus');
                    item.classList.remove('active');
                }
            });
        }
        
        // Toggle current FAQ item
        if (isActive) {
            faqAnswer.classList.remove('active');
            icon.classList.remove('fa-minus');
            icon.classList.add('fa-plus');
            faqItem.classList.remove('active');
        } else {
            faqAnswer.classList.add('active');
            icon.classList.remove('fa-plus');
            icon.classList.add('fa-minus');
            faqItem.classList.add('active');
        }
    });
});

// Support card hover effects
const supportCard = document.querySelector('.support-card');
if (supportCard) {
    supportCard.addEventListener('mouseenter', () => {
        supportCard.style.transform = 'translateY(-5px)';
        supportCard.style.boxShadow = '0 20px 40px rgba(0, 255, 136, 0.1)';
    });
    
    supportCard.addEventListener('mouseleave', () => {
        supportCard.style.transform = 'translateY(0)';
        supportCard.style.boxShadow = 'none';
    });
}

// FAQ item hover effects
document.querySelectorAll('.faq-item').forEach(item => {
    item.addEventListener('mouseenter', () => {
        if (!item.classList.contains('active')) {
            item.style.backgroundColor = '#1a1a1a';
        }
    });
    
    item.addEventListener('mouseleave', () => {
        if (!item.classList.contains('active')) {
            item.style.backgroundColor = '';
        }
    });
});

// Category tab hover effects
document.querySelectorAll('.category-tab').forEach(tab => {
    tab.addEventListener('mouseenter', () => {
        if (!tab.classList.contains('active')) {
            tab.style.borderColor = '#555555';
            tab.style.backgroundColor = '#1a1a1a';
        }
    });
    
    tab.addEventListener('mouseleave', () => {
        if (!tab.classList.contains('active')) {
            tab.style.borderColor = '#333333';
            tab.style.backgroundColor = 'transparent';
        }
    });
});

// Animate FAQ items on page load
const faqObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

// Observe FAQ items
document.querySelectorAll('.faq-item').forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(30px)';
    item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    item.style.transitionDelay = `${index * 0.05}s`;
    faqObserver.observe(item);
});

// Auto-expand first FAQ item
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        const firstFaqQuestion = document.querySelector('.faq-category[data-category="general"] .faq-question');
        if (firstFaqQuestion) {
            firstFaqQuestion.click();
        }
    }, 1000);
});

// Add keyboard navigation for FAQ
document.addEventListener('keydown', (e) => {
    const activeFaqItem = document.querySelector('.faq-item.active');
    
    if (e.key === 'ArrowDown' && activeFaqItem) {
        e.preventDefault();
        const nextItem = activeFaqItem.nextElementSibling;
        if (nextItem && nextItem.classList.contains('faq-item')) {
            nextItem.querySelector('.faq-question').click();
        }
    }
    
    if (e.key === 'ArrowUp' && activeFaqItem) {
        e.preventDefault();
        const prevItem = activeFaqItem.previousElementSibling;
        if (prevItem && prevItem.classList.contains('faq-item')) {
            prevItem.querySelector('.faq-question').click();
        }
    }
});

// Contact support button animations
document.querySelectorAll('.support-actions .btn-primary, .support-actions .btn-secondary').forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Add click animation
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 150);
        
        console.log('Support action clicked:', button.textContent);
    });
});

console.log('FAQ page loaded successfully!');