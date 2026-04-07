// Dark mode toggle
const toggle = document.getElementById("darkToggle");

toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    toggle.textContent =
        document.body.classList.contains("dark") ? "☀" : "☾";
});

// Smooth scroll
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        document.querySelector(link.getAttribute('href'))
            .scrollIntoView({ behavior: "smooth" });
    });
});

// Initialize AOS (Animate On Scroll)
AOS.init({
    duration: 800,
    easing: 'ease-in-out',
    once: false,
    offset: 100
});

// Contact Form Handler
const contactForm = document.getElementById("contactForm");
const statusMessage = document.getElementById("statusMessage");

if (contactForm) {
    contactForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const message = document.getElementById("message").value;

        // Validate form
        if (!name || !email || !message) {
            statusMessage.textContent = "❌ Please fill in all fields.";
            statusMessage.classList.add("error");
            return;
        }

        // Show processing state
        statusMessage.textContent = "📧 Opening your email client...";
        statusMessage.classList.remove("error");
        statusMessage.classList.add("sending");

        // Create mailto link with pre-filled content
        const subject = `Portfolio Contact from ${name}`;
        const body = `Hello Sergrudolf,

I found your portfolio and wanted to get in touch!

Name: ${name}
Email: ${email}

Message:
${message}

Best regards,
${name}`;

        const mailtoLink = `mailto:sergrudolfarago@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        // Open email client
        window.location.href = mailtoLink;

        // Show success message
        statusMessage.textContent = "✅ Your email client should open with a pre-filled message. If it doesn't, please send your message manually to sergrudolfarago@gmail.com";
        statusMessage.classList.remove("sending");
        statusMessage.classList.add("success");

        // Reset form after a delay
        setTimeout(() => {
            contactForm.reset();
            statusMessage.textContent = "";
            statusMessage.classList.remove("success");
        }, 10000);
    });
}