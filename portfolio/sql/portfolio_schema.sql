CREATE DATABASE IF NOT EXISTS portfolio_db;
USE portfolio_db;

CREATE TABLE IF NOT EXISTS projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    image_url VARCHAR(255),
    link VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS skills (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    level INT -- e.g., 1-100 for progress bars
);

CREATE TABLE IF NOT EXISTS messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert dummy data for initialization
INSERT INTO skills (name, level) VALUES 
('HTML', 90),
('CSS/Tailwind', 85),
('JavaScript', 80),
('PHP', 75),
('MySQL', 70);

INSERT INTO projects (title, description, image_url, link) VALUES 
('Portfolio Website', 'My personal portfolio built with PHP and Tailwind.', 'assets/img/portfolio_thumb.jpg', '#'),
('E-commerce Store', 'A full-featured online store.', 'assets/img/ecommerce_thumb.jpg', '#');
