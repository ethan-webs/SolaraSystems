// Solara Systems - Interactive JavaScript

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Initialize tooltips if any
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // Add fade-in animation to elements when they come into view
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);

    // Observe all sections
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
});

// Scroll to calculator function
function scrollToCalculator() {
    document.getElementById('calculator').scrollIntoView({
        behavior: 'smooth'
    });
}

// Savings Calculator
document.getElementById('savingsCalculator').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const zipCode = document.getElementById('zipCode').value;
    const electricBill = parseFloat(document.getElementById('electricBill').value);
    
    if (!zipCode || !electricBill) {
        alert('Please fill in all fields');
        return;
    }
    
    // Calculate savings based on typical solar savings
    const monthlySavings = calculateMonthlySavings(electricBill, zipCode);
    const systemCost = calculateSystemCost(electricBill);
    const paybackPeriod = Math.round(systemCost / (monthlySavings * 12));
    
    // Display results
    document.getElementById('monthlySavings').textContent = `$${monthlySavings.toFixed(0)}`;
    document.getElementById('systemCost').textContent = `$${systemCost.toLocaleString()}`;
    document.getElementById('paybackPeriod').textContent = `${paybackPeriod} years`;
    
    // Show results with animation
    const resultsDiv = document.getElementById('calculatorResults');
    resultsDiv.style.display = 'block';
    resultsDiv.scrollIntoView({ behavior: 'smooth' });
    
    // Add animation class
    setTimeout(() => {
        resultsDiv.classList.add('fade-in');
    }, 100);
});

function calculateMonthlySavings(electricBill, zipCode) {
    // Base savings calculation (typically 50-90% of electric bill)
    // This is a simplified calculation - in reality, this would use more complex algorithms
    const baseSavings = electricBill * 0.75; // 75% average savings
    
    // Adjust based on zip code (sunny states get better savings)
    const sunnyStates = ['CA', 'TX', 'FL', 'AZ', 'NV', 'NM', 'UT', 'CO'];
    const zipPrefix = zipCode.substring(0, 2);
    
    // Simple state detection based on zip code ranges (simplified)
    let multiplier = 1.0;
    if (zipCode.startsWith('9') || zipCode.startsWith('8')) { // CA, TX, FL, etc.
        multiplier = 1.1;
    } else if (zipCode.startsWith('7') || zipCode.startsWith('6')) { // Midwest
        multiplier = 0.9;
    } else if (zipCode.startsWith('0') || zipCode.startsWith('1')) { // Northeast
        multiplier = 0.85;
    }
    
    return Math.round(baseSavings * multiplier);
}

function calculateSystemCost(electricBill) {
    // Typical system cost is $3-4 per watt
    // Average home uses 10,000 kWh/year, so roughly 1,200 watts per $100 monthly bill
    const systemSize = (electricBill / 100) * 1200; // watts
    const costPerWatt = 3.5; // $3.50 per watt average
    return Math.round(systemSize * costPerWatt);
}

// Roof Qualification Tool
document.getElementById('roofQualification').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const roofType = document.getElementById('roofType').value;
    const roofAge = document.getElementById('roofAge').value;
    const roofDirection = document.getElementById('roofDirection').value;
    
    let qualification = checkRoofQualification(roofType, roofAge, roofDirection);
    
    const resultDiv = document.getElementById('qualificationResult');
    
    if (qualification.qualified) {
        resultDiv.innerHTML = `
            <i class="fas fa-check-circle fa-3x mb-3" style="color: var(--green);"></i>
            <h4 style="color: var(--green);">Your Roof Qualifies!</h4>
            <p>${qualification.message}</p>
            <button class="btn btn-primary mt-3" onclick="scrollToCalculator()">Get Your Quote</button>
        `;
    } else {
        resultDiv.innerHTML = `
            <i class="fas fa-exclamation-triangle fa-3x mb-3" style="color: #FF9800;"></i>
            <h4 style="color: #FF9800;">Needs Assessment</h4>
            <p>${qualification.message}</p>
            <button class="btn btn-primary mt-3" onclick="contactUs()">Contact Us</button>
        `;
    }
    
    resultDiv.classList.add('fade-in');
});

function checkRoofQualification(roofType, roofAge, roofDirection) {
    let qualified = true;
    let message = '';
    
    // Check roof type
    if (roofType === 'flat') {
        qualified = true;
        message = 'Flat roofs are excellent for solar installation with proper mounting systems.';
    } else if (roofType === 'asphalt' || roofType === 'metal') {
        qualified = true;
        message = 'Your roof type is perfect for solar panels!';
    } else if (roofType === 'tile') {
        qualified = true;
        message = 'Tile roofs work well with solar, though installation may require special mounting.';
    }
    
    // Check roof age
    if (roofAge === 'old') {
        qualified = false;
        message = 'Your roof may need replacement before solar installation. We recommend a roof inspection first.';
    } else if (roofAge === 'good') {
        if (qualified) {
            message += ' Your roof age is acceptable for solar installation.';
        }
    } else if (roofAge === 'new') {
        if (qualified) {
            message += ' Your new roof is ideal for solar panels!';
        }
    }
    
    // Check roof direction
    if (roofDirection === 'south') {
        if (qualified) {
            message += ' South-facing orientation is optimal for maximum energy production.';
        }
    } else if (roofDirection === 'southeast' || roofDirection === 'southwest') {
        if (qualified) {
            message += ' Your roof direction will provide excellent solar energy production.';
        }
    } else if (roofDirection === 'east' || roofDirection === 'west') {
        if (qualified) {
            message += ' East or west-facing roofs can still work well for solar, though with slightly reduced efficiency.';
        }
    }
    
    return { qualified, message };
}

function contactUs() {
    // Scroll to footer or show contact modal
    document.querySelector('.footer').scrollIntoView({ behavior: 'smooth' });
}

// Add smooth scrolling to all navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add loading animation to buttons
document.querySelectorAll('button[type="submit"]').forEach(button => {
    button.addEventListener('click', function() {
        const originalText = this.textContent;
        this.textContent = 'Calculating...';
        this.disabled = true;
        
        setTimeout(() => {
            this.textContent = originalText;
            this.disabled = false;
        }, 2000);
    });
});

// Add hover effects to cards
document.querySelectorAll('.process-step, .financing-card, .testimonial-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px)';
        this.style.transition = 'transform 0.3s ease';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Form validation
function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], select[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('is-invalid');
            isValid = false;
        } else {
            input.classList.remove('is-invalid');
        }
    });
    
    return isValid;
}

// Add form validation styles
const style = document.createElement('style');
style.textContent = `
    .is-invalid {
        border-color: #dc3545 !important;
        box-shadow: 0 0 0 0.2rem rgba(220, 53, 69, 0.25) !important;
    }
    
    .fade-in {
        animation: fadeIn 0.6s ease-in;
    }
    
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);
