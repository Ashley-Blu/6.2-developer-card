class DevCardManager {
    constructor() {
        // Initialize the developers list and container element
        this.developers = [];
        this.container = document.getElementById('dev-cards');
    }

    /**
     * Fetch developer data from a JSON file and process it
     */
    async loadDeveloperCards() {
        try {
            const response = await fetch('devData.json');

            // Check if the response is successful
            if (!response.ok) {
                throw new Error("Developer card not found");
            }

            // Parse the JSON response
            const data = await response.json();

            // Store developers and prepare additional properties for rendering
            this.developers = data.developerCard.map(dev => ({
                ...dev,
                // Convert string "TRUE"/"FALSE" to actual booleans
                isActive: dev.isActive === "TRUE",
                // Split skills string into an array and trim whitespace
                skillsHTML: dev.skills.split(';').map(skill => skill.trim())
            }));
        } catch (error) {
            console.error("Developer card not found", error);

            // Show error message in container if element is found
            if (this.container) {
                this.container.innerHTML = `<p class="error">Error loading developer card</p>`;
            }
        }
    }

    /**
     * Create a single developer card DOM element
     */
    createDevCard(developer) {
        const card = document.createElement('div');

        // Set CSS class based on active status
        card.className = `dev-card ${developer.isActive ? 'active' : 'inactive'}`;

        // Status badge (✅ Active or ❌ Offline)
        const statusBadge = document.createElement('span');
        statusBadge.className = `status-badge ${developer.isActive ? 'active' : 'inactive'}`;
        statusBadge.innerHTML = developer.isActive ? '✅ Active' : '❌ Offline';

        // Convert skills array into HTML span tags
        const skillsHTML = developer.skillsHTML
            .map(skill => `<span class="skill-tag">${skill}</span>`)
            .join('');

        // Set card content using innerHTML
        card.innerHTML = `
            <div class="card-header">
                <img src="${developer.pictureUrl}" alt="${developer.username}'s profile">
                ${statusBadge.outerHTML}
            </div>
            <div class="card-body">
                <h2 class="dev-name">${developer.username}</h2>
                <p class="dev-experience">
                    <i class="fas fa-briefcase"></i> ${developer.yearsExperience} years experience
                </p>
                <div class="skills-section">
                    <h3 class="skills-title"><i class="fas fa-code"></i> Skills</h3>
                    <div class="skills-list">${skillsHTML}</div>
                </div>
                <p class="dev-bio">${developer.bio}</p>
                <div class="contact-info">
                    <a href="mailto:${developer.email}" class="contact-link">
                        <i class="fas fa-envelope"></i> Contact
                    </a>
                    <span><i class="fas fa-phone"></i> ${developer.phone}</span>
                </div>
            </div>
        `;

        return card;
    }

    /**
     * Render all developer cards into the container
     */
    displayAllCards() {
        if (!this.container) return;

        // Show message if no developers found
        if (!Array.isArray(this.developers) || this.developers.length === 0) {
            this.container.innerHTML = `<p>No developers to display</p>`;
            return;
        }

        // Clear container before adding cards
        this.container.innerHTML = '';

        // Append each card to the container
        this.developers.forEach(dev => {
            const card = this.createDevCard(dev);
            this.container.appendChild(card);
        });
    }

    /**
     * Entry point: loads and displays developer cards
     */
    async initialize() {
        await this.loadDeveloperCards();
        this.displayAllCards();
    }
}

// Instantiate and initialize the DevCardManager
const manager = new DevCardManager();
manager.initialize();
