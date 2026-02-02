How to Run the Project on Your System

This document explains step-by-step how to run the Blog Management System on any local machine.

1️Prerequisites

Make sure the following software is installed on your system:

Node.js (version 18 or above)

MongoDB

Postman or Thunder Client (for testing APIs)

To check Node.js:

node -v

 Extract the Project

Download the ZIP file

Extract it to any folder

Open the extracted folder in VS Code / Terminal

 Install Dependencies

Open terminal inside the project folder and run:

npm install


This will install all required packages.

 Create Environment File

In the root folder, create a file named .env and add the following:

PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/blog_app
JWT_SECRET=your_secret_key

 Start MongoDB Server

Open a new terminal and run:

mongod


 MongoDB must be running before starting the backend server.

 Run the Backend Server

Open another terminal in the project folder and run:

node server.js


If everything is correct, you will see:

MongoDB Connected
Server running on port 5000

 Test APIs Using Postman / Thunder Client
 User Signup

POST

http://localhost:5000/api/auth/signup


Body (JSON):

{
  "name": "Test User",
  "email": "test@gmail.com",
  "password": "123456"
}

 User Login

POST

http://localhost:5000/api/auth/login


Copy the JWT token from the response.

 Create Blog Post (Protected)

POST

http://localhost:5000/api/posts


Header:

Authorization: JWT_TOKEN


Body:

{
  "title": "Sample Blog",
  "content": "This is a sample blog post"
}

View All Blogs
http://localhost:5000/api/posts
GET

http://localhost:5000/api/posts
