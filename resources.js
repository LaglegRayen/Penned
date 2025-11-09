// Resources page functionality

// Search functionality
const resourceSearch = document.getElementById('resource-search');
if (resourceSearch) {
    resourceSearch.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const resourceCards = document.querySelectorAll('.resource-card');
        const categoryCards = document.querySelectorAll('.category-card');
        const toolCards = document.querySelectorAll('.tool-card');
        
        // Search through resource cards
        resourceCards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const content = card.querySelector('p').textContent.toLowerCase();
            
            if (title.includes(searchTerm) || content.includes(searchTerm)) {
                card.style.display = 'block';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    if (!title.includes(searchTerm) && !content.includes(searchTerm)) {
                        card.style.display = 'none';
                    }
                }, 300);
            }
        });
        
        // Search through tool cards
        toolCards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const content = card.querySelector('p').textContent.toLowerCase();
            
            if (title.includes(searchTerm) || content.includes(searchTerm)) {
                card.style.display = 'block';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    if (!title.includes(searchTerm) && !content.includes(searchTerm)) {
                        card.style.display = 'none';
                    }
                }, 300);
            }
        });
    });
}

// Category card hover effects
document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
        card.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.2)';
        
        const icon = card.querySelector('.category-icon');
        icon.style.transform = 'rotate(10deg) scale(1.1)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
        card.style.boxShadow = 'none';
        
        const icon = card.querySelector('.category-icon');
        icon.style.transform = 'rotate(0deg) scale(1)';
    });
});

// Resource card hover effects
document.querySelectorAll('.resource-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-8px)';
        card.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.3)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
        card.style.boxShadow = 'none';
    });
});

// Tool card hover effects
document.querySelectorAll('.tool-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-8px)';
        card.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.2)';
        
        const icon = card.querySelector('.tool-icon');
        icon.style.transform = 'rotate(5deg) scale(1.1)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
        card.style.boxShadow = 'none';
        
        const icon = card.querySelector('.tool-icon');
        icon.style.transform = 'rotate(0deg) scale(1)';
    });
});

// Newsletter form submission
const newsletterForm = document.querySelector('.newsletter-form form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = newsletterForm.querySelector('input[type="email"]').value;
        const button = newsletterForm.querySelector('button');
        
        // Add loading state
        const originalText = button.textContent;
        button.textContent = 'Subscribing...';
        button.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            button.textContent = 'Subscribed!';
            button.style.background = '#00ff88';
            
            setTimeout(() => {
                button.textContent = originalText;
                button.disabled = false;
                button.style.background = '';
                newsletterForm.reset();
            }, 2000);
        }, 1000);
        
        console.log('Newsletter subscription:', email);
    });
}

// Download button animations
document.querySelectorAll('.resource-card .btn-primary, .resource-card .btn-outline').forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Create download animation
        const originalText = button.textContent;
        button.textContent = 'Downloading...';
        button.disabled = true;
        
        setTimeout(() => {
            button.textContent = 'Downloaded!';
            button.style.background = '#00ff88';
            button.style.color = '#000000';
            
            setTimeout(() => {
                button.textContent = originalText;
                button.disabled = false;
                button.style.background = '';
                button.style.color = '';
            }, 2000);
        }, 800);
        
        console.log('Resource downloaded:', button.closest('.resource-card').querySelector('h3').textContent);
    });
});

// Tool button animations
document.querySelectorAll('.tool-card .btn-primary').forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Create ripple effect
        const ripple = document.createElement('span');
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255, 255, 255, 0.3)';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'ripple 0.6s linear';
        ripple.style.pointerEvents = 'none';
        
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = e.clientX - rect.left - size / 2 + 'px';
        ripple.style.top = e.clientY - rect.top - size / 2 + 'px';
        
        button.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
        
        console.log('Tool accessed:', button.closest('.tool-card').querySelector('h3').textContent);
    });
});

// Animate elements on scroll
const resourcesObserver = new IntersectionObserver((entries) => {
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

// Observe all cards
document.querySelectorAll('.category-card, .resource-card, .tool-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    resourcesObserver.observe(el);
});

// Add staggered animation for category cards
document.querySelectorAll('.category-card').forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.1}s`;
});

// Add staggered animation for resource cards
document.querySelectorAll('.resource-card').forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.1}s`;
});

// Add staggered animation for tool cards
document.querySelectorAll('.tool-card').forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.1}s`;
});

console.log('Resources page loaded successfully!');