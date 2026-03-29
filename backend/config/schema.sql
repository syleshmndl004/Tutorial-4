-- Travel & Tourism Database Schema
-- Run this file to initialize the database

CREATE DATABASE IF NOT EXISTS travel_tourism
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE travel_tourism;

-- ── Users ─────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
    id         INT          NOT NULL AUTO_INCREMENT PRIMARY KEY,
    name       VARCHAR(100) NOT NULL,
    email      VARCHAR(150) NOT NULL UNIQUE,
    password   VARCHAR(255) NOT NULL,
    created_at DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ── Packages ──────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS packages (
    id          INT           NOT NULL AUTO_INCREMENT PRIMARY KEY,
    name        VARCHAR(150)  NOT NULL,
    destination VARCHAR(150)  NOT NULL,
    category    VARCHAR(50)   NOT NULL,
    price       DECIMAL(10,2) NOT NULL,
    duration    VARCHAR(50)   NOT NULL,
    description TEXT,
    image_url   VARCHAR(500),
    rating      DECIMAL(3,1)  DEFAULT 4.5,
    created_at  DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ── Bookings ──────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS bookings (
    id               INT           NOT NULL AUTO_INCREMENT PRIMARY KEY,
    user_id          INT,
    package_id       INT           NOT NULL,
    travel_date      DATE          NOT NULL,
    num_travellers   INT           NOT NULL DEFAULT 1,
    total_price      DECIMAL(10,2) NOT NULL,
    special_requests TEXT,
    status           ENUM('Confirmed','Pending','Cancelled') NOT NULL DEFAULT 'Confirmed',
    created_at       DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id)    REFERENCES users(id)    ON DELETE SET NULL,
    FOREIGN KEY (package_id) REFERENCES packages(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ── Sample package data ────────────────────────────────────────────────────────
INSERT INTO packages (name, destination, category, price, duration, description, image_url, rating) VALUES
('Parisian Dreams',    'Paris, France',       'Europe',   1200.00, '7 Days',  'Experience the romance of Paris. Visit the Eiffel Tower, Louvre Museum, and enjoy a cruise on the Seine.',   'https://images.unsplash.com/photo-1527631746610-bca00a040d60?q=80&w=1974', 4.8),
('Tokyo Express',      'Tokyo, Japan',        'Asia',     1500.00, '10 Days', 'Explore the vibrant culture of Tokyo. From ancient temples to modern skyscrapers, Tokyo has it all.',          'https://images.unsplash.com/photo-1542051841857-5f90071e7989?q=80&w=2070', 4.9),
('New York Adventure', 'New York, USA',       'Americas', 1000.00, '5 Days',  'The city that never sleeps. See the Statue of Liberty, Times Square, and Central Park.',                       'https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?q=80&w=1974', 4.7),
('Safari Expedition',  'Nairobi, Kenya',      'Africa',   2500.00, '8 Days',  'Witness the Great Migration and explore the iconic Masai Mara. An unforgettable African adventure.',           'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=2068', 5.0),
('Bali Retreat',       'Bali, Indonesia',     'Asia',      900.00, '6 Days',  'Unwind in the island of gods. Stunning temples, lush rice terraces, and pristine beaches await.',              'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1938', 4.6),
('Rome & Amalfi Coast','Italy',               'Europe',   1800.00, '9 Days',  'Explore ancient Rome and the breathtaking Amalfi Coast. History, culture, and stunning coastlines.',           'https://images.unsplash.com/photo-1555992336-03a23c7b20ee?q=80&w=1964', 4.8);
