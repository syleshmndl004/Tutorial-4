/* ============================================================
   Travel & Tourism – main script
   ============================================================ */

/* ── Package data (client-side store) ── */
const PACKAGES = [
    {
        id: 1,
        name: "Parisian Dreams",
        destination: "Paris, France",
        category: "Europe",
        price: 1200,
        duration: "7 Days",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1527631746610-bca00a040d60?q=80&w=1974&auto=format&fit=crop",
        description: "Experience the romance of Paris. Visit the Eiffel Tower, Louvre Museum, and enjoy a cruise on the Seine.",
        highlights: [
            "Eiffel Tower visit with priority access",
            "Louvre Museum guided tour",
            "Seine River dinner cruise",
            "Montmartre & Sacré-Cœur",
            "Palace of Versailles day trip",
            "All breakfasts included"
        ]
    },
    {
        id: 2,
        name: "Tokyo Express",
        destination: "Tokyo, Japan",
        category: "Asia",
        price: 1500,
        duration: "10 Days",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?q=80&w=2070&auto=format&fit=crop",
        description: "Explore the vibrant culture of Tokyo. From ancient temples to modern skyscrapers, Tokyo has it all.",
        highlights: [
            "Senso-ji Temple visit",
            "Shibuya Crossing experience",
            "Mount Fuji day trip",
            "Traditional tea ceremony",
            "Akihabara electronic district",
            "Bullet train (Shinkansen) ride"
        ]
    },
    {
        id: 3,
        name: "New York Adventure",
        destination: "New York, USA",
        category: "Americas",
        price: 1000,
        duration: "5 Days",
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?q=80&w=1974&auto=format&fit=crop",
        description: "The city that never sleeps. See the Statue of Liberty, Times Square, and Central Park.",
        highlights: [
            "Statue of Liberty & Ellis Island",
            "Times Square & Broadway show",
            "Central Park guided walk",
            "Empire State Building observation deck",
            "Brooklyn Bridge walk",
            "Museum of Modern Art (MoMA)"
        ]
    },
    {
        id: 4,
        name: "Safari Expedition",
        destination: "Nairobi, Kenya",
        category: "Africa",
        price: 2500,
        duration: "8 Days",
        rating: 5.0,
        image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=2068&auto=format&fit=crop",
        description: "Witness the Great Migration and explore the iconic Masai Mara. An unforgettable African adventure.",
        highlights: [
            "Masai Mara game drives (morning & evening)",
            "Great Migration viewing (seasonal)",
            "Maasai village cultural visit",
            "Hot air balloon safari",
            "Amboseli National Park",
            "Full board lodge accommodation"
        ]
    },
    {
        id: 5,
        name: "Bali Retreat",
        destination: "Bali, Indonesia",
        category: "Asia",
        price: 900,
        duration: "6 Days",
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1938&auto=format&fit=crop",
        description: "Unwind in the island of gods. Stunning temples, lush rice terraces, and pristine beaches await.",
        highlights: [
            "Ubud Monkey Forest",
            "Tegallalang Rice Terraces",
            "Tanah Lot Temple at sunset",
            "Traditional Balinese spa & massage",
            "Kuta Beach leisure time",
            "Cooking class with local chef"
        ]
    },
    {
        id: 6,
        name: "Rome & Amalfi Coast",
        destination: "Italy",
        category: "Europe",
        price: 1800,
        duration: "9 Days",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1555992336-03a23c7b20ee?q=80&w=1964&auto=format&fit=crop",
        description: "Explore ancient Rome and the breathtaking Amalfi Coast. History, culture, and stunning coastlines.",
        highlights: [
            "Colosseum & Roman Forum",
            "Vatican Museums & Sistine Chapel",
            "Positano village exploration",
            "Pompeii archaeological site",
            "Capri island day trip",
            "Authentic Italian cooking class"
        ]
    }
];

/* ── Utility helpers ── */
function getQueryParam(key) {
    return new URLSearchParams(window.location.search).get(key);
}

function getBookings() {
    return JSON.parse(localStorage.getItem('tt_bookings') || '[]');
}

function saveBookings(bookings) {
    localStorage.setItem('tt_bookings', JSON.stringify(bookings));
}

function getCurrentUser() {
    return JSON.parse(localStorage.getItem('tt_user') || 'null');
}

function showAlert(el, msg, type = 'success') {
    el.textContent = msg;
    el.className = `alert alert-${type} show`;
    setTimeout(() => el.classList.remove('show'), 4000);
}

async function hashPassword(password) {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(hashBuffer))
        .map(b => b.toString(16).padStart(2, '0'))
        .join('');
}

/* ── Package card HTML builder ── */
function buildPackageCard(pkg) {
    return `
        <div class="package" data-id="${pkg.id}" data-category="${pkg.category}" data-price="${pkg.price}">
            <div class="package-img-wrap">
                <img src="${pkg.image}" alt="${pkg.name}" loading="lazy">
                <span class="package-badge">${pkg.category}</span>
            </div>
            <div class="package-body">
                <h3>${pkg.name}</h3>
                <div class="package-meta">
                    <span>📍 ${pkg.destination}</span>
                    <span>⏱ ${pkg.duration}</span>
                    <span>⭐ ${pkg.rating}</span>
                </div>
                <p>${pkg.description}</p>
            </div>
            <div class="package-footer">
                <span class="package-price">$${pkg.price.toLocaleString()}</span>
                <div class="btn-group">
                    <a href="package-details.html?id=${pkg.id}" class="btn btn-outline btn-sm">Details</a>
                    <a href="booking.html?id=${pkg.id}" class="btn btn-primary btn-sm">Book Now</a>
                </div>
            </div>
        </div>`;
}

/* ============================================================
   PACKAGES PAGE
   ============================================================ */
function initPackagesPage() {
    const list = document.getElementById('package-list');
    if (!list) return;

    const searchInput = document.getElementById('search-input');
    const categoryFilter = document.getElementById('category-filter');
    const sortFilter = document.getElementById('sort-filter');

    function renderPackages() {
        const query = searchInput ? searchInput.value.toLowerCase() : '';
        const category = categoryFilter ? categoryFilter.value : '';
        const sort = sortFilter ? sortFilter.value : '';

        let filtered = PACKAGES.filter(p => {
            const matchQuery = p.name.toLowerCase().includes(query) ||
                               p.destination.toLowerCase().includes(query) ||
                               p.description.toLowerCase().includes(query);
            const matchCategory = !category || p.category === category;
            return matchQuery && matchCategory;
        });

        if (sort === 'price-asc')  filtered.sort((a, b) => a.price - b.price);
        if (sort === 'price-desc') filtered.sort((a, b) => b.price - a.price);
        if (sort === 'rating')     filtered.sort((a, b) => b.rating - a.rating);

        list.innerHTML = filtered.length
            ? filtered.map(buildPackageCard).join('')
            : '<p style="text-align:center;color:var(--gray);padding:40px;">No packages found. Try a different search.</p>';
    }

    if (searchInput)  searchInput.addEventListener('input', renderPackages);
    if (categoryFilter) categoryFilter.addEventListener('change', renderPackages);
    if (sortFilter)   sortFilter.addEventListener('change', renderPackages);

    renderPackages();
}

/* ============================================================
   PACKAGE DETAILS PAGE
   ============================================================ */
function initPackageDetailsPage() {
    const wrap = document.getElementById('package-detail-wrap');
    if (!wrap) return;

    const id = parseInt(getQueryParam('id'), 10);
    const pkg = PACKAGES.find(p => p.id === id);

    if (!pkg) {
        wrap.innerHTML = '<p style="text-align:center;padding:60px;color:var(--gray);">Package not found.</p>';
        return;
    }

    document.title = `${pkg.name} – Travel & Tourism`;

    wrap.innerHTML = `
        <div class="package-detail-grid">
            <div class="package-detail-img">
                <img src="${pkg.image}" alt="${pkg.name}">
            </div>
            <div class="package-detail-info">
                <span class="package-badge">${pkg.category}</span>
                <h1>${pkg.name}</h1>
                <div class="price-tag">$${pkg.price.toLocaleString()} <small style="font-size:1rem;color:var(--gray)">per person</small></div>
                <div class="detail-meta">
                    <div class="detail-meta-item">
                        <div class="label">Destination</div>
                        <div class="value">📍 ${pkg.destination}</div>
                    </div>
                    <div class="detail-meta-item">
                        <div class="label">Duration</div>
                        <div class="value">⏱ ${pkg.duration}</div>
                    </div>
                    <div class="detail-meta-item">
                        <div class="label">Rating</div>
                        <div class="value">⭐ ${pkg.rating}/5</div>
                    </div>
                </div>
                <p>${pkg.description}</p>
                <h3 style="margin-bottom:10px;color:var(--dark);">What's Included</h3>
                <ul class="highlights-list">
                    ${pkg.highlights.map(h => `<li>${h}</li>`).join('')}
                </ul>
                <a href="booking.html?id=${pkg.id}" class="btn btn-primary">Book This Package</a>
                <a href="packages.html" class="btn btn-outline" style="margin-left:10px;">Back to Packages</a>
            </div>
        </div>`;
}

/* ============================================================
   BOOKING PAGE
   ============================================================ */
function initBookingPage() {
    const formWrap = document.getElementById('booking-form-wrap');
    const summaryWrap = document.getElementById('booking-summary-wrap');
    if (!formWrap) return;

    const id = parseInt(getQueryParam('id'), 10);
    const pkg = PACKAGES.find(p => p.id === id);

    if (!pkg) {
        formWrap.innerHTML = '<p style="color:var(--gray);">Package not found. <a href="packages.html">Browse packages</a></p>';
        return;
    }

    // Populate summary
    if (summaryWrap) {
        summaryWrap.innerHTML = `
            <h3>Booking Summary</h3>
            <img class="booking-summary-img" src="${pkg.image}" alt="${pkg.name}">
            <div class="summary-line"><span>Package</span><span>${pkg.name}</span></div>
            <div class="summary-line"><span>Destination</span><span>${pkg.destination}</span></div>
            <div class="summary-line"><span>Duration</span><span>${pkg.duration}</span></div>
            <div class="summary-line" id="summary-travellers"><span>Travellers</span><span>1</span></div>
            <div class="summary-line" id="summary-total"><span>Total</span><span>$${pkg.price.toLocaleString()}</span></div>`;
    }

    formWrap.innerHTML = `
        <div class="alert" id="booking-alert"></div>
        <div class="form-row">
            <div class="form-group">
                <label for="first-name">First Name *</label>
                <input type="text" id="first-name" placeholder="John" required>
            </div>
            <div class="form-group">
                <label for="last-name">Last Name *</label>
                <input type="text" id="last-name" placeholder="Doe" required>
            </div>
        </div>
        <div class="form-group">
            <label for="email-book">Email Address *</label>
            <input type="email" id="email-book" placeholder="john@example.com" required>
        </div>
        <div class="form-group">
            <label for="phone">Phone Number *</label>
            <input type="tel" id="phone" placeholder="+1 234 567 8900" required>
        </div>
        <div class="form-row">
            <div class="form-group">
                <label for="travel-date">Travel Date *</label>
                <input type="date" id="travel-date" required>
            </div>
            <div class="form-group">
                <label for="travellers">Number of Travellers *</label>
                <input type="number" id="travellers" value="1" min="1" max="20" required>
            </div>
        </div>
        <div class="form-group">
            <label for="special-requests">Special Requests</label>
            <textarea id="special-requests" placeholder="Any dietary requirements, accessibility needs, etc."></textarea>
        </div>
        <button class="btn btn-primary" id="confirm-booking-btn" type="button">Confirm Booking</button>`;

    // Set minimum date to today
    const travelDateInput = document.getElementById('travel-date');
    if (travelDateInput) {
        travelDateInput.min = new Date().toISOString().split('T')[0];
    }

    // Live total update
    const travellersInput = document.getElementById('travellers');
    const summaryTotal = document.getElementById('summary-total');
    const summaryTravellers = document.getElementById('summary-travellers');

    if (travellersInput) {
        travellersInput.addEventListener('input', () => {
            const n = Math.max(1, parseInt(travellersInput.value) || 1);
            const total = pkg.price * n;
            if (summaryTravellers) summaryTravellers.querySelector('span:last-child').textContent = n;
            if (summaryTotal)     summaryTotal.querySelector('span:last-child').textContent = `$${total.toLocaleString()}`;
        });
    }

    // Confirm booking
    document.getElementById('confirm-booking-btn').addEventListener('click', () => {
        const firstName   = document.getElementById('first-name').value.trim();
        const lastName    = document.getElementById('last-name').value.trim();
        const email       = document.getElementById('email-book').value.trim();
        const phone       = document.getElementById('phone').value.trim();
        const travelDate  = document.getElementById('travel-date').value;
        const numTravellers = parseInt(document.getElementById('travellers').value) || 1;
        const requests    = document.getElementById('special-requests').value.trim();
        const alertEl     = document.getElementById('booking-alert');

        if (!firstName || !lastName || !email || !phone || !travelDate) {
            showAlert(alertEl, 'Please fill in all required fields.', 'error');
            return;
        }

        const booking = {
            id: Date.now(),
            packageId: pkg.id,
            packageName: pkg.name,
            destination: pkg.destination,
            image: pkg.image,
            firstName, lastName, email, phone,
            travelDate, numTravellers,
            totalPrice: pkg.price * numTravellers,
            specialRequests: requests,
            status: 'Confirmed',
            bookedOn: new Date().toLocaleDateString()
        };

        const bookings = getBookings();
        bookings.push(booking);
        saveBookings(bookings);

        showAlert(alertEl, '🎉 Booking confirmed! Redirecting to your booking history…', 'success');
        setTimeout(() => { window.location.href = 'booking-history.html'; }, 2000);
    });
}

/* ============================================================
   BOOKING HISTORY PAGE
   ============================================================ */
function initBookingHistoryPage() {
    const tableWrap = document.getElementById('history-wrap');
    if (!tableWrap) return;

    const bookings = getBookings();

    if (!bookings.length) {
        tableWrap.innerHTML = `
            <div class="no-history">
                <div class="icon">📋</div>
                <h3>No bookings yet</h3>
                <p>You haven't made any bookings. <a href="packages.html" style="color:var(--primary)">Browse our packages</a> to get started!</p>
            </div>`;
        return;
    }

    tableWrap.innerHTML = `
        <div class="history-table-wrap">
            <table class="history-table">
                <thead>
                    <tr>
                        <th>Package</th>
                        <th>Destination</th>
                        <th>Travel Date</th>
                        <th>Travellers</th>
                        <th>Total</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    ${bookings.map(b => `
                        <tr>
                            <td><strong>${b.packageName}</strong><br><small style="color:var(--gray)">Booked: ${b.bookedOn}</small></td>
                            <td>${b.destination}</td>
                            <td>${b.travelDate}</td>
                            <td>${b.numTravellers}</td>
                            <td><strong>$${b.totalPrice.toLocaleString()}</strong></td>
                            <td><span class="status-badge status-${b.status.toLowerCase()}">${b.status}</span></td>
                            <td><button class="btn btn-danger btn-sm" onclick="cancelBooking(${b.id})">Cancel</button></td>
                        </tr>`).join('')}
                </tbody>
            </table>
        </div>`;
}

function cancelBooking(id) {
    if (!confirm('Are you sure you want to cancel this booking?')) return;
    const bookings = getBookings().map(b => b.id === id ? { ...b, status: 'Cancelled' } : b);
    saveBookings(bookings);
    initBookingHistoryPage();
}

/* ============================================================
   LOGIN PAGE
   ============================================================ */
function initLoginPage() {
    const form = document.getElementById('login-form');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email    = document.getElementById('login-email').value.trim();
        const password = document.getElementById('login-password').value;
        const alertEl  = document.getElementById('login-alert');

        if (!email || !password) {
            showAlert(alertEl, 'Please enter your email and password.', 'error');
            return;
        }

        const hashed = await hashPassword(password);
        const users = JSON.parse(localStorage.getItem('tt_users') || '[]');
        const user = users.find(u => u.email === email && u.passwordHash === hashed);

        if (user) {
            localStorage.setItem('tt_user', JSON.stringify({ name: user.name, email: user.email }));
            showAlert(alertEl, `Welcome back, ${user.name}! Redirecting…`, 'success');
            setTimeout(() => { window.location.href = 'index.html'; }, 1500);
        } else {
            showAlert(alertEl, 'Invalid email or password. Please try again.', 'error');
        }
    });
}

/* ============================================================
   REGISTER PAGE
   ============================================================ */
function initRegisterPage() {
    const form = document.getElementById('register-form');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name     = document.getElementById('reg-name').value.trim();
        const email    = document.getElementById('reg-email').value.trim();
        const password = document.getElementById('reg-password').value;
        const confirm  = document.getElementById('reg-confirm').value;
        const alertEl  = document.getElementById('register-alert');

        if (!name || !email || !password || !confirm) {
            showAlert(alertEl, 'Please fill in all fields.', 'error');
            return;
        }
        if (password !== confirm) {
            showAlert(alertEl, 'Passwords do not match.', 'error');
            return;
        }
        if (password.length < 6) {
            showAlert(alertEl, 'Password must be at least 6 characters.', 'error');
            return;
        }

        const users = JSON.parse(localStorage.getItem('tt_users') || '[]');
        if (users.find(u => u.email === email)) {
            showAlert(alertEl, 'An account with this email already exists.', 'error');
            return;
        }

        const passwordHash = await hashPassword(password);
        users.push({ name, email, passwordHash });
        localStorage.setItem('tt_users', JSON.stringify(users));
        localStorage.setItem('tt_user', JSON.stringify({ name, email }));

        showAlert(alertEl, `Account created! Welcome, ${name}! Redirecting…`, 'success');
        setTimeout(() => { window.location.href = 'index.html'; }, 1500);
    });
}

/* ============================================================
   INDEX / HOME PAGE – featured packages
   ============================================================ */
function initHomePage() {
    const featuredWrap = document.getElementById('featured-packages');
    if (!featuredWrap) return;

    const featured = PACKAGES.slice(0, 3);
    featuredWrap.innerHTML = featured.map(buildPackageCard).join('');
}

/* ============================================================
   ADMIN – Manage Packages
   ============================================================ */
function initAdminPackages() {
    const tableBody = document.getElementById('packages-tbody');
    if (!tableBody) return;

    let adminPackages = JSON.parse(localStorage.getItem('tt_admin_packages') || 'null') || PACKAGES;

    function renderTable() {
        tableBody.innerHTML = adminPackages.map(p => `
            <tr>
                <td>${p.id}</td>
                <td><img src="${p.image}" alt="${p.name}" style="width:60px;height:40px;object-fit:cover;border-radius:4px;"> ${p.name}</td>
                <td>${p.destination}</td>
                <td>${p.category}</td>
                <td>$${p.price.toLocaleString()}</td>
                <td>${p.duration}</td>
                <td>
                    <div class="action-btns">
                        <button class="btn btn-primary btn-sm" onclick="openEditModal(${p.id})">Edit</button>
                        <button class="btn btn-danger btn-sm" onclick="deletePackage(${p.id})">Delete</button>
                    </div>
                </td>
            </tr>`).join('');
    }

    window.deletePackage = function(id) {
        if (!confirm('Delete this package?')) return;
        adminPackages = adminPackages.filter(p => p.id !== id);
        localStorage.setItem('tt_admin_packages', JSON.stringify(adminPackages));
        renderTable();
    };

    window.openEditModal = function(id) {
        const pkg = adminPackages.find(p => p.id === id);
        if (!pkg) return;
        document.getElementById('edit-id').value   = pkg.id;
        document.getElementById('edit-name').value  = pkg.name;
        document.getElementById('edit-dest').value  = pkg.destination;
        document.getElementById('edit-cat').value   = pkg.category;
        document.getElementById('edit-price').value = pkg.price;
        document.getElementById('edit-dur').value   = pkg.duration;
        document.getElementById('edit-desc').value  = pkg.description;
        document.getElementById('edit-modal').classList.add('open');
    };

    window.closeEditModal = function() {
        document.getElementById('edit-modal').classList.remove('open');
    };

    const editForm = document.getElementById('edit-form');
    if (editForm) {
        editForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const id = parseInt(document.getElementById('edit-id').value);
            adminPackages = adminPackages.map(p => p.id === id ? {
                ...p,
                name:        document.getElementById('edit-name').value,
                destination: document.getElementById('edit-dest').value,
                category:    document.getElementById('edit-cat').value,
                price:       parseFloat(document.getElementById('edit-price').value),
                duration:    document.getElementById('edit-dur').value,
                description: document.getElementById('edit-desc').value
            } : p);
            localStorage.setItem('tt_admin_packages', JSON.stringify(adminPackages));
            closeEditModal();
            renderTable();
        });
    }

    const addForm = document.getElementById('add-form');
    if (addForm) {
        addForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const newPkg = {
                id:          Date.now(),
                name:        document.getElementById('add-name').value,
                destination: document.getElementById('add-dest').value,
                category:    document.getElementById('add-cat').value,
                price:       parseFloat(document.getElementById('add-price').value),
                duration:    document.getElementById('add-dur').value,
                description: document.getElementById('add-desc').value,
                image:       document.getElementById('add-image').value || 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=2070',
                highlights:  [],
                rating:      4.5
            };
            adminPackages.push(newPkg);
            localStorage.setItem('tt_admin_packages', JSON.stringify(adminPackages));
            addForm.reset();
            renderTable();
        });
    }

    renderTable();
}

/* ============================================================
   BOOTSTRAP – detect current page and initialize
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
    const path = window.location.pathname;
    const page = path.split('/').pop() || 'index.html';

    if (page === 'index.html' || page === '') initHomePage();
    if (page === 'packages.html')             initPackagesPage();
    if (page === 'package-details.html')      initPackageDetailsPage();
    if (page === 'booking.html')              initBookingPage();
    if (page === 'booking-history.html')      initBookingHistoryPage();
    if (page === 'login.html')                initLoginPage();
    if (page === 'register.html')             initRegisterPage();
    if (page === 'manage-packages.php')       initAdminPackages();
});