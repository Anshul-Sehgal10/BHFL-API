# BFHL API

A REST API that provides mathematical utilities and AI-powered responses using Google's Gemini API.

## Features

- **Fibonacci Sequence**: Generate Fibonacci numbers
- **Prime Filtering**: Filter prime numbers from an array
- **LCM Calculation**: Calculate Least Common Multiple
- **HCF/GCD Calculation**: Calculate Highest Common Factor
- **AI Integration**: Get single-word AI responses powered by Gemini

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Google Gemini API key

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd bfhl-api
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```env
PORT=3000
OFFICIAL_EMAIL=your-email@example.com
GEMINI_API_KEY=your-gemini-api-key
```

4. Start the server:
```bash
nodemon src/index.js
```

## API Endpoints

### GET `/health`
Health check endpoint.

**Response:**
```json
{
  "is_success": true,
  "official_email": "your-email@example.com"
}
```

### POST `/bfhl`
Main endpoint that accepts exactly one key-value pair.

**Supported Keys:**

#### `fibonacci`
Generate Fibonacci sequence.

**Request:**
```json
{
  "fibonacci": 10
}
```

**Response:**
```json
{
  "is_success": true,
  "official_email": "your-email@example.com",
  "data": [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
}
```

#### `prime`
Filter prime numbers from an array.

**Request:**
```json
{
  "prime": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
}
```

**Response:**
```json
{
  "is_success": true,
  "official_email": "your-email@example.com",
  "data": [2, 3, 5, 7]
}
```

#### `lcm`
Calculate Least Common Multiple of an array.

**Request:**
```json
{
  "lcm": [4, 6, 8]
}
```

**Response:**
```json
{
  "is_success": true,
  "official_email": "your-email@example.com",
  "data": 24
}
```

#### `hcf`
Calculate Highest Common Factor of an array.

**Request:**
```json
{
  "hcf": [12, 18, 24]
}
```

**Response:**
```json
{
  "is_success": true,
  "official_email": "your-email@example.com",
  "data": 6
}
```

#### `AI`
Get AI-powered single-word responses.

**Request:**
```json
{
  "AI": "What is the capital of France?"
}
```

**Response:**
```json
{
  "is_success": true,
  "official_email": "your-email@example.com",
  "data": "Paris"
}
```

## Error Handling

All endpoints return consistent error responses:

```json
{
  "is_success": false,
  "official_email": "your-email@example.com",
  "error": "Error description"
}
```

## Dependencies

- `express` - Web framework
- `cors` - Cross-origin resource sharing
- `dotenv` - Environment variable management
- `@google/genai` - Google Gemini AI SDK

## Development

For development with auto-reload:
```bash
nodemon src/index.js
```
