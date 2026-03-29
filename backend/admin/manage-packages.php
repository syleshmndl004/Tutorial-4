<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Manage Packages – Admin</title>
    <link rel="stylesheet" href="../../frontend/css/style.css">
</head>
<body>
    <div class="admin-layout">
        <aside class="admin-sidebar">
            <div class="brand">✈ Admin Panel</div>
            <nav class="admin-nav">
                <a href="dashboard.php">🏠 Dashboard</a>
                <a href="manage-packages.php" class="active">📦 Packages</a>
                <a href="../api/bookings.php">📋 Bookings</a>
                <a href="../api/users.php">👤 Users</a>
                <a href="../../frontend/index.html">🌐 View Site</a>
            </nav>
        </aside>
        <main class="admin-content">
            <h1>Manage Packages</h1>

            <!-- Add Package Form -->
            <div class="admin-table-card" style="margin-bottom:30px;">
                <div class="admin-table-header">
                    <h2>Add New Package</h2>
                </div>
                <form id="add-form" style="padding:20px 25px;display:grid;grid-template-columns:1fr 1fr;gap:15px;">
                    <div class="form-group">
                        <label>Package Name</label>
                        <input type="text" id="add-name" placeholder="e.g. Bali Bliss" required>
                    </div>
                    <div class="form-group">
                        <label>Destination</label>
                        <input type="text" id="add-dest" placeholder="e.g. Bali, Indonesia" required>
                    </div>
                    <div class="form-group">
                        <label>Category</label>
                        <select id="add-cat">
                            <option value="Europe">Europe</option>
                            <option value="Asia">Asia</option>
                            <option value="Americas">Americas</option>
                            <option value="Africa">Africa</option>
                            <option value="Oceania">Oceania</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Price (USD)</label>
                        <input type="number" id="add-price" placeholder="1200" min="0" required>
                    </div>
                    <div class="form-group">
                        <label>Duration</label>
                        <input type="text" id="add-dur" placeholder="e.g. 7 Days" required>
                    </div>
                    <div class="form-group">
                        <label>Image URL</label>
                        <input type="url" id="add-image" placeholder="https://…">
                    </div>
                    <div class="form-group" style="grid-column:1/-1;">
                        <label>Description</label>
                        <textarea id="add-desc" rows="3" placeholder="Brief description of the package…" required></textarea>
                    </div>
                    <div style="grid-column:1/-1;">
                        <button type="submit" class="btn btn-primary">Add Package</button>
                    </div>
                </form>
            </div>

            <!-- Packages Table -->
            <div class="admin-table-card">
                <div class="admin-table-header">
                    <h2>All Packages</h2>
                </div>
                <div style="overflow-x:auto;">
                    <table class="admin-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Destination</th>
                                <th>Category</th>
                                <th>Price</th>
                                <th>Duration</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody id="packages-tbody">
                            <tr><td colspan="7" style="text-align:center;padding:30px;color:var(--gray);">Loading packages…</td></tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </main>
    </div>

    <!-- Edit Modal -->
    <div class="modal-overlay" id="edit-modal">
        <div class="modal">
            <button class="modal-close" onclick="closeEditModal()">&times;</button>
            <h2>Edit Package</h2>
            <form id="edit-form">
                <input type="hidden" id="edit-id">
                <div class="form-row">
                    <div class="form-group">
                        <label>Package Name</label>
                        <input type="text" id="edit-name" required>
                    </div>
                    <div class="form-group">
                        <label>Destination</label>
                        <input type="text" id="edit-dest" required>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>Category</label>
                        <select id="edit-cat">
                            <option value="Europe">Europe</option>
                            <option value="Asia">Asia</option>
                            <option value="Americas">Americas</option>
                            <option value="Africa">Africa</option>
                            <option value="Oceania">Oceania</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Price (USD)</label>
                        <input type="number" id="edit-price" min="0" required>
                    </div>
                </div>
                <div class="form-group">
                    <label>Duration</label>
                    <input type="text" id="edit-dur" required>
                </div>
                <div class="form-group">
                    <label>Description</label>
                    <textarea id="edit-desc" rows="3"></textarea>
                </div>
                <button type="submit" class="btn btn-primary">Save Changes</button>
            </form>
        </div>
    </div>

    <script src="../../frontend/js/script.js"></script>
</body>
</html>