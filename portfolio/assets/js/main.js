document.addEventListener('DOMContentLoaded', () => {
    fetchProjects();
    fetchSkills();
    setupContactForm();
    setupMobileMenu();
});


async function fetchProjects() {
    try {
        const response = await fetch('api/get_projects.php');
        const projects = await response.json();
        const container = document.getElementById('projects-container');

        if (projects.error) {
            console.error(projects.error);
            return;
        }

        container.innerHTML = projects.map(project => `
            <div class="bg-card rounded-2xl overflow-hidden border border-gray-800 hover:border-primary/50 transition group">
                <div class="h-48 overflow-hidden">
                    <img src="${project.image_url}" alt="${project.title}" class="w-full h-full object-cover transition duration-500 group-hover:scale-110">
                </div>
                <div class="p-6">
                    <h3 class="text-xl font-bold mb-2 text-white">${project.title}</h3>
                    <p class="text-gray-400 mb-4 line-clamp-3">${project.description}</p>
                    <a href="${project.link}" class="text-primary hover:text-white font-medium inline-flex items-center">
                        View Project
                        <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                    </a>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error fetching projects:', error);
    }
}

async function fetchSkills() {
    try {
        const response = await fetch('api/get_skills.php');
        const skills = await response.json();
        const container = document.getElementById('skills-container');

        if (skills.error) {
            console.error(skills.error);
            return;
        }

        container.innerHTML = skills.map(skill => `
            <div class="mb-4">
                <div class="flex justify-between mb-1">
                    <span class="text-base font-medium text-white">${skill.name}</span>
                    <span class="text-sm font-medium text-primary">${skill.level}%</span>
                </div>
                <div class="w-full bg-gray-700 rounded-full h-2.5">
                    <div class="bg-primary h-2.5 rounded-full" style="width: ${skill.level}%"></div>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error fetching skills:', error);
    }
}

function setupContactForm() {
    const form = document.getElementById('contact-form');
    const feedback = document.getElementById('form-feedback');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        try {
            const response = await fetch('api/contact_me.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();

            feedback.classList.remove('hidden');
            if (response.ok) {
                feedback.textContent = result.message;
                feedback.className = 'mt-4 text-center text-green-500';
                form.reset();
            } else {
                feedback.textContent = result.error || 'Something went wrong.';
                feedback.className = 'mt-4 text-center text-red-500';
            }
        } catch (error) {
            console.error('Error sending message:', error);
            feedback.classList.remove('hidden');
            feedback.textContent = 'Network error. Please try again.';
            feedback.className = 'mt-4 text-center text-red-500';
        }
    });
}

function setupMobileMenu() {
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');
    const links = menu.querySelectorAll('a');

    if (!btn || !menu) return;

    // Toggle menu
    btn.addEventListener('click', () => {
        menu.classList.toggle('hidden');
        // Optional: Animate icon
        const iconInfo = menu.classList.contains('hidden')
            ? { d: "M4 6h16M4 12h16M4 18h16" } // Hamburger
            : { d: "M6 18L18 6M6 6l12 12" };   // X icon

        btn.querySelector('path').setAttribute('d', iconInfo.d);
    });

    // Close menu when clicking a link
    links.forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.add('hidden');
            btn.querySelector('path').setAttribute('d', "M4 6h16M4 12h16M4 18h16");
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!menu.contains(e.target) && !btn.contains(e.target) && !menu.classList.contains('hidden')) {
            menu.classList.add('hidden');
            btn.querySelector('path').setAttribute('d', "M4 6h16M4 12h16M4 18h16");
        }
    });

    // Handle resize - hide mobile menu if window becomes large
    window.addEventListener('resize', () => {
        if (window.innerWidth >= 768) {
            menu.classList.add('hidden');
            btn.querySelector('path').setAttribute('d', "M4 6h16M4 12h16M4 18h16");
        }
    });
}
