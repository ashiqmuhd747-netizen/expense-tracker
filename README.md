# Expense Tracker

A simple, elegant, and full-stack Expense Tracker application built with **Spring Boot** and **Vanilla JavaScript**.

## Features
- **Zero-Setup Frontend**: No Node.js or `npm install` required.
- **Glassmorphism UI**: Beautiful, modern, and clean design.
- **File-Based Database**: Uses H2 file storage (`./data/expensedb`) so your data persists without installing MySQL/Postgres.
- **Full Stack**: Java Spring Boot Backend + Pure JS Frontend.

## Tech Stack
- **Backend**: Java 17+, Spring Boot 3.2, Spring Data JPA, H2 Database.
- **Frontend**: HTML5, CSS3 (Glassmorphism), JavaScript (ES6+ Modules).

## How it works
The frontend is a Single Page Application (SPA) served directly by the Spring Boot static resource handler. It communicates with the backend via REST APIs (`/api/expenses`).
