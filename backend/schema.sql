-- Smart Library Book Recommender — PostgreSQL Schema
-- Run this AFTER Django migrations if you need the raw schema reference.

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ── Users (managed by Django auth — reference only) ────────────────────────
CREATE TABLE IF NOT EXISTS auth_user (
    id          SERIAL PRIMARY KEY,
    username    VARCHAR(150) NOT NULL UNIQUE,
    email       VARCHAR(254) NOT NULL,
    password    VARCHAR(128) NOT NULL,
    is_staff    BOOLEAN NOT NULL DEFAULT FALSE,
    is_active   BOOLEAN NOT NULL DEFAULT TRUE,
    date_joined TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── Books ───────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS books_book (
    id               UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title            VARCHAR(255) NOT NULL,
    author           VARCHAR(255) NOT NULL,
    genre            VARCHAR(20)  NOT NULL DEFAULT 'Other',
    isbn             VARCHAR(13)  NOT NULL UNIQUE,
    description      TEXT         NOT NULL DEFAULT '',
    available_copies INTEGER      NOT NULL DEFAULT 1 CHECK (available_copies >= 0),
    created_at       TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at       TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_books_genre  ON books_book (genre);
CREATE INDEX IF NOT EXISTS idx_books_author ON books_book (author);

-- ── Borrow Records ──────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS borrowing_borrowrecord (
    id          SERIAL PRIMARY KEY,
    user_id     INTEGER     NOT NULL REFERENCES auth_user(id) ON DELETE CASCADE,
    book_id     UUID        NOT NULL REFERENCES books_book(id) ON DELETE CASCADE,
    borrowed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    returned_at TIMESTAMPTZ,
    is_returned BOOLEAN     NOT NULL DEFAULT FALSE
);

CREATE INDEX IF NOT EXISTS idx_borrow_user    ON borrowing_borrowrecord (user_id);
CREATE INDEX IF NOT EXISTS idx_borrow_book    ON borrowing_borrowrecord (book_id);
CREATE INDEX IF NOT EXISTS idx_borrow_status  ON borrowing_borrowrecord (is_returned);

-- ── Sample seed data ────────────────────────────────────────────────────────
INSERT INTO books_book (title, author, genre, isbn, description, available_copies) VALUES
  ('Clean Code',               'Robert C. Martin', 'Technology', '9780132350884', 'A handbook of agile software craftsmanship.',       3),
  ('The Great Gatsby',         'F. Scott Fitzgerald', 'Fiction',  '9780743273565', 'A story of decadence in the Jazz Age.',             2),
  ('Sapiens',                  'Yuval Noah Harari',  'History',   '9780062316097', 'A brief history of humankind.',                     4),
  ('A Brief History of Time',  'Stephen Hawking',    'Science',   '9780553380163', 'From the Big Bang to black holes.',                 2),
  ('Atomic Habits',            'James Clear',        'Non-Fiction','9780735211292', 'Build good habits, break bad ones.',                5),
  ('Design Patterns',          'Gang of Four',       'Technology', '9780201633610', 'Elements of reusable object-oriented software.',   1),
  ('1984',                     'George Orwell',      'Fiction',    '9780451524935', 'A dystopian social science fiction novel.',         3),
  ('The Innovators',           'Walter Isaacson',    'History',    '9781476708706', 'How a group of hackers created the digital revolution.',2)
ON CONFLICT (isbn) DO NOTHING;
