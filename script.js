
/* ==========================================
   ANTIQUEAUCTION
   Main Application Logic
   WD-AUC-005
========================================== */

"use strict";

// ==========================================
// 1. STORAGE CONFIGURATION
// ==========================================

const STORAGE = {
    antiques: "aa_antiques",
    watchlist: "aa_watchlist",
    bids: "aa_bids",
    user: "aa_user",
    valuations: "aa_valuations",
    contacts: "aa_contacts",
    theme: "aa_theme"
};

function readStorage(key, fallback) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : fallback;
    } catch (error) {
        console.error("Storage read error:", error);
        return fallback;
    }
}

function writeStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.error("Storage write error:", error);
        showToast("Unable to save data. Browser storage may be full.");
    }
}

// ==========================================
// 2. DEFAULT COLLECTION
// ==========================================

const defaultCollection = [
    {
        id: 1,
        name: "Victorian Mahogany Cabinet",
        category: "Furniture",
        era: "19th Century",
        origin: "England",
        condition: "Excellent",
        price: 72000,
        startingPrice: 50000,
        image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=900",
        description: "An elegant furniture piece inspired by Victorian craftsmanship, featuring rich wood tones and timeless detailing.",
        history: "Inspired by traditional nineteenth-century English furniture.",
        provenance: "Illustrative private collection record.",
        certificate: "AA-2026-001",
        seller: "Heritage Collections",
        featured: true
    },
    {
        id: 2,
        name: "European Classical Painting",
        category: "Art",
        era: "18th Century",
        origin: "France",
        condition: "Good",
        price: 98000,
        startingPrice: 80000,
        image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900",
        description: "An elegant classical artwork inspired by the visual traditions of European painting.",
        history: "Inspired by decorative European art traditions.",
        provenance: "Illustrative gallery collection record.",
        certificate: "AA-2026-002",
        seller: "Classic Art House",
        featured: true
    },
    {
        id: 3,
        name: "Golden Heritage Timepiece",
        category: "Jewelry",
        era: "19th Century",
        origin: "Switzerland",
        condition: "Excellent",
        price: 45000,
        startingPrice: 35000,
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=900",
        description: "A vintage-inspired pocket watch with an elegant gold-tone finish.",
        history: "Inspired by the mechanical watchmaking heritage of Switzerland.",
        provenance: "Illustrative collector archive.",
        certificate: "AA-2026-003",
        seller: "Vintage Timepieces",
        featured: true
    },
    {
        id: 4,
        name: "Collector's Vintage Book",
        category: "Books",
        era: "20th Century",
        origin: "United Kingdom",
        condition: "Good",
        price: 18000,
        startingPrice: 12000,
        image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=900",
        description: "A beautifully presented vintage volume inspired by traditional bookbinding.",
        history: "An example of classic printed literature.",
        provenance: "Illustrative private library record.",
        certificate: "AA-2026-004",
        seller: "Old Pages Gallery",
        featured: false
    },
    {
        id: 5,
        name: "Ornamental Heritage Mirror",
        category: "Furniture",
        era: "19th Century",
        origin: "Italy",
        condition: "Excellent",
        price: 62000,
        startingPrice: 45000,
        image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=900",
        description: "A decorative mirror inspired by classic European interior design.",
        history: "Inspired by traditional ornamental mirror craftsmanship.",
        provenance: "Illustrative Italian design collection.",
        certificate: "AA-2026-005",
        seller: "Heritage Collections",
        featured: true
    },
    {
        id: 6,
        name: "Royal Heritage Necklace",
        category: "Jewelry",
        era: "18th Century",
        origin: "India",
        condition: "Good",
        price: 125000,
        startingPrice: 100000,
        image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=900",
        description: "Traditional ornamental jewelry inspired by historic Indian design.",
        history: "Inspired by India's rich jewelry-making traditions.",
        provenance: "Illustrative private collection record.",
        certificate: "AA-2026-006",
        seller: "Royal Heritage",
        featured: true
    },
    {
        id: 7,
        name: "Antique Reading Collection",
        category: "Books",
        era: "19th Century",
        origin: "Italy",
        condition: "Fair",
        price: 22000,
        startingPrice: 15000,
        image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=900",
        description: "A literary collection inspired by traditional historical libraries.",
        history: "Inspired by nineteenth-century literary collections.",
        provenance: "Illustrative library record.",
        certificate: "AA-2026-007",
        seller: "Old Pages Gallery",
        featured: false
    },
    {
        id: 8,
        name: "Classical Framed Artwork",
        category: "Art",
        era: "20th Century",
        origin: "France",
        condition: "Excellent",
        price: 56000,
        startingPrice: 40000,
        image: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=900",
        description: "A decorative artwork with a traditional presentation and timeless aesthetic.",
        history: "Inspired by classic European gallery displays.",
        provenance: "Illustrative art collection record.",
        certificate: "AA-2026-008",
        seller: "Classic Art House",
        featured: false
    }
];

// ==========================================
// 3. APPLICATION STATE
// ==========================================

let antiques = readStorage(STORAGE.antiques, null);

if (!Array.isArray(antiques)) {
    antiques = defaultCollection;
    writeStorage(STORAGE.antiques, antiques);
}

let watchlist = readStorage(STORAGE.watchlist, []);
let bids = readStorage(STORAGE.bids, []);
let currentUser = readStorage(STORAGE.user, null);
let valuations = readStorage(STORAGE.valuations, []);
let contacts = readStorage(STORAGE.contacts, []);

if (!Array.isArray(watchlist)) watchlist = [];
if (!Array.isArray(bids)) bids = [];
if (!Array.isArray(valuations)) valuations = [];
if (!Array.isArray(contacts)) contacts = [];

const $ = selector => document.querySelector(selector);

// ==========================================
// 4. COMMON UTILITIES
// ==========================================

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function formatMoney(value) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(value);
}

function saveAll() {
    writeStorage(STORAGE.antiques, antiques);
    writeStorage(STORAGE.watchlist, watchlist);
    writeStorage(STORAGE.bids, bids);
    writeStorage(STORAGE.user, currentUser);
    writeStorage(STORAGE.valuations, valuations);
    writeStorage(STORAGE.contacts, contacts);
}

function showToast(message) {
    const toast = $("#toast");

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(showToast.timer);

    showToast.timer = setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

function getAntique(id) {
    return antiques.find(item => item.id === Number(id));
}

// ==========================================
// 5. MOBILE NAVIGATION
// ==========================================

const menuToggle = $("#menuToggle");
const navLinks = $("#navLinks");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.querySelector("i").className =
        isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.querySelector("i").className =
            "fa-solid fa-bars";
    });
});

// ==========================================
// 6. MODAL SYSTEM
// ==========================================

const modal = $("#mainModal");
const modalBody = $("#modalBody");

function openModal(content) {
    modalBody.innerHTML = content;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    $("#closeModal").focus();
}

function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
}

$("#closeModal").addEventListener("click", closeModal);

modal.addEventListener("click", event => {
    if (event.target === modal) {
        closeModal();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && modal.classList.contains("open")) {
        closeModal();
    }
});

// ==========================================
// 7. PRODUCT DISPLAY
// ==========================================

function renderProducts(items = antiques) {
    const grid = $("#productGrid");
    const empty = $("#emptyMessage");

    $("#resultCount").textContent =
        `${items.length} ${items.length === 1 ? "treasure" : "treasures"} found`;

    if (items.length === 0) {
        grid.innerHTML = "";
        empty.classList.remove("hidden");
        return;
    }

    empty.classList.add("hidden");

    grid.innerHTML = items.map(item => {
        const saved = watchlist.includes(item.id);

        return `
            <article class="product-card">

                <div class="product-image">

                    <img
                        src="${escapeHTML(item.image)}"
                        alt="${escapeHTML(item.name)}"
                        loading="lazy"
                        onerror="this.onerror=null;this.src='https://placehold.co/700x500/f0eae0/705039?text=Antique+Collection'"
                    >

                    <span class="product-tag">
                        ${item.featured ? "CURATED SELECTION" : "COLLECTIBLE"}
                    </span>

                    <button
                        class="watch-button ${saved ? "active" : ""}"
                        data-watch="${item.id}"
                        aria-label="${saved ? "Remove from" : "Add to"} watchlist"
                    >
                        <i class="${saved ? "fa-solid" : "fa-regular"} fa-heart"></i>
                    </button>

                </div>

                <div class="product-info">

                    <div class="product-meta">
                        <span>${escapeHTML(item.category)}</span>
                        <span>${escapeHTML(item.era)}</span>
                    </div>

                    <h3>${escapeHTML(item.name)}</h3>

                    <p class="product-description">
                        ${escapeHTML(item.origin)} ·
                        ${escapeHTML(item.condition)}
                    </p>

                    <div class="product-bottom">

                        <div class="product-price">
                            <small>Current Bid</small>
                            <strong>${formatMoney(item.price)}</strong>
                        </div>

                        <div class="product-actions">

                            <button class="small-btn"
                                data-details="${item.id}">
                                DETAILS
                            </button>

                            <button class="small-btn"
                                data-bid="${item.id}">
                                BID NOW
                            </button>

                        </div>

                    </div>

                </div>

            </article>
        `;
    }).join("");
}

// ==========================================
// 8. SEARCH AND FILTERS
// ==========================================

function filterProducts() {
    const search = $("#searchInput").value
        .trim().toLowerCase();

    const category = $("#categoryFilter").value;
    const era = $("#eraFilter").value;
    const sort = $("#sortFilter").value;

    let filtered = antiques.filter(item => {

        const searchableText = [
            item.name,
            item.category,
            item.origin,
            item.era,
            item.description
        ].join(" ").toLowerCase();

        const matchesSearch = searchableText.includes(search);

        const matchesCategory =
            category === "All" || item.category === category;

        const matchesEra =
            era === "All" || item.era === era;

        return matchesSearch && matchesCategory && matchesEra;
    });

    if (sort === "low") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
        filtered.sort((a, b) => b.price - a.price);
    } else {
        filtered.sort((a, b) => {
            return Number(b.featured) - Number(a.featured);
        });
    }

    renderProducts(filtered);
}

$("#searchInput").addEventListener("input", filterProducts);
$("#categoryFilter").addEventListener("change", filterProducts);
$("#eraFilter").addEventListener("change", filterProducts);
$("#sortFilter").addEventListener("change", filterProducts);

$("#clearFilters").addEventListener("click", () => {
    $("#searchInput").value = "";
    $("#categoryFilter").value = "All";
    $("#eraFilter").value = "All";
    $("#sortFilter").value = "default";

    filterProducts();
});

document.querySelectorAll(".category-card").forEach(card => {
    card.addEventListener("click", () => {
        $("#categoryFilter").value = card.dataset.category;
        filterProducts();

        $("#auctions").scrollIntoView({
            behavior: "smooth"
        });
    });
});

// ==========================================
// 9. WATCHLIST
// ==========================================

function toggleWatchlist(id) {
    if (watchlist.includes(id)) {
        watchlist = watchlist.filter(itemId => itemId !== id);
        showToast("Removed from your collection.");
    } else {
        watchlist.push(id);
        showToast("Added to your saved treasures.");
    }

    writeStorage(STORAGE.watchlist, watchlist);

    filterProducts();
    updateDashboard();
}

$("#productGrid").addEventListener("click", event => {
    const button = event.target.closest("[data-watch]");

    if (button) {
        toggleWatchlist(Number(button.dataset.watch));
    }
});

function showWatchlist() {
    const items = antiques.filter(item =>
        watchlist.includes(item.id)
    );

    const content = items.length
        ? items.map(item => `
            <div class="history-item">
                <span>${escapeHTML(item.name)}</span>
                <strong>${formatMoney(item.price)}</strong>
            </div>
        `).join("")
        : '<p class="muted">Your collection is waiting for its first treasure.</p>';

    openModal(`
        <span class="eyebrow">YOUR PRIVATE COLLECTION</span>
        <h2>Saved Treasures</h2>
        ${content}

        <button class="btn btn-dark full-btn"
            onclick="closeModal()">
            CONTINUE EXPLORING
        </button>
    `);
}

$("#watchlistButton").addEventListener("click", showWatchlist);
$("#footerWatchlist").addEventListener("click", showWatchlist);

// ==========================================
// 10. PRODUCT DETAILS
// ==========================================

function showDetails(id) {
    const item = getAntique(id);

    if (!item) return;

    openModal(`
        <span class="eyebrow">THE COLLECTOR'S EDITION</span>

        <h2>${escapeHTML(item.name)}</h2>

        <img
            class="detail-image"
            src="${escapeHTML(item.image)}"
            alt="${escapeHTML(item.name)}"
        >

        <div class="detail-price">
            ${formatMoney(item.price)}
        </div>

        <p class="detail-description">
            ${escapeHTML(item.description)}
        </p>

        <p><strong>Category:</strong> ${escapeHTML(item.category)}</p>
        <p><strong>Period:</strong> ${escapeHTML(item.era)}</p>
        <p><strong>Origin:</strong> ${escapeHTML(item.origin)}</p>
        <p><strong>Condition:</strong> ${escapeHTML(item.condition)}</p>
        <p><strong>History:</strong> ${escapeHTML(item.history)}</p>
        <p><strong>Provenance:</strong> ${escapeHTML(item.provenance)}</p>
        <p><strong>Seller:</strong> ${escapeHTML(item.seller)}</p>
        <p><strong>Record:</strong> ${escapeHTML(item.certificate)}</p>

        <button class="btn btn-dark full-btn"
            onclick="startBidding(${item.id})">
            <i class="fa-solid fa-gavel"></i>
            PLACE YOUR BID
        </button>
    `);
}

$("#productGrid").addEventListener("click", event => {
    const button = event.target.closest("[data-details]");

    if (button) {
        showDetails(button.dataset.details);
    }
});

// ==========================================
// 11. BIDDING
// ==========================================

function startBidding(id) {
    const item = getAntique(id);

    if (!item) return;

    if (!currentUser) {
        showToast("Sign in to participate in bidding.");
        showLogin();
        return;
    }

    openModal(`
        <span class="eyebrow">AUCTION PARTICIPATION</span>

        <h2>Place Your Bid</h2>

        <p>${escapeHTML(item.name)}</p>

        <p>Current Bid:
            <strong>${formatMoney(item.price)}</strong>
        </p>

        <form id="bidForm">

            <label for="bidAmount">Your Offer (INR)</label>

            <input
                type="number"
                id="bidAmount"
                min="${item.price + 1}"
                step="100"
                placeholder="Enter your bid"
                required
            >

            <button class="btn btn-dark full-btn" type="submit">
                CONFIRM BID
            </button>

        </form>

        <p>
            Demonstration bidding only. No real auction,
            payment or multi-user bidding is processed.
        </p>
    `);

    $("#bidForm").addEventListener("submit", event => {
        event.preventDefault();

        const amount = Number($("#bidAmount").value);

        if (!Number.isFinite(amount) || amount <= item.price) {
            showToast("Your bid must exceed the current bid.");
            return;
        }

        item.price = amount;

        bids.unshift({
            id: Date.now(),
            antiqueId: item.id,
            antiqueName: item.name,
            bidder: currentUser.name,
            amount,
            date: new Date().toISOString(),
            status: "Recorded"
        });

        saveAll();
        closeModal();
        filterProducts();
        updateDashboard();

        showToast("Your demo bid has been recorded!");
    });
}

$("#productGrid").addEventListener("click", event => {
    const button = event.target.closest("[data-bid]");

    if (button) {
        startBidding(button.dataset.bid);
    }
});

// ==========================================
// 12. LOGIN SYSTEM
// ==========================================

function showLogin() {
    openModal(`
        <span class="eyebrow">WELCOME TO ANTIQUEAUCTION</span>

        <h2>Collector Sign In</h2>

        <p>
            Enter your details to access your demonstration collector dashboard.
        </p>

        <form id="loginForm">

            <label for="loginName">Full Name</label>
            <input type="text" id="loginName"
                placeholder="Enter your full name" required>

            <label for="loginEmail">Email Address</label>
            <input type="email" id="loginEmail"
                placeholder="Enter your email" required>

            <button type="submit" class="btn btn-dark full-btn">
                CONTINUE
            </button>

        </form>

        <p>
            Demo authentication only. This is not a secure account system.
        </p>
    `);

    $("#loginForm").addEventListener("submit", event => {
        event.preventDefault();

        const name = $("#loginName").value.trim();
        const email = $("#loginEmail").value.trim();

        if (!name || !email) {
            showToast("Please complete both fields.");
            return;
        }

        currentUser = {
            name,
            email,
            joined: new Date().toISOString()
        };

        writeStorage(STORAGE.user, currentUser);

        closeModal();
        updateDashboard();

        showToast(`Welcome, ${name}!`);
    });
}

$("#loginButton").addEventListener("click", showLogin);
$("#footerLogin").addEventListener("click", showLogin);

// ==========================================
// 13. COLLECTOR DASHBOARD
// ==========================================

function updateDashboard() {
    const savedItems = antiques.filter(item =>
        watchlist.includes(item.id)
    );

    const sellerItems = antiques.filter(item =>
        item.isSellerItem === true
    );

    $("#watchCount").textContent = watchlist.length;

    $("#dashboardWatch").textContent = watchlist.length;
    $("#dashboardBids").textContent = bids.length;
    $("#dashboardWon").textContent = 0;
    $("#sellerCount").textContent = sellerItems.length;

    $("#dashboardUser").textContent = currentUser
        ? `WELCOME, ${currentUser.name.toUpperCase()}`
        : "GUEST COLLECTOR";

    $("#watchlistItems").innerHTML = savedItems.length
        ? savedItems.map(item => `
            <div class="history-item">
                <span>${escapeHTML(item.name)}</span>
                <strong>${formatMoney(item.price)}</strong>
            </div>
        `).join("")
        : '<p class="muted">No saved treasures yet.</p>';

    $("#bidHistory").innerHTML = bids.length
        ? bids.slice(0, 8).map(bid => `
            <div class="history-item">
                <span>${escapeHTML(bid.antiqueName)}</span>
                <strong>${formatMoney(bid.amount)}</strong>
            </div>
        `).join("")
        : '<p class="muted">Your bidding activity will appear here.</p>';
}

// ==========================================
// 14. SELLER LISTING
// ==========================================

function showSellerForm() {
    if (!currentUser) {
        showToast("Sign in before creating a listing.");
        showLogin();
        return;
    }

    openModal(`
        <span class="eyebrow">THE SELLER'S STUDIO</span>

        <h2>List Your Antique</h2>

        <p>Present your collectible to our marketplace.</p>

        <form id="sellerForm">

            <label for="sellerName">Antique Name</label>
            <input id="sellerName" type="text"
                placeholder="Enter item name" required>

            <label for="sellerCategory">Category</label>
            <select id="sellerCategory" required>
                <option value="">Select category</option>
                <option>Furniture</option>
                <option>Art</option>
                <option>Jewelry</option>
                <option>Books</option>
            </select>

            <label for="sellerEra">Era</label>
            <select id="sellerEra" required>
                <option value="">Select period</option>
                <option>18th Century</option>
                <option>19th Century</option>
                <option>20th Century</option>
            </select>

            <label for="sellerOrigin">Origin</label>
            <input id="sellerOrigin" type="text"
                placeholder="Country of origin" required>

            <label for="sellerCondition">Condition</label>
            <select id="sellerCondition" required>
                <option>Excellent</option>
                <option>Good</option>
                <option>Fair</option>
            </select>

            <label for="sellerPrice">Starting Price (INR)</label>
            <input id="sellerPrice" type="number"
                min="1" step="1" required>

            <label for="sellerImage">Image URL</label>
            <input id="sellerImage" type="url"
                placeholder="https://example.com/image.jpg" required>

            <label for="sellerDescription">Description</label>
            <textarea id="sellerDescription"
                rows="3" required></textarea>

            <button class="btn btn-dark full-btn" type="submit">
                PUBLISH LISTING
            </button>

        </form>
    `);

    $("#sellerForm").addEventListener("submit", event => {
        event.preventDefault();

        const price = Number($("#sellerPrice").value);
        const image = $("#sellerImage").value.trim();

        if (!Number.isFinite(price) || price <= 0) {
            showToast("Please enter a valid price.");
            return;
        }

        let validURL;

        try {
            validURL = new URL(image);
        } catch {
            showToast("Please enter a valid image URL.");
            return;
        }

        if (!["https:", "http:"].includes(validURL.protocol)) {
            showToast("Use a valid HTTP or HTTPS image URL.");
            return;
        }

        const newItem = {
            id: Date.now(),
            name: $("#sellerName").value.trim(),
            category: $("#sellerCategory").value,
            era: $("#sellerEra").value,
            origin: $("#sellerOrigin").value.trim(),
            condition: $("#sellerCondition").value,
            price,
            startingPrice: price,
            image,
            description: $("#sellerDescription").value.trim(),
            history: "Seller-provided description.",
            provenance: "Documentation pending.",
            certificate: "PENDING-" + Date.now(),
            seller: currentUser.name,
            featured: false,
            isSellerItem: true
        };

        antiques.unshift(newItem);

        saveAll();
        closeModal();
        filterProducts();
        updateDashboard();

        showToast("Your antique listing has been published!");
    });
}

$("#sellerButton").addEventListener("click", showSellerForm);

$("#footerSeller").addEventListener("click", event => {
    event.preventDefault();
    showSellerForm();
});

// ==========================================
// 15. VALUATION SYSTEM
// ==========================================

$("#valuationForm").addEventListener("submit", event => {
    event.preventDefault();

    const name = $("#valuationName").value.trim();
    const itemName = $("#valuationItem").value.trim();
    const category = $("#valuationCategory").value;
    const age = $("#valuationAge").value;
    const condition = $("#valuationCondition").value;

    const categoryBase = {
        Furniture: 5000,
        Art: 7000,
        Jewelry: 4500,
        Books: 1200
    };

    const ageMultiplier = {
        "18th Century": 2.2,
        "19th Century": 1.7,
        "20th Century": 1.2,
        Unknown: 1
    };

    const conditionMultiplier = {
        Excellent: 1.5,
        Good: 1.2,
        Fair: 0.8,
        "Restoration Required": 0.5
    };

    if (!name || !itemName || !category || !age || !condition) {
        showToast("Complete all valuation fields.");
        return;
    }

    const estimate = Math.round(
        categoryBase[category] *
        ageMultiplier[age] *
        conditionMultiplier[condition]
    );

    const record = {
        id: Date.now(),
        name,
        itemName,
        category,
        age,
        condition,
        estimate,
        date: new Date().toISOString()
    };

    valuations.unshift(record);
    writeStorage(STORAGE.valuations, valuations);

    const result = $("#valuationResult");

    result.classList.remove("hidden");

    result.innerHTML = `
        <strong>PRELIMINARY ESTIMATE</strong>

        <h3>${formatMoney(estimate)}</h3>

        <p>Reference: VAL-${record.id}</p>
        <p>Item: ${escapeHTML(itemName)}</p>
        <p>Category: ${escapeHTML(category)}</p>

        <small>
            This is a simulated educational estimate.
            It is not an expert appraisal or verified market value.
        </small>
    `;

    showToast("Your estimate is ready.");
});

// ==========================================
// 16. CERTIFICATE LOOKUP
// ==========================================

$("#verifyForm").addEventListener("submit", event => {
    event.preventDefault();

    const certificate = $("#certificateInput")
        .value.trim().toUpperCase();

    const item = antiques.find(antique =>
        antique.certificate.toUpperCase() === certificate
    );

    const result = $("#verifyResult");

    if (item && !certificate.startsWith("PENDING-")) {
        result.innerHTML = `
            <i class="fa-solid fa-circle-check"></i>
            Sample record found: ${escapeHTML(item.name)}
            <br>
            Reference: ${escapeHTML(item.certificate)}
            <br>
            This record is illustrative, not independent proof of authenticity.
        `;
    } else {
        result.textContent =
            "No matching sample record found. Please check your reference.";
    }
});

// ==========================================
// 17. CONTACT FORM
// ==========================================

$("#contactForm").addEventListener("submit", event => {
    event.preventDefault();

    const contact = {
        id: Date.now(),
        name: $("#contactName").value.trim(),
        email: $("#contactEmail").value.trim(),
        subject: $("#contactSubject").value.trim(),
        message: $("#contactMessage").value.trim(),
        date: new Date().toISOString()
    };

    contacts.unshift(contact);

    writeStorage(STORAGE.contacts, contacts);

    $("#contactForm").reset();

    showToast("Your message has been saved in this demo.");
});

// ==========================================
// 18. DARK AND LIGHT MODE
// ==========================================

function applyTheme(theme) {
    document.body.classList.toggle(
        "dark-mode",
        theme === "dark"
    );

    const icon = $("#themeToggle").querySelector("i");

    icon.className = theme === "dark"
        ? "fa-solid fa-sun"
        : "fa-regular fa-moon";
}

let savedTheme = readStorage(STORAGE.theme, "light");

if (!["light", "dark"].includes(savedTheme)) {
    savedTheme = "light";
}

applyTheme(savedTheme);

$("#themeToggle").addEventListener("click", () => {
    const isDark = !document.body.classList.contains("dark-mode");

    savedTheme = isDark ? "dark" : "light";

    writeStorage(STORAGE.theme, savedTheme);
    applyTheme(savedTheme);
});

// ==========================================
// 19. APPLICATION INITIALIZATION
// ==========================================

function initializeWebsite() {
    renderProducts();
    updateDashboard();

    console.log("AntiqueAuction loaded successfully.");
    console.log("Project ID: WD-AUC-005");
    console.log("Storage: LocalStorage");
    console.log("Products:", antiques.length);
}

initializeWebsite();
