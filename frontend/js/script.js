// =====================
// Data Store (localStorage)
// =====================
const DB = {
    getPackages() {
        const stored = localStorage.getItem('tt_packages');
        if (stored) return JSON.parse(stored);
        const defaults = [
            {
                id: 1,
                name: 'Parisian Dreams',
                destination: 'Paris, France',
                duration: '7 Days / 6 Nights',
                price: 1200,
                image: 'https://images.unsplash.com/photo-1527631746610-bca00a040d60?q=80&w=800&auto=format&fit=crop',
                description: 'Experience the romance of Paris. Visit the Eiffel Tower, Louvre Museum, and enjoy a cruise on the Seine River through the heart of the city.',
                includes: ['Return Airfare', 'Hotel Accommodation (6 nights)', 'Daily Breakfast', 'City Tour', 'Seine River Cruise', 'Airport Transfers']
            },
            {
                id: 2,
                name: 'Tokyo Express',
                destination: 'Tokyo, Japan',
                duration: '10 Days / 9 Nights',
                price: 1500,
                image: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?q=80&w=800&auto=format&fit=crop',
                description: 'Explore the vibrant culture of Tokyo. From ancient temples to modern skyscrapers, discover the perfect blend of tradition and innovation.',
                includes: ['Return Airfare', 'Hotel Accommodation (9 nights)', 'Daily Breakfast', 'Tokyo City Pass', 'Bullet Train Experience', 'Tea Ceremony', 'Airport Transfers']
            },
            {
                id: 3,
                name: 'New York Adventure',
                destination: 'New York, USA',
                duration: '6 Days / 5 Nights',
                price: 1000,
                image: 'https://images.unsplash.com/photo-1541336032412-2048a678540d?q=80&w=800&auto=format&fit=crop',
                description: 'The city that never sleeps. See the Statue of Liberty, Times Square, and Central Park. Experience Broadway shows and world-class dining.',
                includes: ['Return Airfare', 'Hotel Accommodation (5 nights)', 'Daily Breakfast', 'Statue of Liberty Tour', 'Broadway Show Ticket', 'NYC MetroCard', 'Airport Transfers']
            },
            {
                id: 4,
                name: 'Bali Escape',
                destination: 'Bali, Indonesia',
                duration: '8 Days / 7 Nights',
                price: 900,
                image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800&auto=format&fit=crop',
                description: 'Find paradise in Bali. Explore lush rice terraces, ancient temples, pristine beaches, and enjoy world-class spa treatments.',
                includes: ['Return Airfare', 'Villa Accommodation (7 nights)', 'Daily Breakfast & Dinner', 'Temple Tours', 'Rice Terrace Trek', 'Spa Treatment', 'Airport Transfers']
            },
            {
                id: 5,
                name: 'Dubai Luxury',
                destination: 'Dubai, UAE',
                duration: '5 Days / 4 Nights',
                price: 1800,
                image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=800&auto=format&fit=crop',
                description: 'Experience the pinnacle of luxury in Dubai. Visit the Burj Khalifa, go dune bashing, and shop in the world\'s largest mall.',
                includes: ['Return Airfare', '5-Star Hotel (4 nights)', 'Daily Breakfast', 'Burj Khalifa Visit', 'Desert Safari', 'Dhow Cruise Dinner', 'Airport Transfers']
            },
            {
                id: 6,
                name: 'Swiss Alps',
                destination: 'Switzerland',
                duration: '9 Days / 8 Nights',
                price: 2200,
                image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=800&auto=format&fit=crop',
                description: 'Breathtaking mountain scenery, pristine lakes, and charming villages. Experience the best of Switzerland from Zurich to Geneva.',
                includes: ['Return Airfare', 'Hotel Accommodation (8 nights)', 'Daily Breakfast', 'Swiss Travel Pass', 'Jungfraujoch Excursion', 'Lake Cruise', 'Airport Transfers']
            }
        ];
        localStorage.setItem('tt_packages', JSON.stringify(defaults));
        return defaults;
    },

    savePackages(packages) {
        localStorage.setItem('tt_packages', JSON.stringify(packages));
    },

    getPackageById(id) {
        return this.getPackages().find(p => p.id === parseInt(id));
    },

    getUsers() {
        return JSON.parse(localStorage.getItem('tt_users') || '[]');
    },

    saveUsers(users) {
        localStorage.setItem('tt_users', JSON.stringify(users));
    },

    getUserByEmail(email) {
        return this.getUsers().find(u => u.email === email.toLowerCase());
    },

    getBookings() {
        return JSON.parse(localStorage.getItem('tt_bookings') || '[]');
    },

    saveBookings(bookings) {
        localStorage.setItem('tt_bookings', JSON.stringify(bookings));
    },

    getBookingsByUser(email) {
        return this.getBookings().filter(b => b.userEmail === email);
    }
};

// =====================
// Auth Helpers
// =====================
// NOTE: This is a demo-only frontend authentication system using localStorage.
// Passwords are Base64-encoded (btoa) for obfuscation only — NOT cryptographic security.
// In a production app, authentication must be handled server-side with proper password hashing (e.g., bcrypt/argon2).
const Auth = {
    login(email, password) {
        const user = DB.getUserByEmail(email);
        if (!user) return { success: false, message: 'No account found with this email.' };
        if (user.password !== btoa(password)) return { success: false, message: 'Incorrect password.' };
        sessionStorage.setItem('tt_current_user', JSON.stringify(user));
        return { success: true, user };
    },

    register(name, email, password) {
        if (DB.getUserByEmail(email)) return { success: false, message: 'An account with this email already exists.' };
        const users = DB.getUsers();
        const user = { id: Date.now(), name, email: email.toLowerCase(), password: btoa(password), role: 'user', createdAt: new Date().toISOString() };
        users.push(user);
        DB.saveUsers(users);
        sessionStorage.setItem('tt_current_user', JSON.stringify(user));
        return { success: true, user };
    },

    logout() {
        sessionStorage.removeItem('tt_current_user');
        window.location.href = getRootPath() + 'index.html';
    },

    currentUser() {
        const u = sessionStorage.getItem('tt_current_user');
        return u ? JSON.parse(u) : null;
    },

    isLoggedIn() { return !!this.currentUser(); },

    isAdmin() {
        const u = this.currentUser();
        return u && u.role === 'admin';
    },

    requireLogin() {
        if (!this.isLoggedIn()) {
            window.location.href = getRootPath() + 'login.html?redirect=' + encodeURIComponent(window.location.href);
            return false;
        }
        return true;
    },

    requireAdmin() {
        if (!this.isAdmin()) {
            window.location.href = getRootPath() + 'index.html';
            return false;
        }
        return true;
    },

    ensureAdminExists() {
        const users = DB.getUsers();
        if (!users.find(u => u.role === 'admin')) {
            users.push({
                id: 1,
                name: 'Admin',
                email: 'admin@travel.com',
                password: btoa('admin123'),
                role: 'admin',
                createdAt: new Date().toISOString()
            });
            DB.saveUsers(users);
        }
    }
};

// =====================
// Utility
// =====================
function getRootPath() {
    const path = window.location.pathname;
    if (path.includes('/admin/')) return '../';
    return '';
}

function getUrlParam(name) {
    return new URLSearchParams(window.location.search).get(name);
}

function formatDate(iso) {
    if (!iso) return '';
    return new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

function formatCurrency(amount) {
    return '$' + Number(amount).toLocaleString();
}

function showAlert(container, message, type = 'danger') {
    const el = document.querySelector(container);
    if (!el) return;
    el.innerHTML = `<div class="alert alert-${type}">${message}</div>`;
    el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// =====================
// Navigation: Update links based on auth state
// =====================
function updateNav() {
    const user = Auth.currentUser();
    const navEl = document.getElementById('dynamic-nav');
    if (!navEl) return;

    const root = getRootPath();
    if (user) {
        if (user.role === 'admin') {
            navEl.innerHTML = `
                <li><a href="${root}admin/dashboard.html">Admin Dashboard</a></li>
                <li><a href="#" onclick="Auth.logout()">Logout</a></li>
            `;
        } else {
            navEl.innerHTML = `
                <li><a href="${root}user-dashboard.html">My Account</a></li>
                <li><a href="${root}booking-history.html">My Bookings</a></li>
                <li><a href="#" onclick="Auth.logout()">Logout</a></li>
            `;
        }
    } else {
        navEl.innerHTML = `<li><a href="${root}login.html" class="nav-btn">Login / Register</a></li>`;
    }
}

// =====================
// Packages: Render package cards
// =====================
function renderPackageCards(containerId, packages, limit) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const list = limit ? packages.slice(0, limit) : packages;
    const root = getRootPath();

    if (list.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="grid-column:1/-1">
                <span class="icon">📦</span>
                <h3>No packages available</h3>
                <p>Check back later for new travel packages.</p>
            </div>`;
        return;
    }

    container.innerHTML = list.map(p => `
        <div class="package-card">
            <img src="${p.image}" alt="${p.name}" loading="lazy">
            <div class="package-card-body">
                <h3>${p.name}</h3>
                <div class="package-meta">
                    <span>📍 ${p.destination}</span>
                    <span>🗓 ${p.duration}</span>
                </div>
                <p>${p.description.substring(0, 100)}...</p>
                <div class="package-price">${formatCurrency(p.price)} <small style="font-size:0.9rem;font-weight:400;color:#777">/ person</small></div>
            </div>
            <div class="package-card-footer">
                <a href="${root}package-details.html?id=${p.id}" class="btn btn-outline btn-sm">View Details</a>
                <a href="${root}booking.html?id=${p.id}" class="btn btn-primary btn-sm">Book Now</a>
            </div>
        </div>
    `).join('');
}

// =====================
// Package Details Page
// =====================
function initPackageDetailsPage() {
    const id = getUrlParam('id');
    const pkg = id ? DB.getPackageById(id) : null;
    const root = getRootPath();

    const container = document.getElementById('package-detail-container');
    if (!container) return;

    if (!pkg) {
        container.innerHTML = `
            <div class="empty-state">
                <span class="icon">❌</span>
                <h3>Package not found</h3>
                <p>The package you're looking for doesn't exist.</p>
                <a href="${root}packages.html" class="btn btn-primary" style="margin-top:15px">Browse Packages</a>
            </div>`;
        return;
    }

    document.title = pkg.name + ' - Travel & Tourism';

    const breadcrumb = document.getElementById('breadcrumb');
    if (breadcrumb) {
        breadcrumb.innerHTML = `<a href="${root}index.html">Home</a> <span>›</span> <a href="${root}packages.html">Packages</a> <span>›</span> ${pkg.name}`;
    }

    container.innerHTML = `
        <div class="package-detail">
            <img src="${pkg.image}" alt="${pkg.name}">
            <div class="package-detail-body">
                <h1>${pkg.name}</h1>
                <div class="detail-meta">
                    <div class="detail-meta-item">
                        <span class="label">📍 Destination</span>
                        <span class="value">${pkg.destination}</span>
                    </div>
                    <div class="detail-meta-item">
                        <span class="label">🗓 Duration</span>
                        <span class="value">${pkg.duration}</span>
                    </div>
                    <div class="detail-meta-item">
                        <span class="label">💰 Price</span>
                        <span class="value price">${formatCurrency(pkg.price)} <small style="font-size:0.8rem;font-weight:400;color:#777">/ person</small></span>
                    </div>
                </div>
                <p style="color:#555;line-height:1.8;margin-bottom:20px">${pkg.description}</p>
                <div class="package-includes">
                    <h3>What's Included</h3>
                    <ul>${pkg.includes.map(i => `<li>${i}</li>`).join('')}</ul>
                </div>
                <div style="margin-top:25px;display:flex;gap:12px;flex-wrap:wrap">
                    <a href="${root}booking.html?id=${pkg.id}" class="btn btn-primary">Book This Package</a>
                    <a href="${root}packages.html" class="btn btn-outline">Back to Packages</a>
                </div>
            </div>
        </div>
    `;
}

// =====================
// Booking Page
// =====================
function initBookingPage() {
    if (!Auth.requireLogin()) return;

    const id = getUrlParam('id');
    const pkg = id ? DB.getPackageById(id) : null;
    const root = getRootPath();

    const summaryEl = document.getElementById('booking-summary');
    const formEl = document.getElementById('booking-form');

    if (!pkg) {
        if (summaryEl) summaryEl.innerHTML = `<div class="alert alert-danger">Invalid package selected. <a href="${root}packages.html">Browse packages</a>.</div>`;
        return;
    }

    if (summaryEl) {
        summaryEl.innerHTML = `
            <div style="background:#fff;border-radius:8px;padding:20px;box-shadow:var(--shadow)">
                <img src="${pkg.image}" alt="${pkg.name}" style="width:100%;height:180px;object-fit:cover;border-radius:6px;margin-bottom:15px">
                <h3>${pkg.name}</h3>
                <p style="color:#666;font-size:0.9rem;margin-bottom:10px">📍 ${pkg.destination} &nbsp;|&nbsp; 🗓 ${pkg.duration}</p>
                <hr style="border:none;border-top:1px solid #eee;margin:12px 0">
                <div style="display:flex;justify-content:space-between;align-items:center">
                    <span>Price per person:</span>
                    <strong style="color:var(--primary);font-size:1.2rem">${formatCurrency(pkg.price)}</strong>
                </div>
                <div id="total-price-row" style="display:none;margin-top:8px;padding-top:8px;border-top:2px solid var(--primary);display:flex;justify-content:space-between;align-items:center">
                    <strong>Total:</strong>
                    <strong id="total-price" style="color:var(--primary);font-size:1.4rem">${formatCurrency(pkg.price)}</strong>
                </div>
            </div>
        `;
    }

    if (formEl) {
        const user = Auth.currentUser();
        const travelersInput = formEl.querySelector('#travelers');
        if (travelersInput) {
            travelersInput.addEventListener('input', function() {
                const count = parseInt(this.value) || 1;
                const totalEl = document.getElementById('total-price');
                if (totalEl) totalEl.textContent = formatCurrency(pkg.price * count);
            });
        }

        const nameInput = formEl.querySelector('#fullname');
        const emailInput = formEl.querySelector('#email');
        if (nameInput) nameInput.value = user.name;
        if (emailInput) emailInput.value = user.email;

        formEl.addEventListener('submit', function(e) {
            e.preventDefault();
            const travelDate = formEl.querySelector('#travel-date').value;
            const travelers = parseInt(formEl.querySelector('#travelers').value) || 1;
            const specialReq = formEl.querySelector('#special-requests').value;

            if (!travelDate) {
                showAlert('#booking-alert', 'Please select a travel date.');
                return;
            }

            const booking = {
                id: 'BK' + Date.now(),
                packageId: pkg.id,
                packageName: pkg.name,
                destination: pkg.destination,
                userEmail: user.email,
                userName: user.name,
                travelDate,
                travelers,
                totalPrice: pkg.price * travelers,
                specialRequests: specialReq,
                status: 'Confirmed',
                bookedAt: new Date().toISOString()
            };

            const bookings = DB.getBookings();
            bookings.push(booking);
            DB.saveBookings(bookings);

            showAlert('#booking-alert', `✅ Booking confirmed! Your booking ID is <strong>${booking.id}</strong>.`, 'success');
            formEl.reset();
            setTimeout(() => { window.location.href = root + 'booking-history.html'; }, 2500);
        });
    }
}

// =====================
// Booking History Page
// =====================
function initBookingHistoryPage() {
    if (!Auth.requireLogin()) return;

    const user = Auth.currentUser();
    const bookings = Auth.isAdmin() ? DB.getBookings() : DB.getBookingsByUser(user.email);
    const container = document.getElementById('bookings-container');
    if (!container) return;

    if (bookings.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <span class="icon">📋</span>
                <h3>No bookings yet</h3>
                <p>You haven't made any bookings.</p>
                <a href="${getRootPath()}packages.html" class="btn btn-primary" style="margin-top:15px">Browse Packages</a>
            </div>`;
        return;
    }

    const rows = bookings.map(b => `
        <tr>
            <td><strong>${b.id}</strong></td>
            <td>${b.packageName}</td>
            <td>📍 ${b.destination}</td>
            <td>${formatDate(b.travelDate)}</td>
            <td>${b.travelers}</td>
            <td><strong>${formatCurrency(b.totalPrice)}</strong></td>
            <td><span class="badge ${b.status === 'Confirmed' ? 'badge-success' : b.status === 'Cancelled' ? 'badge-danger' : 'badge-warning'}">${b.status}</span></td>
            <td>
                ${b.status !== 'Cancelled' ? `<button class="btn btn-danger btn-sm" onclick="cancelBooking('${b.id}')">Cancel</button>` : '—'}
            </td>
        </tr>
    `).join('');

    container.innerHTML = `
        <div class="booking-table-wrapper">
            <table>
                <thead>
                    <tr>
                        <th>Booking ID</th>
                        <th>Package</th>
                        <th>Destination</th>
                        <th>Travel Date</th>
                        <th>Travelers</th>
                        <th>Total</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>${rows}</tbody>
            </table>
        </div>`;
}

function cancelBooking(bookingId) {
    if (!confirm('Are you sure you want to cancel this booking?')) return;
    const bookings = DB.getBookings();
    const idx = bookings.findIndex(b => b.id === bookingId);
    if (idx !== -1) {
        bookings[idx].status = 'Cancelled';
        DB.saveBookings(bookings);
        initBookingHistoryPage();
    }
}

// =====================
// Login Page
// =====================
function initLoginPage() {
    if (Auth.isLoggedIn()) {
        window.location.href = getRootPath() + 'index.html';
        return;
    }

    const form = document.getElementById('login-form');
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = form.querySelector('#email').value.trim();
        const password = form.querySelector('#password').value;

        if (!email || !password) {
            showAlert('#login-alert', 'Please enter your email and password.');
            return;
        }

        const result = Auth.login(email, password);
        if (result.success) {
            const redirect = getUrlParam('redirect');
            window.location.href = redirect || (getRootPath() + (result.user.role === 'admin' ? 'admin/dashboard.html' : 'index.html'));
        } else {
            showAlert('#login-alert', result.message);
        }
    });
}

// =====================
// Register Page
// =====================
function initRegisterPage() {
    if (Auth.isLoggedIn()) {
        window.location.href = getRootPath() + 'index.html';
        return;
    }

    const form = document.getElementById('register-form');
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = form.querySelector('#name').value.trim();
        const email = form.querySelector('#email').value.trim();
        const password = form.querySelector('#password').value;
        const confirm = form.querySelector('#confirm-password').value;

        if (!name || !email || !password) {
            showAlert('#register-alert', 'Please fill in all required fields.');
            return;
        }
        if (password.length < 6) {
            showAlert('#register-alert', 'Password must be at least 6 characters.');
            return;
        }
        if (password !== confirm) {
            showAlert('#register-alert', 'Passwords do not match.');
            return;
        }

        const result = Auth.register(name, email, password);
        if (result.success) {
            showAlert('#register-alert', '✅ Account created! Redirecting...', 'success');
            setTimeout(() => { window.location.href = getRootPath() + 'index.html'; }, 1500);
        } else {
            showAlert('#register-alert', result.message);
        }
    });
}

// =====================
// User Dashboard
// =====================
function initUserDashboard() {
    if (!Auth.requireLogin()) return;
    const user = Auth.currentUser();
    const bookings = DB.getBookingsByUser(user.email);

    const nameEl = document.getElementById('user-name');
    const emailEl = document.getElementById('user-email');
    const avatarEl = document.getElementById('user-avatar');
    const totalBookingsEl = document.getElementById('total-bookings');
    const confirmedEl = document.getElementById('confirmed-bookings');
    const spentEl = document.getElementById('total-spent');

    if (nameEl) nameEl.textContent = user.name;
    if (emailEl) emailEl.textContent = user.email;
    if (avatarEl) avatarEl.textContent = user.name.charAt(0).toUpperCase();
    if (totalBookingsEl) totalBookingsEl.textContent = bookings.length;
    if (confirmedEl) confirmedEl.textContent = bookings.filter(b => b.status === 'Confirmed').length;
    if (spentEl) spentEl.textContent = formatCurrency(bookings.reduce((s, b) => s + (b.status !== 'Cancelled' ? b.totalPrice : 0), 0));

    const recentContainer = document.getElementById('recent-bookings');
    if (recentContainer) {
        const recent = bookings.slice(-3).reverse();
        if (recent.length === 0) {
            recentContainer.innerHTML = `<p style="color:#777;text-align:center;padding:20px">No bookings yet. <a href="packages.html">Browse packages</a>.</p>`;
        } else {
            recentContainer.innerHTML = recent.map(b => `
                <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid #eee">
                    <div>
                        <strong>${b.packageName}</strong>
                        <div style="font-size:0.85rem;color:#777">📍 ${b.destination} &nbsp;|&nbsp; 📅 ${formatDate(b.travelDate)}</div>
                    </div>
                    <div style="text-align:right">
                        <div style="font-weight:600;color:var(--primary)">${formatCurrency(b.totalPrice)}</div>
                        <span class="badge ${b.status === 'Confirmed' ? 'badge-success' : 'badge-danger'}">${b.status}</span>
                    </div>
                </div>
            `).join('');
        }
    }
}

// =====================
// Admin Dashboard
// =====================
function initAdminDashboard() {
    if (!Auth.requireAdmin()) return;

    const packages = DB.getPackages();
    const bookings = DB.getBookings();
    const users = DB.getUsers().filter(u => u.role !== 'admin');

    const totalRevenue = bookings.filter(b => b.status === 'Confirmed').reduce((s, b) => s + b.totalPrice, 0);

    const setEl = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setEl('stat-packages', packages.length);
    setEl('stat-bookings', bookings.length);
    setEl('stat-users', users.length);
    setEl('stat-revenue', formatCurrency(totalRevenue));

    const recentBookings = document.getElementById('recent-bookings-admin');
    if (recentBookings) {
        const recent = bookings.slice(-5).reverse();
        if (recent.length === 0) {
            recentBookings.innerHTML = '<tr><td colspan="5" style="text-align:center;color:#777;padding:20px">No bookings yet</td></tr>';
        } else {
            recentBookings.innerHTML = recent.map(b => `
                <tr>
                    <td>${b.id}</td>
                    <td>${b.userName}</td>
                    <td>${b.packageName}</td>
                    <td>${formatCurrency(b.totalPrice)}</td>
                    <td><span class="badge ${b.status === 'Confirmed' ? 'badge-success' : 'badge-danger'}">${b.status}</span></td>
                </tr>
            `).join('');
        }
    }
}

// =====================
// Admin Manage Packages (CRUD)
// =====================
function initManagePackages() {
    if (!Auth.requireAdmin()) return;
    renderAdminPackages();
    initPackageModal();
}

function renderAdminPackages() {
    const container = document.getElementById('packages-table-body');
    if (!container) return;
    const packages = DB.getPackages();

    if (packages.length === 0) {
        container.innerHTML = '<tr><td colspan="5" style="text-align:center;color:#777;padding:20px">No packages found</td></tr>';
        return;
    }

    container.innerHTML = packages.map(p => `
        <tr>
            <td><img src="${p.image}" alt="${p.name}" style="width:60px;height:45px;object-fit:cover;border-radius:4px"></td>
            <td><strong>${p.name}</strong><br><small style="color:#777">📍 ${p.destination}</small></td>
            <td>${p.duration}</td>
            <td><strong style="color:var(--primary)">${formatCurrency(p.price)}</strong></td>
            <td>
                <button class="btn btn-outline btn-sm" onclick="openEditPackage(${p.id})">✏️ Edit</button>
                <button class="btn btn-danger btn-sm" onclick="deletePackage(${p.id})" style="margin-left:6px">🗑 Delete</button>
            </td>
        </tr>
    `).join('');
}

function initPackageModal() {
    const modal = document.getElementById('package-modal');
    const form = document.getElementById('package-form');
    if (!modal || !form) return;

    document.getElementById('add-package-btn')?.addEventListener('click', () => {
        document.getElementById('modal-title').textContent = 'Add New Package';
        form.reset();
        document.getElementById('package-id').value = '';
        document.getElementById('includes-container').innerHTML = defaultIncludesInputs();
        modal.classList.add('active');
    });

    document.getElementById('modal-close')?.addEventListener('click', () => modal.classList.remove('active'));
    document.getElementById('modal-cancel')?.addEventListener('click', () => modal.classList.remove('active'));
    modal.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('active'); });

    document.getElementById('add-include-btn')?.addEventListener('click', () => {
        const cont = document.getElementById('includes-container');
        const inp = document.createElement('div');
        inp.className = 'include-item';
        inp.style.cssText = 'display:flex;gap:6px;margin-bottom:6px';
        inp.innerHTML = `<input type="text" class="include-input" placeholder="e.g. Airport Transfers" style="flex:1;padding:8px;border:1px solid var(--border);border-radius:4px">
            <button type="button" onclick="this.parentElement.remove()" style="background:var(--danger);color:#fff;border:none;padding:8px 12px;border-radius:4px;cursor:pointer">✕</button>`;
        cont.appendChild(inp);
    });

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const id = document.getElementById('package-id').value;
        const includes = Array.from(document.querySelectorAll('.include-input')).map(i => i.value.trim()).filter(Boolean);

        const data = {
            name: document.getElementById('pkg-name').value.trim(),
            destination: document.getElementById('pkg-destination').value.trim(),
            duration: document.getElementById('pkg-duration').value.trim(),
            price: parseFloat(document.getElementById('pkg-price').value),
            image: document.getElementById('pkg-image').value.trim(),
            description: document.getElementById('pkg-description').value.trim(),
            includes
        };

        if (!data.name || !data.destination || !data.price) {
            showAlert('#pkg-alert', 'Please fill in all required fields.');
            return;
        }

        const packages = DB.getPackages();
        if (id) {
            const idx = packages.findIndex(p => p.id === parseInt(id));
            if (idx !== -1) { packages[idx] = { ...packages[idx], ...data }; }
        } else {
            data.id = Date.now();
            packages.push(data);
        }

        DB.savePackages(packages);
        modal.classList.remove('active');
        renderAdminPackages();
        showAlert('#main-alert', id ? '✅ Package updated successfully!' : '✅ Package added successfully!', 'success');
    });
}

function defaultIncludesInputs() {
    return ['Return Airfare', 'Hotel Accommodation', 'Airport Transfers'].map(val => `
        <div class="include-item" style="display:flex;gap:6px;margin-bottom:6px">
            <input type="text" class="include-input" value="${val}" placeholder="e.g. Airport Transfers" style="flex:1;padding:8px;border:1px solid var(--border);border-radius:4px">
            <button type="button" onclick="this.parentElement.remove()" style="background:var(--danger);color:#fff;border:none;padding:8px 12px;border-radius:4px;cursor:pointer">✕</button>
        </div>`).join('');
}

function openEditPackage(id) {
    const pkg = DB.getPackageById(id);
    if (!pkg) return;

    document.getElementById('modal-title').textContent = 'Edit Package';
    document.getElementById('package-id').value = pkg.id;
    document.getElementById('pkg-name').value = pkg.name;
    document.getElementById('pkg-destination').value = pkg.destination;
    document.getElementById('pkg-duration').value = pkg.duration;
    document.getElementById('pkg-price').value = pkg.price;
    document.getElementById('pkg-image').value = pkg.image;
    document.getElementById('pkg-description').value = pkg.description;

    const cont = document.getElementById('includes-container');
    cont.innerHTML = pkg.includes.map(val => `
        <div class="include-item" style="display:flex;gap:6px;margin-bottom:6px">
            <input type="text" class="include-input" value="${val}" placeholder="e.g. Airport Transfers" style="flex:1;padding:8px;border:1px solid var(--border);border-radius:4px">
            <button type="button" onclick="this.parentElement.remove()" style="background:var(--danger);color:#fff;border:none;padding:8px 12px;border-radius:4px;cursor:pointer">✕</button>
        </div>`).join('');

    document.getElementById('package-modal').classList.add('active');
}

function deletePackage(id) {
    if (!confirm('Are you sure you want to delete this package? This cannot be undone.')) return;
    const packages = DB.getPackages().filter(p => p.id !== id);
    DB.savePackages(packages);
    renderAdminPackages();
    showAlert('#main-alert', '✅ Package deleted successfully.', 'success');
}

// =====================
// Init on Page Load
// =====================
document.addEventListener('DOMContentLoaded', function() {
    Auth.ensureAdminExists();
    updateNav();

    const page = window.location.pathname;

    if (page.includes('packages.html') && !page.includes('admin')) {
        renderPackageCards('packages-grid', DB.getPackages());
    } else if (page.includes('package-details.html')) {
        initPackageDetailsPage();
    } else if (page.includes('booking.html') && !page.includes('booking-history')) {
        initBookingPage();
    } else if (page.includes('booking-history.html')) {
        initBookingHistoryPage();
    } else if (page.includes('login.html')) {
        initLoginPage();
    } else if (page.includes('register.html')) {
        initRegisterPage();
    } else if (page.includes('user-dashboard.html')) {
        initUserDashboard();
    } else if (page.includes('admin/dashboard.html')) {
        initAdminDashboard();
    } else if (page.includes('manage-packages.html')) {
        initManagePackages();
    } else if (page === '/' || page.includes('index.html') || page.endsWith('/Tutorial-4/') || page.endsWith('/frontend/')) {
        // Home page: render featured packages
        renderPackageCards('featured-packages', DB.getPackages(), 3);
    }
});