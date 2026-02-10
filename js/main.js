document.addEventListener('DOMContentLoaded', () => {
    const forms = document.querySelectorAll('form');

    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Simulation of data processing
            const email = form.querySelector('input[type="email"]').value;
            console.log(`Processing subscription for: ${email}`);
            
            // In a real app, you'd fetch() to an API here.
            // For now, we redirect to the Thank You page.
            
            const action = form.getAttribute('action');
            if (action) {
                window.location.href = action;
            }
        });
    });
});
