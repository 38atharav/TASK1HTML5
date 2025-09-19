// JavaScript for email validation and animations
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    var emailInput = document.getElementById('email');
    var email = emailInput.value;
    var emailRegex = /\S+@\S+\.\S+/;
    if (emailRegex.test(email)) {
        alert('Thank you for subscribing!');
        emailInput.value = ''; 
    } else {
        alert('Please enter a valid email address.');
    }
});

const sections = document.querySelectorAll('section');
const options = {
    threshold: 0.1
};
const observer = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if(entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, options);

sections.forEach(section => {
    observer.observe(section);
});
