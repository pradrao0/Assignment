 Task Management System (Django + React)

A full-stack Task Management application built using:

 Backend: Django, Django REST Framework, JWT Authentication,swagger,postman
 Frontend: React.js (Vite)
 Database: SQLite
 Authentication: SimpleJWT (Token-based auth)
 Role System: Admin & User


 Features

User Features
 Register new account
 Login with JWT authentication
 Create tasks
 View own tasks
 Update tasks
 Delete tasks

 Admin Features
 Access Django admin panel
 View all users and tasks
 Manage users and data
 Full control over database



Project Structure
backend/
  apps/
  models.py
  views.py
  serializers.py
  urls.py

project/
 settings.py
 urls.py

 db.sqlite3

frontend/
  src/
  App.jsx
  Dashboard.jsx

 package.json


---

Backend Setup (Django)

1. Install dependencies

pip install django djangorestframework djangorestframework-simplejwt django-cors-headers

Run migrations 
python manage.py make migrations
python manage.py migrate

Creat superuser for admin access
python  manage.py createsuperuser

Run server
python manage.py runserver


API Endpoints
Authentication
POST /api/register/  Register user
POST /api/token/  Login (JWT)
Tasks (Protected)
GET /api/tasks/  List tasks
POST /api/tasks/ Create task
PUT /api/tasks/<id>/ Update task
DELETE /api/tasks/<id>/ Delete task


Role-Based Access
User
Can only access their own tasks
Admin (is_staff=True)
Can view all users’ tasks
Can manage all data via Django admin panel

To make a user admin:

Go to /admin - Users - check "Staff status"

Database
SQLite is used (db.sqlite3)
Can be viewed using:
Django Admin Panel