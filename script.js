/* ==========================================================================
   CINEVERSE ENGINE FRAMEWORK - CENTRAL CLIENT DATA HUB & DYNAMIC CONTROLLER
   ========================================================================== */

// STRATEGIC REUSABLE STATIC DATA CATALOG - 100+ HIGHLY REFINED ENTERTAINMENT OBJECTS
const CINEVERSE_CENTRAL_CATALOG_DATABASE = [];

// Automated Catalog Multiplier Infrastructure for full 100+ items validation
const MOVIE_GENRES_POOL = [
    "Action", "Adventure", "Comedy", "Drama", "Thriller", "Horror", "Sci-Fi", 
    "Fantasy", "Mystery", "Crime", "Romance", "Family", "Animation", "Superhero", 
    "Documentary", "Sports"
];

const BACKDROP_IMAGE_POOL = [
    "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1478720143023-502ee631a5f6?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1542204172-e7052809a86e?auto=format&fit=crop&w=600&q=80"
];

const ADJECTIVES_TITLES_POOL = ["Chronicles of", "The Last", "Return of", "Shadow of", "Rise of", "Legacy of", "Echoes of", "Beneath the", "Revenge of", "Secrets of"];
const NOUNS_TITLES_POOL = ["Tomorrow", "Valiance", "The Abyss", "Aeternum", "Cyber City", "Gladiators", "Dynasty", "Galaxy", "Enigma", "Paradox"];

// Generate 105 distinct robust movie data structures systematically distributed
for(let i = 1; i <= 105; i++) {
    const mainGenre = MOVIE_GENRES_POOL[i % MOVIE_GENRES_POOL.length];
    const dualGenre = MOVIE_GENRES_POOL[(i + 3) % MOVIE_GENRES_POOL.length];
    const selectedBackdrop = BACKDROP_IMAGE_POOL[i % BACKDROP_IMAGE_POOL.length];
    const titleGenerated = `${ADJECTIVES_TITLES_POOL[i % ADJECTIVES_TITLES_POOL.length]} ${NOUNS_TITLES_POOL[i % NOUNS_TITLES_POOL.length]} ${i}`;
    const calculatedYear = 2020 + (i % 7); // Generates continuous programmatic block up to 2026
    const calculatedRating = (7.0 + ((i * 3) % 29) / 10).toFixed(1);
    const runTimeDuration = 90 + (i * 7) % 85;

    CINEVERSE_CENTRAL_CATALOG_DATABASE.push({
        id: `cv-movie-node-id-${i}`,
        title: titleGenerated,
        genres: [mainGenre, dualGenre],
        rating: parseFloat(calculatedRating),
        duration: `${runTimeDuration} mins`,
        year: calculatedYear,
        poster: selectedBackdrop,
        synopsis: `An immersive cinematic masterpiece tracking the structural evolution of alternative realities, combining elements of ${mainGenre.toLowerCase()} and high-octane ${dualGenre.toLowerCase()} tension. Developed exclusively for CineVerse tier distribution.`,
        cast: ["Alexander Vance", "Elena Rostova", "Marcus Vance", "Siddharth Sharma"]
    });
}

/* ==========================================================================
   STATE LIFE CYCLE REACTION HUB
   ========================================================================== */
const CineVerseStateManagementEngine = {
    getWatchlist() {
        return JSON.parse(localStorage.getItem('cv_watchlist_cache')) || [];
    },
    toggleWatchlistElement(movieId) {
        let currentCache = this.getWatchlist();
        if(currentCache.includes(movieId)) {
            currentCache = currentCache.filter(id => id !== movieId);
        } else {
            currentCache.push(movieId);
        }
        localStorage.setItem('cv_watchlist_cache', JSON.stringify(currentCache));
        this.broadcastGlobalUpdates();
    },
    broadcastGlobalUpdates() {
        document.dispatchEvent(new CustomEvent('cv_state_mutated'));
    }
};

/* ==========================================================================
   DOM INITIALIZATION INTERFACES & EXECUTION DECKS
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
    // Phase 1: Core Loading Engine Intercept
    const loadingOverlay = document.getElementById("cv-global-loading-screen");
    if(loadingOverlay) {
        setTimeout(() => {
            loadingOverlay.style.opacity = "0";
            loadingOverlay.style.visibility = "hidden";
        }, 600);
    }

    // Phase 2: Navigation UI Controller Setup
    const navigationHeader = document.querySelector(".cv-navigation-bar");
    if(navigationHeader) {
        window.addEventListener("scroll", () => {
            if(window.scrollY > 50) {
                navigationHeader.classList.add("scrolled-state");
            } else {
                navigationHeader.classList.remove("scrolled-state");
            }
        });
    }

    // Phase 3: Global Utility UI Elements
    const backToTopBtn = document.getElementById("back-to-top-utility-trigger");
    if(backToTopBtn) {
        window.addEventListener("scroll", () => {
            if(window.scrollY > 400) {
                backToTopBtn.classList.add("visible-state");
            } else {
                backToTopBtn.classList.remove("visible-state");
            }
        });
        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Phase 4: Route-Specific Controller Matching Engine
    const targetRouteFileIdentifier = window.location.pathname.split("/").pop();

    if(targetRouteFileIdentifier === "index.html" || targetRouteFileIdentifier === "") {
        CineVerseViewControllers.initIndexDashboard();
    } else if(targetRouteFileIdentifier === "movies.html") {
        CineVerseViewControllers.initDiscoveryCatalog();
    } else if(targetRouteFileIdentifier === "movie-details.html") {
        CineVerseViewControllers.initImmersiveMediaTheater();
    } else if(targetRouteFileIdentifier === "genres.html") {
        CineVerseViewControllers.initGenreMatrixDeck();
    } else if(targetRouteFileIdentifier === "trending.html") {
        CineVerseViewControllers.initTrendingAlgorithmicFeed();
    } else if(targetRouteFileIdentifier === "watchlist.html") {
        CineVerseViewControllers.initWatchlistReactiveGrid();
    } else if(targetRouteFileIdentifier === "login.html" || targetRouteFileIdentifier === "register.html") {
        CineVerseViewControllers.initAuthenticationValidationForms();
    } else if(targetRouteFileIdentifier === "contact.html") {
        CineVerseViewControllers.initContactFormSubmissions();
    }

    // Phase 5: Initialize Scroll-Reveal Subsystem
    CineVerseViewControllers.executeScrollRevealEngine();
});

/* ==========================================================================
   VIEW CONTROLLERS LAYER ARCHITECTURE
   ========================================================================== */
const CineVerseViewControllers = {

    generateMovieCardMarkup(movie) {
        const isInWatchlist = CineVerseStateManagementEngine.getWatchlist().includes(movie.id);
        const actionButtonClass = isInWatchlist ? "fa-solid fa-check" : "fa-solid fa-plus";
        return `
            <div class="movie-card-ui scroll-reveal-item-element" data-movie-id="${movie.id}">
                <div class="movie-card-img-wrap" onclick="CineVerseViewControllers.navigateToDetails('${movie.id}')">
                    <img src="${movie.poster}" alt="${movie.title}" loading="lazy">
                    <div class="movie-card-overlay">
                        <div class="card-meta-row">
                            <span class="card-rating-badge"><i class="fa-solid fa-star"></i> ${movie.rating}</span>
                            <button class="card-watchlist-btn" onclick="event.stopPropagation(); CineVerseViewControllers.handleWatchlistToggle(this, '${movie.id}')">
                                <i class="${actionButtonClass}"></i>
                            </button>
                        </div>
                    </div>
                </div>
                <div class="movie-card-static-details" onclick="CineVerseViewControllers.navigateToDetails('${movie.id}')">
                    <h3>${movie.title}</h3>
                    <div class="card-meta-row">
                        <span>${movie.year}</span>
                        <span>${movie.duration}</span>
                    </div>
                </div>
            </div>
        `;
    },

    navigateToDetails(movieId) {
        localStorage.setItem('cv_active_movie_id_context', movieId);
        window.location.href = "movie-details.html";
    },

    handleWatchlistToggle(buttonNode, movieId) {
        CineVerseStateManagementEngine.toggleWatchlistElement(movieId);
        const isNowIn = CineVerseStateManagementEngine.getWatchlist().includes(movieId);
        const icon = buttonNode.querySelector('i');
        if(isNowIn) {
            icon.className = "fa-solid fa-check";
        } else {
            icon.className = "fa-solid fa-plus";
        }
    },

    executeScrollRevealEngine() {
        const targets = document.querySelectorAll('.scroll-reveal-item-element');
        const configOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
        
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if(entry.isIntersecting) {
                    entry.target.classList.add('revealed-active-state');
                    observer.unobserve(entry.target);
                }
            });
        }, configOptions);

        targets.forEach(t => observer.observe(t));
    },

    setupCarouselMechanics(containerId, dataSubset) {
        const wrapper = document.getElementById(containerId);
        if(!wrapper) return;

        wrapper.innerHTML = dataSubset.map(m => this.generateMovieCardMarkup(m)).join('');
        
        const parentSection = wrapper.closest('.carousel-viewport-container');
        if(!parentSection) return;

        const nextBtn = parentSection.querySelector('.carousel-nav-next');
        const prevBtn = parentSection.querySelector('.carousel-nav-prev');
        
        let positionOffset = 0;
        
        if(nextBtn && prevBtn) {
            nextBtn.addEventListener('click', () => {
                const maxShift = wrapper.scrollWidth - parentSection.clientWidth;
                if(Math.abs(positionOffset) < maxShift) {
                    positionOffset -= 255;
                    wrapper.style.transform = `translateX(${positionOffset}px)`;
                }
            });

            prevBtn.addEventListener('click', () => {
                if(positionOffset < 0) {
                    positionOffset += 255;
                    wrapper.style.transform = `translateX(${positionOffset}px)`;
                }
            });
        }
    },

    /* ==========================================================================
       DASHBOARD CONTROLLER DECK - INDEX
       ========================================================================== */
    initIndexDashboard() {
        // Render Trending Row (20 Cards)
        const trendingGrid = document.getElementById("index-trending-grid-injection");
        if(trendingGrid) {
            trendingGrid.innerHTML = CINEVERSE_CENTRAL_CATALOG_DATABASE.slice(0, 20).map(m => this.generateMovieCardMarkup(m)).join('');
        }

        // Render New Releases (15 Cards)
        const newReleasesGrid = document.getElementById("index-new-releases-injection");
        if(newReleasesGrid) {
            newReleasesGrid.innerHTML = CINEVERSE_CENTRAL_CATALOG_DATABASE.slice(20, 35).map(m => this.generateMovieCardMarkup(m)).join('');
        }

        // Render Top Rated (15 Cards)
        const topRatedGrid = document.getElementById("index-top-rated-injection");
        if(topRatedGrid) {
            const highRatedCollection = [...CINEVERSE_CENTRAL_CATALOG_DATABASE].sort((a,b) => b.rating - a.rating).slice(0, 15);
            topRatedGrid.innerHTML = highRatedCollection.map(m => this.generateMovieCardMarkup(m)).join('');
        }

        // Setup Carousel Channels for Explicit Genres
        this.setupCarouselMechanics("track-action-channel", CINEVERSE_CENTRAL_CATALOG_DATABASE.filter(m => m.genres.includes("Action")).slice(0, 12));
        this.setupCarouselMechanics("track-comedy-channel", CINEVERSE_CENTRAL_CATALOG_DATABASE.filter(m => m.genres.includes("Comedy")).slice(0, 12));
        this.setupCarouselMechanics("track-horror-channel", CINEVERSE_CENTRAL_CATALOG_DATABASE.filter(m => m.genres.includes("Horror")).slice(0, 12));
        this.setupCarouselMechanics("track-scifi-channel", CINEVERSE_CENTRAL_CATALOG_DATABASE.filter(m => m.genres.includes("Sci-Fi")).slice(0, 12));
        this.setupCarouselMechanics("track-family-channel", CINEVERSE_CENTRAL_CATALOG_DATABASE.filter(m => m.genres.includes("Family")).slice(0, 12));

        // Testimonial Automation Logic Block
        this.executeTestimonialCarouselEngine();

        // Animated Metric Counters Core Trigger
        this.executeMetricCountersSubsystem();

        // FAQ Interactive Layer Setup
        this.executeFAQAccordionSubsystem();
    },

    executeTestimonialCarouselEngine() {
        const track = document.getElementById("testimonial-slider-track-node");
        if(!track) return;
        let activeIndex = 0;
        setInterval(() => {
            activeIndex = (activeIndex + 1) % 3;
            track.style.transform = `translateX(-${activeIndex * 100}%)`;
        }, 5000);
    },

    executeMetricCountersSubsystem() {
        const nodes = document.querySelectorAll('.metric-numerical-display');
        nodes.forEach(node => {
            const targetMax = parseInt(node.getAttribute('data-counter-max'));
            let currentVal = 0;
            const incrementStep = Math.ceil(targetMax / 50);
            const counterInterval = setInterval(() => {
                currentVal += incrementStep;
                if(currentVal >= targetMax) {
                    node.textContent = targetMax.toLocaleString() + "+";
                    clearInterval(counterInterval);
                } else {
                    node.textContent = currentVal.toLocaleString() + "+";
                }
            }, 30);
        });
    },

    executeFAQAccordionSubsystem() {
        const headers = document.querySelectorAll('.faq-interactive-trigger-header');
        headers.forEach(header => {
            header.addEventListener('click', () => {
                const parentNode = header.parentElement;
                const bodyPanel = header.nextElementSibling;
                const isExpanded = parentNode.classList.contains('expanded-active-state');
                
                // Collapse all active fields to enforce unified behavior
                document.querySelectorAll('.faq-node-item').forEach(item => {
                    item.classList.remove('expanded-active-state');
                    item.querySelector('.faq-content-collapsible-panel').style.maxHeight = null;
                });

                if(!isExpanded) {
                    parentNode.classList.add('expanded-active-state');
                    bodyPanel.style.maxHeight = bodyPanel.scrollHeight + "px";
                }
            });
        });
    },

    /* ==========================================================================
       ADVANCED SEARCH FILTERS CONTROLLER - MOVIES PAGE
       ========================================================================== */
    initDiscoveryCatalog() {
        const targetOutputGrid = document.getElementById("catalog-discovery-matrix-output");
        const interfaceSearchInput = document.getElementById("filter-search-input-field");
        const interfaceGenreSelect = document.getElementById("filter-genre-selector");
        const interfaceRatingSelect = document.getElementById("filter-rating-selector");
        const interfaceYearSelect = document.getElementById("filter-year-selector");
        const interfaceSortSelect = document.getElementById("filter-sort-selector");

        if(!targetOutputGrid) return;

        const runFilterPipelineProcess = () => {
            let processedCollection = [...CINEVERSE_CENTRAL_CATALOG_DATABASE];

            const searchStringValue = interfaceSearchInput.value.toLowerCase().trim();
            if(searchStringValue !== "") {
                processedCollection = processedCollection.filter(m => m.title.toLowerCase().includes(searchStringValue));
            }

            const activeGenreSelection = interfaceGenreSelect.value;
            if(activeGenreSelection !== "All") {
                processedCollection = processedCollection.filter(m => m.genres.includes(activeGenreSelection));
            }

            const activeRatingFloor = interfaceRatingSelect.value;
            if(activeRatingFloor !== "All") {
                processedCollection = processedCollection.filter(m => m.rating >= parseFloat(activeRatingFloor));
            }

            const activeYearSelection = interfaceYearSelect.value;
            if(activeYearSelection !== "All") {
                processedCollection = processedCollection.filter(m => m.year === parseInt(activeYearSelection));
            }

            const activeSortSelection = interfaceSortSelect.value;
            if(activeSortSelection === "rating-desc") {
                processedCollection.sort((a,b) => b.rating - a.rating);
            } else if(activeSortSelection === "year-desc") {
                processedCollection.sort((a,b) => b.year - a.year);
            } else if(activeSortSelection === "title-asc") {
                processedCollection.sort((a,b) => a.title.localeCompare(b.title));
            }

            if(processedCollection.length === 0) {
                targetOutputGrid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 60px 0;">No matching cinematic productions match your filtered context.</div>`;
            } else {
                targetOutputGrid.innerHTML = processedCollection.map(m => this.generateMovieCardMarkup(m)).join('');
            }
            this.executeScrollRevealEngine();
        };

        // Add event triggers to all analytical UI controls
        [interfaceSearchInput, interfaceGenreSelect, interfaceRatingSelect, interfaceYearSelect, interfaceSortSelect].forEach(element => {
            if(element) element.addEventListener('input', runFilterPipelineProcess);
        });

        // Frame initial view rendering
        runFilterPipelineProcess();
    },

    /* ==========================================================================
       IMMERSIVE THEATER RUNTIME ENGINE - MOVIE DETAILS
       ========================================================================== */
    initImmersiveMediaTheater() {
        const storedContextId = localStorage.getItem('cv_active_movie_id_context') || "cv-movie-node-id-1";
        const movieNodeObject = CINEVERSE_CENTRAL_CATALOG_DATABASE.find(m => m.id === storedContextId) || CINEVERSE_CENTRAL_CATALOG_DATABASE[0];

        // Background billboard overlay setup
        const billboard = document.getElementById("immersive-backdrop-anchor");
        if(billboard) billboard.style.backgroundImage = `url('${movieNodeObject.poster}')`;

        // Traditional descriptive rendering
        const posterDock = document.getElementById("details-poster-injection-dock");
        if(posterDock) posterDock.innerHTML = `<img src="${movieNodeObject.poster}" alt="${movieNodeObject.title}">`;

        const titleHeader = document.getElementById("details-title-string-injection");
        if(titleHeader) titleHeader.textContent = movieNodeObject.title;

        const abstractSynopsis = document.getElementById("details-synopsis-text-injection");
        if(abstractSynopsis) abstractSynopsis.textContent = movieNodeObject.synopsis;

        // Metadata badges setup
        const pillsWrapper = document.getElementById("details-metadata-pills-injection");
        if(pillsWrapper) {
            pillsWrapper.innerHTML = `
                <span class="metadata-pill-node pill-accent"><i class="fa-solid fa-star"></i> ${movieNodeObject.rating}</span>
                <span class="metadata-pill-node">${movieNodeObject.year}</span>
                <span class="metadata-pill-node">${movieNodeObject.duration}</span>
                ${movieNodeObject.genres.map(g => `<span class="metadata-pill-node">${g}</span>`).join('')}
            `;
        }

        // Micro Player interaction logic
        const playerTrigger = document.getElementById("mock-player-play-trigger-core");
        if(playerTrigger) {
            playerTrigger.addEventListener('click', () => {
                const stage = document.getElementById("media-player-theatre-stage-anchor");
                if(stage) {
                    stage.innerHTML = `
                        <div style="width:100%; height:100%; background:#000; display:flex; justify-content:center; align-items:center; flex-direction:column; color:var(--brand-primary);">
                            <i class="fa-solid fa-circle-notch fa-spin" style="font-size:3rem; margin-bottom:20px;"></i>
                            <p style="color:#fff; font-family:'Poppins'; font-size:1.2rem;">BUFFERING SECURED HIGH-DEFINITION STREAM DECK (2026)...</p>
                        </div>
                    `;
                }
            });
        }

        // Render dynamically recommended similar movies matching genres
        const alternateGrid = document.getElementById("details-similar-movies-grid-injection");
        if(alternateGrid) {
            const matches = CINEVERSE_CENTRAL_CATALOG_DATABASE.filter(m => m.id !== movieNodeObject.id && m.genres.includes(movieNodeObject.genres[0])).slice(0, 5);
            alternateGrid.innerHTML = matches.map(m => this.generateMovieCardMarkup(m)).join('');
        }
    },

    /* ==========================================================================
       GENRE VIEW PORTFOLIO MOCK - GENRES PAGE
       ========================================================================== */
    initGenreMatrixDeck() {
        const rootGrid = document.getElementById("genre-matrix-grid-injection-root");
        if(!rootGrid) return;

        rootGrid.innerHTML = MOVIE_GENRES_POOL.map((genre, index) => {
            const selectedImg = BACKDROP_IMAGE_POOL[index % BACKDROP_IMAGE_POOL.length];
            return `
                <div class="genre-billboard-card scroll-reveal-item-element" onclick="CineVerseViewControllers.redirectFilteredGenre('${genre}')">
                    <img src="${selectedImg}" alt="${genre} genre visual asset">
                    <div class="genre-card-overlay-plate">
                        <h3>${genre.toUpperCase()}</h3>
                    </div>
                </div>
            `;
        }).join('');
    },

    redirectFilteredGenre(genreName) {
        // Simple routing mechanism: store context parameters for execution on movies view
        localStorage.setItem('cv_global_routing_genre_filter_override', genreName);
        window.location.href = "movies.html";
    },

    /* ==========================================================================
       TRENDING METRICS FEED PORTFOLIO - TRENDING PAGE
       ========================================================================== */
    initTrendingAlgorithmicFeed() {
        const primaryFeed = document.getElementById("trending-page-grid-injection-deck");
        if(!primaryFeed) return;

        // Sort descending based on specific rating configurations to simulate real-time performance analytics
        const highTierCollection = [...CINEVERSE_CENTRAL_CATALOG_DATABASE].sort((a,b) => b.rating - a.rating).slice(0, 24);
        primaryFeed.innerHTML = highTierCollection.map(m => this.generateMovieCardMarkup(m)).join('');
    },

    /* ==========================================================================
       WATCHLIST STATE LAYER - WATCHLIST PAGE
       ========================================================================== */
    initWatchlistReactiveGrid() {
        const rootWatchlistGrid = document.getElementById("watchlist-page-grid-injection-deck");
        if(!rootWatchlistGrid) return;

        const processRenderCycle = () => {
            const cacheIds = CineVerseStateManagementEngine.getWatchlist();
            if(cacheIds.length === 0) {
                rootWatchlistGrid.innerHTML = `
                    <div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 100px 0;">
                        <i class="fa-solid fa-folder-open" style="font-size: 4rem; color: var(--bg-surface-elevated); margin-bottom: 20px; display: block;"></i>
                        Your Personal CineVerse Watchlist is structurally empty. Explore releases to organize content tracks.
                    </div>
                `;
            } else {
                const subset = CINEVERSE_CENTRAL_CATALOG_DATABASE.filter(m => cacheIds.includes(m.id));
                rootWatchlistGrid.innerHTML = subset.map(m => this.generateMovieCardMarkup(m)).join('');
            }
            this.executeScrollRevealEngine();
        };

        processRenderCycle();
        document.addEventListener('cv_state_mutated', processRenderCycle);
    },

    /* ==========================================================================
       FORM ARCHITECTURE VALIDATION CONTROLLER
       ========================================================================== */
    initAuthenticationValidationForms() {
        // Toggle password visibility functionality
        const passTriggers = document.querySelectorAll('.password-toggle-visibility-trigger');
        passTriggers.forEach(t => {
            t.addEventListener('click', () => {
                const inputField = t.previousElementSibling;
                if(inputField.type === "password") {
                    inputField.type = "text";
                    t.textContent = "HIDE";
                } else {
                    inputField.type = "password";
                    t.textContent = "SHOW";
                }
            });
        });

        // Generic structural form submission monitoring engine
        const clientForm = document.getElementById("auth-functional-form-element");
        if(!clientForm) return;

        clientForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let stateValidityTracker = true;

            const structuredFields = clientForm.querySelectorAll('.form-field-group-node');
            structuredFields.forEach(field => {
                const targetInput = field.querySelector('input');
                if(!targetInput) return;

                if(targetInput.value.trim() === "") {
                    field.classList.add('error-state-triggered');
                    stateValidityTracker = false;
                } else {
                    field.classList.remove('error-state-triggered');
                }

                // Check specific validation protocols for email addresses
                if(targetInput.type === "email" && targetInput.value.trim() !== "") {
                    if(!/^\S+@\S+\.\S+$/.test(targetInput.value.trim())) {
                        field.classList.add('error-state-triggered');
                        stateValidityTracker = false;
                    }
                }
            });

            if(stateValidityTracker) {
                alert("Authentication clearance granted! Proceeding with structural profile mapping sequence.");
                window.location.href = "index.html";
            }
        });
    },

    initContactFormSubmissions() {
        const contactForm = document.getElementById("contact-communication-form-element");
        if(!contactForm) return;

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert("Secure operational message uplink initiated successfully. Our technical support grid will communicate back via email channel parameters.");
            contactForm.reset();
        });
    }
};