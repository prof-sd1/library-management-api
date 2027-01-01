# Library Management System API

A simple backend project for managing books and library members. It uses Node.js, Express, MongoDB and Mongoose.

## How to run

Make sure Node.js 20 or newer and MongoDB are installed and MongoDB is running.

```bash
git clone https://github.com/prof-sd1/library-management-api.git
cd library-management-api
npm install
```

Create a `.env` file in the project folder:

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/library_management
```

Start the server:

```bash
npm start
```

The API runs at http://localhost:3000.

## API endpoints

| Method | Books | Members |
| --- | --- | --- |
| POST | /api/books | /api/members |
| GET | /api/books | /api/members |
| GET | /api/books/:id | /api/members/:id |
| PUT / PATCH | /api/books/:id | /api/members/:id |
| DELETE | /api/books/:id | /api/members/:id |

Use the MongoDB ID of the record when viewing, updating or deleting it.

## Sample data

Book:

```json
{
  "title": "Introduction to Databases",
  "author": "Alex Morgan",
  "isbn": "9780131103627",
  "publishedYear": 2020,
  "availability": true
}
```

Member:

```json
{
  "name": "Alex Morgan",
  "email": "alex@example.com",
  "phone": "+251911234567"
}
```

The API validates input and does not allow duplicate ISBNs or emails. Invalid input returns 400 and missing records return 404.

## Testing

Import the [Postman collection](postman/Library_API.postman_collection.json) into Postman and run the requests in order.

You can also run the automated tests with:

```bash
npm test
```

Test result: 47 requests and 94 assertions passed using Newman.

This project is for local use and does not include authentication.
