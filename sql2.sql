CREATE DATABASE IF NOT EXISTS assignment3_app3;
USE assignment3_app3;

CREATE TABLE IF NOT EXISTS events (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  poster VARCHAR(255) NOT NULL,
  release_date DATE NOT NULL
);

INSERT INTO events (title, poster, release_date) VALUES
('Midnight Chase', 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=900&q=80', '2026-05-10'),
('Summer Music Fest', 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=900&q=80', '2026-06-18'),
('The Last Voyage', 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=900&q=80', '2026-04-22');
