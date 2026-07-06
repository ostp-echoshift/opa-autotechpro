/**
 * OPA AutoTechPro - Form Validation Module
 */
document.addEventListener('DOMContentLoaded', function() {
    var form = document.getElementById('appointment-form');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        var inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
        var isValid = true;
        
        inputs.forEach(function(input) {
            if (!input.value.trim()) {
                isValid = false;
                input.style.borderColor = '#D71513';
                input.style.boxShadow = '0 0 8px rgba(215,21,19,0.4)';
                setTimeout(function() {
                    input.style.borderColor = '#580300';
                    input.style.boxShadow = 'none';
                }, 2000);
            }
        });
        
        if (isValid) {
            var btn = form.querySelector('button[type="submit"]');
            btn.textContent = 'PROCESANDO...';
            btn.disabled = true;
            btn.style.opacity = '0.6';
            
            setTimeout(function() {
                window.location.href = 'delivery.html';
            }, 1500);
        }
    });
    
    form.querySelectorAll('input, select, textarea').forEach(function(input) {
        input.addEventListener('input', function() {
            if (this.value.trim()) {
                this.style.borderColor = '#D71513';
            } else {
                this.style.borderColor = '#580300';
            }
        });
    });
});
