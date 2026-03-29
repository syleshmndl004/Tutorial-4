<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Dashboard – Travel &amp; Tourism</title>
    <link rel="stylesheet" href="../../frontend/css/style.css">
</head>
<body>
    <div class="admin-layout">
        <aside class="admin-sidebar">
            <div class="brand">✈ Admin Panel</div>
            <nav class="admin-nav">
                <a href="dashboard.php" class="active">🏠 Dashboard</a>
                <a href="manage-packages.php">📦 Packages</a>
                <a href="../api/bookings.php">📋 Bookings</a>
                <a href="../api/users.php">👤 Users</a>
                <a href="../../frontend/index.html">🌐 View Site</a>
            </nav>
        </aside>
        <main class="admin-content">
            <h1>Dashboard</h1>
            <div class="admin-stats">
                <div class="stat-card">
                    <div class="number">6</div>
                    <div class="label">Total Packages</div>
                </div>
                <div class="stat-card">
                    <div class="number">—</div>
                    <div class="label">Total Bookings</div>
                </div>
                <div class="stat-card">
                    <div class="number">—</div>
                    <div class="label">Registered Users</div>
                </div>
                <div class="stat-card">
                    <div class="number">—</div>
                    <div class="label">Revenue</div>
                </div>
            </div>
            <div class="admin-table-card">
                <div class="admin-table-header">
                    <h2>Quick Links</h2>
                </div>
                <ul style="padding:20px 25px;line-height:2.2;">
                    <li><a href="manage-packages.php" style="color:var(--primary);">📦 Manage Travel Packages</a></li>
                    <li><a href="../api/bookings.php" style="color:var(--primary);">📋 View All Bookings (API)</a></li>
                    <li><a href="../api/users.php" style="color:var(--primary);">👤 Manage Users (API)</a></li>
                    <li><a href="../../frontend/index.html" style="color:var(--primary);">🌐 Go to Frontend Site</a></li>
                </ul>
            </div>
        </main>
    </div>
</body>
</html>