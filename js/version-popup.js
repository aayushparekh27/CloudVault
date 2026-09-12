/**
 * CloudVault - Experience New Version Popup Modal
 * Automatically displays a website-themed popup promoting the latest CloudVault platform (https://hometolab.vercel.app/)
 */

(function () {
    const TARGET_URL = "https://hometolab.vercel.app/";
    const STORAGE_KEY = "cloudvault_new_version_dismissed_v2";

    // Inject required styles dynamically using CloudVault site design system variables
    function injectStyles() {
        if (document.getElementById("cv-version-popup-styles")) return;

        const style = document.createElement("style");
        style.id = "cv-version-popup-styles";
        style.textContent = `
            .cv-version-overlay {
                position: fixed;
                top: 0;
                left: 0;
                width: 100vw;
                height: 100vh;
                background: rgba(15, 23, 42, 0.65);
                backdrop-filter: blur(12px);
                -webkit-backdrop-filter: blur(12px);
                z-index: 999999;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 20px;
                opacity: 0;
                visibility: hidden;
                transition: opacity 0.3s ease, visibility 0.3s ease;
            }

            .cv-version-overlay.active {
                opacity: 1;
                visibility: visible;
            }

            .cv-version-card {
                position: relative;
                width: 100%;
                max-width: 480px;
                background: var(--bg-secondary, #ffffff);
                border: 1px solid var(--card-border, rgba(14, 165, 233, 0.2));
                border-radius: var(--radius-xl, 24px);
                padding: 32px 28px 24px 28px;
                box-shadow: 0 25px 50px -12px rgba(15, 23, 42, 0.25), 0 0 30px var(--primary-glow, rgba(14, 165, 233, 0.15));
                color: var(--text-primary, #0f172a);
                transform: scale(0.88) translateY(20px);
                transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.25s ease, color 0.25s ease;
                font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
                overflow: hidden;
            }

            :root.dark .cv-version-card {
                background: var(--bg-secondary, #111827);
                border-color: rgba(14, 165, 233, 0.3);
                box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7), 0 0 35px rgba(14, 165, 233, 0.2);
            }

            .cv-version-overlay.active .cv-version-card {
                transform: scale(1) translateY(0);
            }

            /* Ambient Radial Glow */
            .cv-version-card::before {
                content: '';
                position: absolute;
                top: -60px;
                right: -60px;
                width: 180px;
                height: 180px;
                background: radial-gradient(circle, var(--primary-glow, rgba(14, 165, 233, 0.2)) 0%, transparent 70%);
                border-radius: 50%;
                pointer-events: none;
            }

            .cv-version-close-btn {
                position: absolute;
                top: 18px;
                right: 18px;
                width: 34px;
                height: 34px;
                border-radius: 50%;
                background: var(--hover-bg, rgba(2, 132, 199, 0.08));
                border: 1px solid var(--card-border, rgba(14, 165, 233, 0.15));
                color: var(--text-muted, #64748b);
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                transition: all 0.2s ease;
                z-index: 2;
            }

            .cv-version-close-btn:hover {
                background: var(--primary, #0284c7);
                color: #ffffff;
                border-color: var(--primary, #0284c7);
                transform: rotate(90deg);
            }

            .cv-version-badge-container {
                display: flex;
                justify-content: center;
                margin-bottom: 16px;
            }

            .cv-version-badge {
                display: inline-flex;
                align-items: center;
                gap: 8px;
                padding: 6px 14px;
                border-radius: 20px;
                background: rgba(14, 165, 233, 0.1);
                border: 1px solid rgba(14, 165, 233, 0.25);
                color: var(--primary, #0284c7);
                font-size: 12px;
                font-weight: 700;
                letter-spacing: 0.5px;
                text-transform: uppercase;
            }

            :root.dark .cv-version-badge {
                color: #38bdf8;
                background: rgba(14, 165, 233, 0.18);
                border-color: rgba(56, 189, 248, 0.35);
            }

            .cv-pulse-dot {
                width: 8px;
                height: 8px;
                border-radius: 50%;
                background: #10b981;
                box-shadow: 0 0 10px #10b981;
                animation: cvPulse 1.8s infinite;
            }

            @keyframes cvPulse {
                0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7); }
                70% { transform: scale(1); box-shadow: 0 0 0 8px rgba(16, 185, 129, 0); }
                100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
            }

            .cv-version-icon-box {
                width: 60px;
                height: 60px;
                margin: 0 auto 14px auto;
                border-radius: 18px;
                background: linear-gradient(135deg, var(--primary, #0284c7) 0%, var(--accent, #0ea5e9) 100%);
                display: flex;
                align-items: center;
                justify-content: center;
                color: #ffffff;
                box-shadow: 0 10px 22px rgba(14, 165, 233, 0.3);
            }

            .cv-version-title {
                font-family: 'Outfit', sans-serif;
                font-size: 22px;
                font-weight: 800;
                text-align: center;
                margin: 0 0 8px 0;
                color: var(--text-primary, #0f172a);
                line-height: 1.3;
            }

            .cv-version-subtitle {
                font-size: 13.5px;
                color: var(--text-secondary, #475569);
                text-align: center;
                line-height: 1.5;
                margin: 0 0 20px 0;
                padding: 0 6px;
            }

            .cv-version-features {
                background: var(--hover-bg, rgba(2, 132, 199, 0.04));
                border: 1px solid var(--card-border, rgba(14, 165, 233, 0.12));
                border-radius: 16px;
                padding: 16px;
                display: flex;
                flex-direction: column;
                gap: 12px;
                margin-bottom: 22px;
            }

            .cv-feature-item {
                display: flex;
                align-items: flex-start;
                gap: 12px;
                font-size: 13px;
                color: var(--text-secondary, #334155);
            }

            .cv-feature-icon {
                width: 22px;
                height: 22px;
                border-radius: 50%;
                background: rgba(14, 165, 233, 0.15);
                color: var(--primary, #0284c7);
                display: flex;
                align-items: center;
                justify-content: center;
                flex-shrink: 0;
                margin-top: 1px;
            }

            .cv-feature-text strong {
                display: block;
                color: var(--text-primary, #0f172a);
                font-weight: 600;
                margin-bottom: 2px;
            }

            .cv-feature-text span {
                font-size: 12px;
                color: var(--text-muted, #64748b);
            }

            .cv-version-actions {
                display: flex;
                flex-direction: column;
                gap: 10px;
            }

            .cv-btn-primary {
                background: linear-gradient(135deg, var(--primary, #0284c7) 0%, var(--primary-hover, #0369a1) 100%);
                color: #ffffff !important;
                padding: 13px 22px;
                border-radius: 12px;
                font-weight: 700;
                font-size: 14.5px;
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 10px;
                text-decoration: none;
                transition: all 0.25s ease;
                box-shadow: 0 6px 18px rgba(14, 165, 233, 0.3);
                border: none;
                cursor: pointer;
            }

            .cv-btn-primary:hover {
                transform: translateY(-2px);
                box-shadow: 0 10px 24px rgba(14, 165, 233, 0.45);
                background: linear-gradient(135deg, var(--primary-hover, #0369a1) 0%, #075985 100%);
            }

            .cv-btn-secondary {
                background: var(--bg-tertiary, #e2e8f0);
                color: var(--text-primary, #0f172a);
                padding: 11px 20px;
                border-radius: 12px;
                font-weight: 600;
                font-size: 13.5px;
                border: 1px solid var(--card-border, rgba(14, 165, 233, 0.12));
                cursor: pointer;
                transition: all 0.2s ease;
                text-align: center;
            }

            :root.dark .cv-btn-secondary {
                background: rgba(255, 255, 255, 0.08);
                color: var(--text-primary, #f8fafc);
                border-color: rgba(255, 255, 255, 0.12);
            }

            .cv-btn-secondary:hover {
                background: var(--hover-bg, rgba(2, 132, 199, 0.1));
                color: var(--primary, #0284c7);
            }

            .cv-version-footer {
                margin-top: 14px;
                display: flex;
                justify-content: center;
            }

            .cv-dont-show {
                display: inline-flex;
                align-items: center;
                gap: 8px;
                font-size: 12px;
                color: var(--text-muted, #64748b);
                cursor: pointer;
                user-select: none;
                transition: color 0.2s ease;
            }

            .cv-dont-show:hover {
                color: var(--text-primary, #0f172a);
            }

            .cv-dont-show input[type="checkbox"] {
                accent-color: var(--primary, #0284c7);
                width: 14px;
                height: 14px;
                cursor: pointer;
            }

            @media (max-width: 480px) {
                .cv-version-card {
                    padding: 24px 20px 20px 20px;
                    border-radius: 20px;
                }
                .cv-version-title {
                    font-size: 20px;
                }
                .cv-btn-primary {
                    font-size: 14px;
                    padding: 12px 20px;
                }
            }
        `;
        document.head.appendChild(style);
    }

    // Create and inject modal HTML structure
    function createModalHTML() {
        if (document.getElementById("cv-version-modal-overlay")) return;

        const overlay = document.createElement("div");
        overlay.id = "cv-version-modal-overlay";
        overlay.className = "cv-version-overlay";
        overlay.setAttribute("role", "dialog");
        overlay.setAttribute("aria-modal", "true");
        overlay.setAttribute("aria-labelledby", "cv-version-title");

        overlay.innerHTML = `
            <div class="cv-version-card">
                <button id="cv-version-close-x" class="cv-version-close-btn" aria-label="Close modal">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>

                <div class="cv-version-badge-container">
                    <div class="cv-version-badge">
                        <span class="cv-pulse-dot"></span>
                        <span>NEW VERSION IS LIVE</span>
                    </div>
                </div>

                <div class="cv-version-icon-box">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.71 1.1-1.63 1.1-2.6v-2.4a2 2 0 0 1 2-2h4.8a2 2 0 0 1 2 2v2.4c0 .97.39 1.89 1.1 2.6 1.26 1.5 5 2 5 2s-.5-3.74-2-5c-.71-.71-1.63-1.1-2.6-1.1h-2.4a2 2 0 0 1-2-2V9.5a2 2 0 0 1 2-2h2.4c.97 0 1.89-.39 2.6-1.1 1.5-1.26 2-5 2-5s-3.74.5-5 2c-.71.71-1.1 1.63-1.1 2.6v2.4a2 2 0 0 1-2 2h-4.8a2 2 0 0 1-2-2V7.4c0-.97-.39-1.89-1.1-2.6-1.26-1.5-5-2-5-2s.5 3.74 2 5c.71.71 1.63 1.1 2.6 1.1h2.4a2 2 0 0 1 2 2v4.8a2 2 0 0 1-2 2H7.1c-.97 0-1.89.39-2.6 1.1z"/>
                    </svg>
                </div>

                <h2 id="cv-version-title" class="cv-version-title">Experience the New Version of CloudVault 🚀</h2>
                <p class="cv-version-subtitle">
                    Upgrade to our enhanced student cloud platform with temporary 6-digit sharing codes, instant text clipboard bridge, and zero footprint privacy!
                </p>

                <div class="cv-version-features">
                    <div class="cv-feature-item">
                        <div class="cv-feature-icon">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                        </div>
                        <div class="cv-feature-text">
                            <strong>Instant 6-Digit Share Code</strong>
                            <span>Transfer files between home and lab computers without login.</span>
                        </div>
                    </div>
                    <div class="cv-feature-item">
                        <div class="cv-feature-icon">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                        </div>
                        <div class="cv-feature-text">
                            <strong>Online Clipboard Bridge</strong>
                            <span>Sync code snippets, URLs, and notes across terminals instantly.</span>
                        </div>
                    </div>
                    <div class="cv-feature-item">
                        <div class="cv-feature-icon">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                        </div>
                        <div class="cv-feature-text">
                            <strong>Ultra-Fast & Private</strong>
                            <span>Auto-expiring temporary storage protected with RLS security.</span>
                        </div>
                    </div>
                </div>

                <div class="cv-version-actions">
                    <a href="${TARGET_URL}" target="_blank" rel="noopener noreferrer" id="cv-version-cta-btn" class="cv-btn-primary">
                        <span>Experience New Version</span>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                    </a>
                    <button id="cv-version-maybe-later" class="cv-btn-secondary">
                        Maybe Later
                    </button>
                </div>

                <div class="cv-version-footer">
                    <label class="cv-dont-show">
                        <input type="checkbox" id="cv-dont-show-checkbox">
                        <span>Don't show this pop-up again</span>
                    </label>
                </div>
            </div>
        `;

        document.body.appendChild(overlay);

        // Add event handlers
        const closeX = document.getElementById("cv-version-close-x");
        const maybeLater = document.getElementById("cv-version-maybe-later");
        const ctaBtn = document.getElementById("cv-version-cta-btn");
        const dontShowCheckbox = document.getElementById("cv-dont-show-checkbox");

        function closeModal() {
            if (dontShowCheckbox && dontShowCheckbox.checked) {
                try {
                    localStorage.setItem(STORAGE_KEY, "true");
                } catch (e) {
                    console.warn("Could not save preference to localStorage", e);
                }
            }
            overlay.classList.remove("active");
        }

        closeX.addEventListener("click", closeModal);
        maybeLater.addEventListener("click", closeModal);

        ctaBtn.addEventListener("click", function () {
            closeModal();
        });

        // Close on clicking outside card
        overlay.addEventListener("click", function (e) {
            if (e.target === overlay) {
                closeModal();
            }
        });

        // Close on Escape key
        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && overlay.classList.contains("active")) {
                closeModal();
            }
        });
    }

    // Show popup if not dismissed
    function initPopup() {
        try {
            if (localStorage.getItem(STORAGE_KEY) === "true") {
                return; // User permanently dismissed
            }
        } catch (e) {
            // Storage unavailable
        }

        injectStyles();
        createModalHTML();

        // Delay popup slightly for smooth entrance
        setTimeout(function () {
            const overlay = document.getElementById("cv-version-modal-overlay");
            if (overlay) {
                overlay.classList.add("active");
            }
        }, 700);
    }

    // Expose global trigger function if user clicks a banner/link manually
    window.openCloudVaultVersionModal = function () {
        injectStyles();
        createModalHTML();
        const overlay = document.getElementById("cv-version-modal-overlay");
        if (overlay) {
            overlay.classList.add("active");
        }
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initPopup);
    } else {
        initPopup();
    }
})();
