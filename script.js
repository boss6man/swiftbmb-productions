// ========================================
// SWIFTBMB PRODUCTIONS - COMPLETE JAVASCRIPT
// ========================================

// --- Site Configuration ---
const SITE_CONFIG = {
    businessName: 'SwiftBMB Productions',
    producerName: 'Ololade Olatubosun',
    email: 'ololadeolatubosun@gmail.com',
    phone: '+234-814-814-4732',
    address: 'Fagba, Ishaga Close, Ikeja, Lagos',
    city: 'Lagos',
    country: 'Nigeria',
    tagline: 'Professional Music Production & Beat Store',
    description: 'Custom beats, mixing/mastering services, and studio sessions',
    copyrightYear: new Date().getFullYear()
};

// --- Admin Configuration ---
const ADMIN_PASSWORD = 'swiftbmb2025';

// --- Theme Configuration ---
const THEMES = {
    swiftbmb: { name: 'SwiftBMB Default', accent: '#00d4aa', bg: '#0d0d0d' },
    fire: { name: 'Fire Red', accent: '#ff4d4f', bg: '#1a0a0a' },
    ocean: { name: 'Ocean Blue', accent: '#00bcd4', bg: '#0d1b2a' },
    purple: { name: 'Purple Rain', accent: '#9c27b0', bg: '#212139' }
};

// --- Beat Data ---
const BEATS_DATA = [
    {
        id: 'beat-1',
        title: 'Lagos Nights',
        producer: 'SwiftBMB',
        genre: 'Trap',
        bpm: 140,
        key: 'F# Minor',
        price: { lease: 29.99, exclusive: 299 },
        artwork: 'https://picsum.photos/seed/swiftbmb1/400/400.jpg',
        audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
        tags: ['dark', 'melodic', 'hard-hitting'],
        featured: true
    },
    {
        id: 'beat-2',
        title: 'Fagba Vibes',
        producer: 'SwiftBMB',
        genre: 'R&B',
        bpm: 92,
        key: 'C Major',
        price: { lease: 24.99, exclusive: 249 },
        artwork: 'https://picsum.photos/seed/swiftbmb2/400/400.jpg',
        audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
        tags: ['smooth', 'chill', 'vibey'],
        featured: true
    },
    {
        id: 'beat-3',
        title: 'Ikeja Flow',
        producer: 'SwiftBMB',
        genre: 'Boom Bap',
        bpm: 90,
        key: 'D Minor',
        price: { lease: 29.99, exclusive: 299 },
        artwork: 'https://picsum.photos/seed/swiftbmb3/400/400.jpg',
        audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
        tags: ['classic', 'sample-based', 'gritty'],
        featured: true
    }
];

// --- State ---
let cart = JSON.parse(localStorage.getItem('swiftbmb_cart')) || [];
let adminLoggedIn = false;

// --- DOM Elements ---
const body = document.querySelector('body');
const navbar = document.querySelector('.navbar');

// --- Initialization ---
document.addEventListener('DOMContentLoaded', function() {
    initTheme();
    initAdminSystem();
    initFeaturedBeats();
    initNavigation();
    initHeroWaveform();
    initTestimonials();
    initStatCounters();
    initScrollAnimations();
});

// --- Theme System ---
function initTheme() {
    const savedTheme = localStorage.getItem('swiftbmb_theme');
    if (savedTheme && THEMES[savedTheme]) {
        applyTheme(savedTheme);
    } else {
        applyTheme('swiftbmb');
        localStorage.setItem('swiftbmb_theme', 'swiftbmb');
    }
}

function applyTheme(themeName) {
    const theme = THEMES[themeName];
    if (!theme) return;

    body.style.setProperty('--accent', theme.accent);
    body.style.setProperty('--bg-primary', theme.bg);
    body.style.setProperty('--bg-secondary', theme.bg === '#0d0d0d' ? '#1a1a1d' : '#151519');
    body.style.setProperty('--bg-card', theme.bg === '#0d0d0d' ? '#151519' : '#1a1a20');
    body.style.setProperty('--fg-primary', theme.bg === '#0d0d0d' ? '#ffffff' : '#fafafa');
    body.style.setProperty('--fg-secondary', theme.bg === '#0d0d0d' ? '#e0e0e0' : '#a1a1aa');
    body.style.setProperty('--border', theme.bg === '#0d0d0d' ? '#2a2a2f' : '#3a3a40');

    document.body.setAttribute('data-theme', themeName);
    localStorage.setItem('swiftbmb_theme', themeName);
}

// --- Admin System ---
function initAdminSystem() {
    // Create admin button
    let adminBtn = document.querySelector('.admin-btn');
    if (!adminBtn) {
        adminBtn = document.createElement('button');
        adminBtn.className = 'admin-btn';
        adminBtn.style.cssText = `
            display:inline-flex;align-items:center;gap:0.5rem;padding:0.5rem 1rem;
            font-size:0.75rem;background:var(--accent);color:var(--fg-inverse);
            border:none;border-radius:var(--radius-sm);cursor:pointer;
        `;
        adminBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>Admin';

        const navAdmin = document.querySelector('.nav-admin');
        if (navAdmin) navAdmin.appendChild(adminBtn);
    }

    // Admin button click
    adminBtn = document.querySelector('.admin-btn');
    if (adminBtn) {
        adminBtn.addEventListener('click', showAdminLogin);
    }
}

function showAdminLogin() {
    // Create login modal
    const modal = document.createElement('div');
    modal.style.cssText = `
        position:fixed;top:0;left:0;width:100%;height:100%;
        background:rgba(0,0,0,0.8);display:flex;align-items:center;justify-content:center;z-index:9999;
    `;
    modal.innerHTML = `
        <div style="
            background:var(--bg-card);padding:2rem;border-radius:8px;
            width:90%;max-width:350px;color:var(--fg-primary);text-align:center;
            animation:popIn 0.3s ease;
        ">
            <h3 style="margin:0 0 1rem 0;">Admin Login</h3>
            <p style="margin:0 0 1.5rem 0;color:var(--fg-secondary);">
                Manage SwiftBMB Productions
            </p>
            <input type="password" id="admin-pass" style="
                width:100%;padding:0.75rem;margin:0.5rem 0;
                border:1px solid var(--border);border-radius:4px;
                background:var(--bg-tertiary);color:var(--fg-primary);
                font-size:1rem;outline:none;text-align:center;
            " placeholder="Password">
            <div style="
                margin-top:1.5rem;display:flex;gap:0.5rem;justify-content:center;
            ">
                <button style="
                    flex:1;padding:0.5rem 1rem;background:var(--accent);
                    color:var(--fg-inverse);border:none;border-radius:4px;
                    font-weight:bold;cursor:pointer;
                " onclick="verifyAdmin()">Login</button>
                <button style="
                    flex:1;padding:0.5rem 1rem;background:var(--bg-tertiary);
                    color:var(--fg-secondary);border:none;border-radius:4px;
                    cursor:pointer;
                " onclick="this.parent.parent.remove();">Cancel</button>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    setTimeout(() => {
        const input = document.getElementById('admin-pass');
        if (input) input.focus();
    }, 100);

    modal.addEventListener('click', function(e) {
        if (e.target === modal) modal.remove();
    });
}

function verifyAdmin() {
    const pwd = document.getElementById('admin-pass')?.value;
    if (pwd === ADMIN_PASSWORD) {
        adminLoggedIn = true;
        const modal = document.querySelector('div[style*="position:fixed;top:0;left:0"]');
        if (modal) modal.remove();
        showAdminPanel();
    } else {
        showNotification('Incorrect password');
        const input = document.getElementById('admin-pass');
        if (input) { input.value = ''; input.focus(); }
    }
}

// --- Full Admin Panel ---
function showAdminPanel() {
    // Create admin panel
    const panel = document.createElement('div');
    panel.style.cssText = `
        position:fixed;top:0;left:0;width:100%;height:100%;
        background:var(--bg-primary);z-index:1001;overflow-y:auto;
        padding:var(--space-8);
    `;
    panel.innerHTML = `
        <div style="
            max-width:950px;margin:0 auto;background:var(--bg-card);
            padding:var(--space-8);border-radius:var(--radius-md);
        ">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:var(--space-6);">
                <h2 style="margin:0;color:var(--fg-primary);">SwiftBMB Admin</h2>
                <button class="admin-close" style="
                    background:var(--bg-tertiary);border:1px solid var(--border);
                    color:var(--fg-secondary);width:32px;height:32px;
                    border-radius:var(--radius-sm);font-size:1.5rem;
                    cursor:pointer;" onclick="this.parent.parent.remove()">×
                </button>
            </div>

            <!-- Theme Selection -->
            <div style="margin-bottom:var(--space-6);">
                <h4 style="margin:0 0 var(--space-3) 0;color:var(--fg-secondary);">
                    Theme Settings
                </h4>
                <p style="margin:0 0 var(--space-2) 0;color:var(--fg-secondary);">
                    Choose the look of your website
                </p>
                <div style="
                    display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1px));
                    gap:var(--space-2);
                ">
                    <label class="theme-option" style="
                        padding:var(--space-2);background:var(--bg-tertiary);
                        border:1px solid var(--border);border-radius:var(--radius-sm);
                        cursor:pointer;text-align:center;
                    " data-theme="swiftbmb">
                        <span style="
                            width:18px;height:18px;border-radius:4px;
                            background:var(--accent);display:inline-block;margin-right:5px;
                        "></span>Default
                    </label>
                    <label class="theme-option" style="
                        padding:var(--space-2);background:var(--bg-tertiary);
                        border:1px solid var(--border);border-radius:var(--radius-sm);
                        cursor:pointer;text-align:center;" data-theme="fire">
                        <span style="
                            width:18px;height:18px;border-radius:4px;
                            background:#ff4d4f;display:inline-block;margin-right:5px;
                        "></span>Fire
                    </label>
                    <label class="theme-option" style="
                        padding:var(--space-2);background:var(--bg-tertiary);
                        border:1px solid var(--border);border-radius:var(--radius-sm);
                        cursor:pointer;text-align:center;" data-theme="ocean">
                        <span style="
                            width:18px;height:18px;border-radius:4px;
                            background:#00bcd4;display:inline-block;margin-right:5px;
                        "></span>Ocean
                    </label>
                    <label class="theme-option" style="
                        padding:var(--space-2);background:var(--bg-tertiary);
                        border:1px solid var(--border);border-radius:var(--radius-sm);
                        cursor:pointer;text-align:center;" data-theme="purple">
                        <span style="
                            width:18px;height:18px;border-radius:4px;
                            background:#9c27b0;display:inline-block;margin-right:5px;
                        "></span>Purple
                    </label>
                </div>
            </div>

            <!-- Beat Management -->
            <div style="margin-bottom:var(--space-6);">
                <h4 style="margin:0 0 var(--space-3) 0;color:var(--fg-secondary);">
                    Beat Library
                </h4>
                <p style="margin:0 0 var(--space-2) 0;color:var(--fg-secondary);">
                    Add, edit, or delete beats
                </p>

                <div style="background:var(--bg-tertiary);padding:var(--space-4);border-radius:var(--radius-sm);margin-bottom:var(--space-4);">
                    <input type="text" id="new-beat-title" placeholder="Beat title"
                        style="width:100%;padding:0.5rem;margin:0.5rem 0;
                        border:1px solid var(--border);border-radius:4px;
                        background:var(--bg-primary);color:var(--fg-primary);" />
                    <input type="text" id="new-beat-genre" placeholder="Genre"
                        style="width:100%;padding:0.5rem;margin:0.5rem 0;
                        border:1px solid var(--border);border-radius:4px;
                        background:var(--bg-primary);color:var(--fg-primary);" />
                    <input type="number" id="new-beat-bpm" placeholder="BPM"
                        style="width:100%;padding:0.5rem;margin:0.5rem 0;
                        border:1px solid var(--border);border-radius:4px;
                        background:var(--bg-primary);color:var(--fg-primary);" />
                    <input type="text" id="new-beat-key" placeholder="Key"
                        style="width:100%;padding:0.5rem;margin:0.5rem 0;
                        border:1px solid var(--border);border-radius:4px;
                        background:var(--bg-primary);color:var(--fg-primary);" />
                    <input type="number" id="new-beat-lease-price" placeholder="Lease price"
                        style="width:100%;padding:0.5rem;margin:0.5rem 0;
                        border:1px solid var(--border);border-radius:4px;
                        background:var(--bg-primary);color:var(--fg-primary);" />
                    <input type="number" id="new-beat-exclusive-price" placeholder="Exclusive price"
                        style="width:100%;padding:0.5rem;margin:0.5rem 0;
                        border:1px solid var(--border);border-radius:4px;
                        background:var(--bg-primary);color:var(--fg-primary);" />
                    <button style="
                        width:100%;background:var(--accent);color:var(--fg-inverse);
                        border:none;padding:0.5rem;margin-top:0.5rem;
                        border-radius:4px;font-weight:bold;cursor:pointer;
                    " onclick="addBeatFromAdmin()">Add Beat</button>
                </div>

                <div id="admin-beats-list" style="max-height:250px;overflow-y:auto;margin-top:var(--space-4);">
                    <!-- Beats loaded here -->
                </div>
            </div>

            <!-- Orders Section -->
            <div style="margin-bottom:var(--space-6);">
                <h4 style="margin:0 0 var(--space-3) 0;color:var(--fg-secondary);">
                    Recent Orders
                </h4>
                <p style="margin:0 0 var(--space-2) 0;color:var(--fg-secondary);">
                    Orders from your cart
                </p>
                <div id="admin-orders-list" style="max-height:200px;overflow-y:auto;">
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(panel);

    // Load beats into the list
    loadBeatsIntoAdmin();

    // Add beat function
    window.addBeatFromAdmin = function() {
        const title = document.getElementById('new-beat-title')?.value;
        const genre = document.getElementById('new-beat-genre')?.value;

        if (!title || !genre) {
            showNotification('Title and genre are required');
            return;
        }

        const newBeat = {
            id: 'beat-' + Date.now(),
            title,
            producer: SITE_CONFIG.producerName,
            genre,
            bpm: document.getElementById('new-beat-bpm')?.value || 90,
            key: document.getElementById('new-beat-key')?.value || 'C Major',
            price: {
                lease: parseFloat(document.getElementById('new-beat-lease-price')?.value || '29.99'),
                exclusive: parseFloat(document.getElementById('new-beat-exclusive-price')?.value || '299')
            },
            artwork: 'https://picsum.photos/seed/new-beat/400/400.jpg',
            audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
            tags: [],
            featured: false
        };

        BEATS_DATA.push(newBeat);
        loadBeatsIntoAdmin();
        showNotification('Beat added successfully!');
    };

    // Edit beat function
    window.editBeat = function(index) {
        const beat = BEATS_DATA[index];
        if (!beat) return;

        const newTitle = prompt('Edit beat title:', beat.title);
        if (newTitle && newTitle.trim()) {
            beat.title = newTitle.trim();
            loadBeatsIntoAdmin();
            showNotification('Beat updated!');
        }
    };

    // Delete beat function
    window.deleteBeat = function(index) {
        if (confirm('Delete this beat?')) {
            BEATS_DATA.splice(index, 1);
            loadBeatsIntoAdmin();
            showNotification('Beat deleted!');
        }
    }
}

// --- Beat List Loading ---
function loadBeatsIntoAdmin() {
    const beatsList = document.getElementById('admin-beats-list');
    if (!beatsList) return;

    beatsList.innerHTML = BEATS_DATA.map((beat, i) => `
        <div style="
            padding:var(--space-3) var(--space-2) var(--space-3) 0;
            border-bottom:1px solid var(--border);
        ">
            <div style="flex:1;">
                <h5 style="margin:0 0 0.2rem 0;">${beat.title}</h5>
                <p style="margin:0;color:var(--fg-secondary);">
                    ${beat.producer} • ${beat.genre} • ${beat.bpm} BPM
                </p>
            </div>
            <div style="display:flex;gap:0.5rem;">
                <button class="btn btn-xs" style="
                    background:var(--bg-tertiary);color:var(--fg-primary);
                    border:none;padding:0.25rem 0.5rem;
                    border-radius:4px;font-size:0.75rem;
                " onclick="editBeat(${i})">Edit</button>
                <button class="btn btn-xs" style="
                    background:var(--bg-tertiary);color:var(--fg-primary);
                    border:none;padding:0.25rem 0.5rem;
                    border-radius:4px;font-size:0.75rem;
                " onclick="deleteBeat(${i})">Delete</button>
            </div>
        </div>
    `).join('');
}

// --- Notification System ---
function showNotification(message) {
    const notif = document.createElement('div');
    notif.style.cssText = `
        position:fixed;bottom:2rem;left:50%;transform:translateX(-50%);
        background:var(--bg-card);padding:1rem 1.5rem;
        border-radius:var(--radius-sm);color:var(--fg-primary);
        box-shadow:var(--shadow-lg);z-index:1000;
    `;
    notif.textContent = message;
    document.body.appendChild(notif);

    setTimeout(() => notif.remove(), 3000);
}