document.addEventListener('DOMContentLoaded', () => {
    // --- Theme Toggle Logic ---
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const iconMoon = document.querySelector('.icon-moon');
    const iconSun = document.querySelector('.icon-sun');

    // Check local storage or system preference
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme) {
        document.documentElement.setAttribute('data-theme', currentTheme);
        updateIcon(currentTheme);
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.documentElement.setAttribute('data-theme', 'dark');
        updateIcon('dark');
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            let theme = document.documentElement.getAttribute('data-theme');
            theme = (theme === 'dark') ? 'light' : 'dark';

            document.documentElement.setAttribute('data-theme', theme);
            localStorage.setItem('theme', theme);
            updateIcon(theme);
        });
    }

    function updateIcon(theme) {
        if (!iconMoon || !iconSun) return;
        if (theme === 'dark') {
            iconMoon.style.display = 'none';
            iconSun.style.display = 'block';
        } else {
            iconMoon.style.display = 'block';
            iconSun.style.display = 'none';
        }
    }

    // --- Navbar Scroll Effect ---
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.style.boxShadow = "0 4px 30px rgba(0, 0, 0, 0.1)";
            } else {
                navbar.style.boxShadow = "none";
            }
        });
    }

    // --- Chatbase Integration ---
    // Initialize global function
    if (!window.chatbase || window.chatbase("getState") !== "initialized") {
        window.chatbase = (...args) => {
            if (!window.chatbase.q) { window.chatbase.q = []; }
            window.chatbase.q.push(args);
        };
    }

    // Load Script
    const loadChatbase = () => {
        // Avoid duplicate scripts
        if (document.getElementById("chatbase-script")) return;

        const s = document.createElement("script");
        s.src = "https://www.chatbase.co/embed.min.js";
        s.id = "chatbase-script"; // Changed ID to be generic but consistent, keeping internal ID in logic
        s.setAttribute("data-id", "2L1-xIZFH1M2w9bX9EDxq"); // Store ID if needed, but the script usually needs it in the URL or variable

        // The original script didn't pass ID in src query param, but set s.id
        // Creating exact replica of original loader:
        s.id = "2L1-xIZFH1M2w9bX9EDxq";
        s.domain = "www.chatbase.co";

        document.body.appendChild(s);
    };

    // Load immediately
    loadChatbase();

    // Wire up "Open Chatbot" buttons
    document.querySelectorAll(".open-chatbot").forEach(btn => {
        btn.addEventListener("click", e => {
            e.preventDefault();
            if (window.chatbase) {
                window.chatbase("open");
            }
        });
    });
});
