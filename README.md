This project implements an end-to-end content automation system using Laravel, Node.js, and React.

The system:

Scrapes and stores blog articles.

Exposes CRUD APIs via Laravel.

Uses a Node.js automation pipeline to analyze Google search results, scrape reference articles, and generate updated versions.

Displays both original and updated articles in a responsive React frontend.

Note: Partial implementation is intentional and aligned with the assignment guidelines.

Tech Stack

Backend: Laravel 12, MySQL

Automation: Node.js, Axios, Cheerio, Google SERP API

Frontend: React (Vite)

Database: MySQL (Docker-based)

AI (Pluggable): Designed for LLM integration (mocked due to API constraints)

Repository Structure
backend-laravel/        → Laravel API & database
article-automation-node/ → Node.js automation script
frontend-react/         → React frontend UI

Phase-wise Implementation
Phase 1: Laravel Backend (Completed)

Scraped the 5 oldest BeyondChats blog articles

Stored articles in MySQL database

Implemented full CRUD APIs:

GET /api/articles

GET /api/articles/latest

POST /api/articles

PUT /api/articles/{id}

DELETE /api/articles/{id}

Phase 2: Node.js Automation (Partially Completed)

The Node.js automation pipeline performs:

Fetches the latest article from Laravel API

Searches the article title on Google

Filters and selects top 2 external blog/article links

Scrapes main content from those links

Rewrites the original article (mock LLM used)

Publishes the updated article back to Laravel with reference URLs

LLM Integration Note

The system is designed to integrate with an LLM (Gemini/OpenAI).
Due to API enablement and quota limitations, a mock LLM response is used to demonstrate the complete automation flow.

The pipeline structure, prompt design, and publishing logic are fully implemented and can be easily switched to a real LLM.

Phase 3: React Frontend (Completed)

Fetches articles from Laravel APIs

Displays original and updated articles

Highlights article status (Original / Updated)

Responsive, clean card-based UI

Displays reference sources when available

Architecture / Data Flow Diagram
[BeyondChats Blog]
        ↓
[Laravel Scraper Command]
        ↓
[MySQL Database]
        ↓
[Laravel REST APIs]
        ↓
[Node.js Automation]
   ├─ Google Search
   ├─ Article Scraping
   ├─ Content Rewrite (Mock LLM)
        ↓
[Laravel API - Store Updated Article]
        ↓
[React Frontend UI]

Local Setup Instructions
Prerequisites

Node.js (>=18)

PHP (>=8.2)

Composer

Docker (for MySQL)

npm

Backend (Laravel)
cd backend-laravel
cp .env.example .env
composer install
php artisan key:generate
php artisan migrate
php artisan serve


API will be available at:

http://127.0.0.1:8000

Node Automation
cd article-automation-node
cp .env.example .env
npm install
node index.js

Frontend (React)
cd frontend-react
npm install
npm run dev


Frontend will run at:

http://localhost:5173
