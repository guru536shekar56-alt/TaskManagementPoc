# Full-Stack Task Management System

A full-stack web application built with *Java, Spring Boot, Spring Data JPA, MySQL, and a responsive **HTML/CSS/JavaScript* frontend to manage daily tasks with real-time search and filtering.

## Features
* *Full CRUD Operations:* Create, view, update, and delete tasks with automatic ID generation.
* *Real-Time Search & Filtering:* Search instantly by task title, assignee, or category, and filter dynamically by Priority (HIGH, MEDIUM, LOW) and Status (PENDING, IN_PROGRESS, COMPLETED).
* *Single-Form Create & Update:* Seamless switching between adding new tasks and editing existing records.
* *RESTful API Architecture:* Clean layered architecture (Controller, Service, Repository, Entity).

## Tech Stack
* *Backend:* Java, Spring Boot, Spring Web, Spring Data JPA
* *Database:* MySQL
* *Frontend:* HTML5, CSS3, Vanilla JavaScript (ES6 Fetch API)

## API Endpoints
* POST /tasks — Create a new task
* GET /tasks/all — Retrieve all tasks
* GET /tasks/{id} — Retrieve a specific task by ID
* PUT /tasks/{id} — Update an existing task
* DELETE /tasks/{id} — Delete a task

## How to Run Locally
1. Clone the repository: git clone https://github.com
2. Create a MySQL database and update spring.datasource.username and spring.datasource.password in src/main/resources/application.properties.
3. Run TaskManagementPocApplication.java as a Spring Boot App and open http://localhost:1020 in your browser
