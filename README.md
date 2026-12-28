# QuoteBox API

## Project Overview

QuoteBox is a simple REST API built using Node.js, Express 5, and TypeScript. It allows users to create and retrieve quotes. Quote data is stored in memory, so all saved quotes are cleared when the server restarts.

## Technologies Used

- Node.js 20+
- Express 5
- TypeScript
- Bruno API Client
- dotenv environment configuration

## Project Setup

### 1. Clone the repository

```bash
git clone <your-fork-url>
cd quotebox-api-starter
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Configure environment variables

Create a `.env` file in the project root using `.env.example` as a reference.

```env
PORT=3000
```

Do not commit the `.env` file to GitHub.

### 4. Start the development server

```bash
npm run dev
```

The API runs at `http://localhost:3000`.

### 5. Type-check the project

```bash
npm run typecheck
```

## API Routes

| Method | Endpoint | Description | Expected Status |
|---|---|---|---|
| GET | `/health` | Checks server health | 200 |
| GET | `/quotes` | Retrieves all saved quotes | 200 |
| POST | `/quotes` | Creates a new quote | 201 |
| GET | `/does-not-exist` | Tests unknown route handling | 404 |

### Create a quote

**POST** `/quotes`

Request body:

```json
{
  "text": "Keep going"
}
```

A valid request returns HTTP 201 with the saved quote, including its numeric ID.

Invalid or empty quote text returns HTTP 400:

```json
{
  "error": "text must be a non-empty string"
}
```

## API Testing with Bruno

The API request collection is available in the `requests/` folder.

To test the API:

1. Open Bruno.
2. Import or open the QuoteBox API collection from the repository's `requests/` folder.
3. Set the environment variable `baseUrl` to `http://localhost:3000`.
4. Start the QuoteBox server.
5. Run the saved requests to verify successful and unsuccessful scenarios.

## Testing Results

The following scenarios were tested:

- Health check returned HTTP 200.
- Retrieving quotes returned HTTP 200.
- Creating a valid quote returned HTTP 201.
- Submitting blank text returned HTTP 400.
- Submitting a numeric text value returned HTTP 400.
- Retrieving quotes after rejected requests confirmed that invalid quotes were not saved.
- An unknown route returned HTTP 404.

## AI Usage and Review

AI was used to help draft the initial implementation and explain the API structure. The configuration, route handlers, validation logic, and server startup were reviewed and tested locally. The implementation was retained and adjusted to satisfy the required API contract. Bruno was used to verify successful requests, invalid requests, response status codes, and that rejected requests did not modify the saved quote list.