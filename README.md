# Library Management System API

A backend-only REST API for a small library. Librarians can create, view, update and delete books and members. Built with Node.js, Express, MongoDB and Mongoose.

## Features

- Full CRUD operations for books and members
- Mongoose schemas and strict input validation
- Database-level unique ISBN and email indexes
- Case-insensitive email uniqueness and normalized ISBNs
- JSON error responses for invalid requests and missing records
- Importable Postman collection with automated tests

## Project structure

```text
library-management-api/
├── src/
│   ├── config/database.js
│   ├── controllers/crudController.js
│   ├── middleware/
│   │   ├── errorHandler.js
│   │   └── validate.js
│   ├── models/
│   │   ├── Book.js
│   │   └── Member.js
│   ├── routes/
│   │   ├── books.js
│   │   └── members.js
│   ├── app.js
│   └── server.js
├── postman/Library_API.postman_collection.json
├── scripts/test-postman.js
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Getting started

Requirements: Node.js 20+, npm, and MongoDB (local installation, container, or Atlas).

```bash
git clone https://github.com/prof-sd1/library-management-api.git
cd library-management-api
npm ci
cp .env.example .env
```

On Windows PowerShell, use `Copy-Item .env.example .env` instead of `cp`.

Make sure MongoDB is running. If you have Docker but no local MongoDB installation, start a development database:

```bash
docker run -d --name library-mongo -p 127.0.0.1:27017:27017 -v library-mongo-data:/data/db mongo:7
```

On Fedora with Podman, use:

```bash
podman run -d --name library-mongo -p 127.0.0.1:27017:27017 -v library-mongo-data:/data/db docker.io/library/mongo:7
```

The container commands are alternatives. If using MongoDB Atlas, set your own connection URI in `.env`. Never commit a real `.env` or database credentials.

```dotenv
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/library_management
```

Start the API:

```bash
npm start
```

For automatic restarts during development, use `npm run dev`. Confirm that GET `http://localhost:3000/` returns the welcome message.

## API endpoints

Base URL: `http://localhost:3000`

| Method | Endpoint | Operation | Success |
| --- | --- | --- | --- |
| POST | /api/books | Add book | 201 |
| GET | /api/books | View all books | 200 |
| GET | /api/books/:id | View one book | 200 |
| PUT | /api/books/:id | Update book | 200 |
| PATCH | /api/books/:id | Partially update book | 200 |
| DELETE | /api/books/:id | Delete book | 200 |
| POST | /api/members | Add member | 201 |
| GET | /api/members | View all members | 200 |
| GET | /api/members/:id | View one member | 200 |
| PUT | /api/members/:id | Update member | 200 |
| PATCH | /api/members/:id | Partially update member | 200 |
| DELETE | /api/members/:id | Delete member | 200 |

Both PUT and PATCH support partial updates in this assignment API. Replace `:id` with the MongoDB `_id` returned when a record is created.

### Example: add a book

POST `/api/books` with header `Content-Type: application/json`.

```json
{
  "title": "Introduction to Databases",
  "author": "Alex Morgan",
  "isbn": "9780131103627",
  "publishedYear": 2020,
  "availability": true
}
```

To mark a book unavailable, PATCH `/api/books/:id`:

```json
{
  "availability": false
}
```

### Example: add a member

POST `/api/members` with header `Content-Type: application/json`.

```json
{
  "name": "Alex Morgan",
  "email": "alex@example.com",
  "phone": "+251911234567"
}
```

To update contact details, PUT or PATCH `/api/members/:id`:

```json
{
  "phone": "+251922334455"
}
```

## Validation and error handling

- Book title, author, ISBN and published year are required; availability defaults to true and must be a boolean.
- ISBN accepts ISBN-10 or ISBN-13 format, removing spaces and hyphens before storing. It validates format, not the checksum or whether the ISBN was officially assigned.
- Published year must be an integer between 1 and the current year.
- Member name, email and phone are required. Emails are normalized to lowercase. Phone numbers must contain 7–15 digits (with optional formatting).
- Unknown fields, wrong types, invalid JSON and malformed IDs are rejected.

| Status | Meaning |
| --- | --- |
| 201 | Record created |
| 200 | Successful read, update or delete |
| 400 | Invalid body, invalid ID, validation failure or duplicate ISBN/email |
| 404 | Valid ID but no record, or unknown route |
| 413 | Request body too large |
| 500 | Unexpected server error |

Example:

```json
{
  "error": "isbn already exists"
}
```

## Testing with Postman

1. Start MongoDB and run `npm start`.
2. Open Postman and choose **Import**.
3. Select [postman/Library_API.postman_collection.json](postman/Library_API.postman_collection.json).
4. Open the collection variables and set `baseUrl` to `http://localhost:3000` (the default).
5. Choose **Run collection** and execute the requests in their original order.

The collection generates test ISBN/email values, saves IDs from creation responses, exercises all CRUD endpoints and error cases, and deletes the records it creates. You can also send each request individually in sequence and view its JSON response and test results.

### Automated testing (Newman)

```bash
npm test
```

This runs the same Postman collection using Newman, against a real temporary MongoDB instance and an automatically started API server. The first run may download a MongoDB binary. Alternatively, supply `TEST_MONGODB_URI` with a dedicated test database URI if a MongoDB server is already available. Do not point this at a production database.

This is an educational API intended for local development. Authentication and authorization are outside the assignment scope; do not expose it directly to the public internet.

## Verified test result

The automated Postman collection was run via Newman against MongoDB 7.0.24: **47 requests, 94 assertions, 0 failures**.
