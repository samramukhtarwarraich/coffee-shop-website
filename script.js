document.addEventListener('DOMContentLoaded', () => {
    // --- Mobile Navigation Toggle ---
    const navToggle = document.querySelector('.nav-toggle');
    const mainNav = document.querySelector('.main-nav');

    // Function to toggle the 'active' class on the navigation
    navToggle.addEventListener('click', () => {
        mainNav.classList.toggle('active');
    });

    // Close the menu when a link is clicked (useful for mobile)
    mainNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (mainNav.classList.contains('active')) {
                mainNav.classList.remove('active');
            }
        });
    });

    // --- Contact Form Submission Handler ---
    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');

    contactForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Prevent the default form submission

        // In a real application, you would send this data to a server using the Fetch API.
        
        // Simulate a successful submission
        formMessage.textContent = 'Thank you! Your message has been sent.';
        formMessage.style.backgroundColor = 'lightgreen';
        formMessage.style.color = 'green';
        formMessage.classList.remove('hidden');

        // Clear the form fields after a delay
        setTimeout(() => {
            contactForm.reset();
            formMessage.classList.add('hidden');
        }, 3000); 

        // Optional: Log data to console for testing
        console.log("Form Submitted:", {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            message: document.getElementById('message').value
        });
    });
});