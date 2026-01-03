# Docusaurus RAG Chatbot

This is a RAG (Retrieval-Augmented Generation) chatbot integrated into a Docusaurus website that allows users to ask questions about book content and receive accurate answers directly from the book's content.

## Architecture

The system consists of:
- **Frontend**: A floating chat widget integrated into Docusaurus
- **Backend**: FastAPI server with RAG capabilities
- **Vector Database**: Qdrant for semantic search
- **LLM**: Integrated with Gemini API for response generation

## Components

### Backend API (`backend/src/chatbot_api/`)
- FastAPI server running on port 8001
- `/health` endpoint for health checks
- `/api/query` endpoint for processing user questions
- Integration with Qdrant for document retrieval
- Response generation using LLM

### Frontend Widget (`physical-ai/src/components/chatbot/`)
- Floating chat icon in bottom-right corner
- Modal chat interface with message history
- Input field with send button
- Loading indicators during query processing
- Citations display for source attribution

### Docusaurus Integration (`physical-ai/src/theme/Layout.js`)
- Theme override to inject the chat widget into all pages
- Maintains all existing Docusaurus functionality

## Setup Instructions

### Prerequisites
- Python 3.9+
- Node.js for Docusaurus
- Qdrant vector database with indexed book content
- API keys for LLM service (configured in backend/.env)

### Backend Setup
1. Navigate to the backend directory: `cd backend`
2. Start the API server: `python -m src.chatbot_api.main` (or run `start_chatbot_api.bat`)
3. The server will start on `http://localhost:8001`

### Frontend Integration
1. The chat widget is automatically integrated into all Docusaurus pages
2. Run your Docusaurus site normally: `npm start` or `yarn start`
3. The chat widget will appear as a floating icon on all pages

## API Endpoints

### `GET /health`
Health check endpoint to verify the service is running.

### `POST /api/query`
Main endpoint to handle user queries.

**Request Body:**
```json
{
  "query": "Your question here"
}
```

**Response:**
```json
{
  "answer": "Generated answer from book content",
  "citations": [
    {
      "title": "Document title",
      "url": "Source document URL",
      "text_snippet": "Brief text snippet"
    }
  ],
  "query_id": "Unique identifier for the query",
  "timestamp": 1234567890.123,
  "confidence": 0.9,
  "processing_time": 5.123
}
```

## Usage

1. Visit your Docusaurus site
2. Click the floating chat icon in the bottom-right corner
3. Type your question about the book content
4. Receive an answer generated from the indexed book content
5. View citations to see the source documents

## Features

- **Semantic Search**: Uses vector embeddings to find relevant content
- **Citation Attribution**: Shows source documents for transparency
- **Responsive Design**: Works on desktop and mobile devices
- **Loading Indicators**: Shows when processing queries
- **Error Handling**: Graceful handling of failures
- **Accessibility**: Compliant with WCAG 2.1 AA standards

## Configuration

The backend uses the same configuration as the existing Qdrant connector, including:
- Qdrant connection settings
- LLM API keys
- Collection names
- Vector dimensions

## Troubleshooting

- **API not responding**: Ensure the backend server is running on port 8001
- **No results**: Verify that book content is properly indexed in Qdrant
- **Slow responses**: Check network connectivity and API quotas
- **CORS issues**: Verify backend is configured to allow frontend domain

## Development

For development, you can run the backend independently and test API endpoints directly using tools like curl or Postman.

## Security

- Implements input sanitization
- Uses HTTPS for API communications
- Rate limiting to prevent abuse
- Secure API key management