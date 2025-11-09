// Pricing page functionality

// Pricing toggle (Monthly/Annual)
const pricingToggle = document.getElementById('pricing-toggle');
const monthlyPrices = document.querySelectorAll('.monthly-price');
const annualPrices = document.querySelectorAll('.annual-price');

if (pricingToggle) {
    pricingToggle.addEventListener('change', () => {
        monthlyPrices.forEach(price => {
            price.style.display = pricingToggle.checked ? 'none' : 'inline';
        });
        
        annualPrices.forEach(price => {
            price.style.display = pricingToggle.checked ? 'inline' : 'none';
        });
    });
}

// Plan selection buttons
document.querySelectorAll('.plan-btn').forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Add selection animation
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 150);
        
        // You could add plan selection logic here
        console.log('Plan selected:', button.textContent);
    });
});

// Pricing card hover effects
document.querySelectorAll('.pricing-card-detailed').forEach(card => {
    card.addEventListener('mouseenter', () => {
        if (!card.classList.contains('featured')) {
            card.style.transform = 'translateY(-10px) scale(1.02)';
            card.style.boxShadow = '0 20px 40px rgba(0, 255, 136, 0.1)';
        }
    });
    
    card.addEventListener('mouseleave', () => {
        if (!card.classList.contains('featured')) {
            card.style.transform = 'translateY(0) scale(1)';
            card.style.boxShadow = 'none';
        }
    });
});

// Featured card special animation
const featuredCard = document.querySelector('.pricing-card-detailed.featured');
if (featuredCard) {
    featuredCard.addEventListener('mouseenter', () => {
        featuredCard.style.transform = 'translateY(-15px) scale(1.05)';
        featuredCard.style.boxShadow = '0 25px 50px rgba(0, 255, 136, 0.2)';
    });
    
    featuredCard.addEventListener('mouseleave', () => {
        featuredCard.style.transform = 'translateY(0) scale(1)';
        featuredCard.style.boxShadow = 'none';
    });
}

// Animate pricing cards on scroll
const pricingObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            
            // Animate numbers
            const amount = entry.target.querySelector('.amount');
            if (amount) {
                animatePricingNumber(amount);
            }
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

// Animate pricing numbers
function animatePricingNumber(element) {
    const finalValue = parseInt(element.textContent);
    let currentValue = 0;
    const increment = finalValue / 30;
    
    const timer = setInterval(() => {
        currentValue += increment;
        if (currentValue >= finalValue) {
            currentValue = finalValue;
            clearInterval(timer);
        }
        element.textContent = Math.floor(currentValue);
    }, 50);
}

// Observe pricing cards
document.querySelectorAll('.pricing-card-detailed').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    pricingObserver.observe(card);
});

// Table row hover effects
document.querySelectorAll('tbody tr').forEach(row => {
    row.addEventListener('mouseenter', () => {
        row.style.backgroundColor = '#1a1a1a';
    });
    
    row.addEventListener('mouseleave', () => {
        row.style.backgroundColor = 'transparent';
    });
});

console.log('Pricing page loaded successfully!');