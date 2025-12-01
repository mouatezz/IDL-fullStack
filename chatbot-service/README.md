# AI Chatbot Service

Django REST API service for text translation and summarization using Hugging Face transformers.

## Features

- **Translation**: English to French translation using Helsinki-NLP/opus-mt-en-fr
- **Summarization**: Text summarization using facebook/bart-large-cnn
- **History**: Track all translation and summarization requests

## Setup

1. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

2. **Database Setup**:
   Ensure PostgreSQL is running with:
   - Database: `myDB2`
   - User: `postgres`
   - Password: `123`
   - Host: `localhost`
   - Port: `5432`

3. **Run migrations**:
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

4. **Create superuser** (optional, for admin access):
   ```bash
   python manage.py createsuperuser
   ```

5. **Run the server on port 8001**:
   ```bash
   python manage.py runserver 8001
   ```

## API Endpoints

### Translate Text
- **URL**: `http://localhost:8001/api/chatbot/translate/`
- **Method**: POST
- **Body**:
  ```json
  {
    "text": "Hello, how are you?"
  }
  ```
- **Response**:
  ```json
  {
    "input": "Hello, how are you?",
    "translated": "Bonjour, comment allez-vous?",
    "history_id": 1
  }
  ```

### Summarize Text
- **URL**: `http://localhost:8001/api/chatbot/summarize/`
- **Method**: POST
- **Body**:
  ```json
  {
    "text": "Your long text here..."
  }
  ```
- **Response**:
  ```json
  {
    "input": "Your long text here...",
    "summary": "Summarized text...",
    "history_id": 2
  }
  ```

### Get History
- **URL**: `http://localhost:8001/api/chatbot/history/`
- **Method**: GET
- **Response**: Array of the last 10 chat history entries

## Admin Panel

Access the Django admin panel at: `http://localhost:8001/admin/`

## Notes

- Models are loaded once at startup (first import of views.py)
- First request may take longer as models download from Hugging Face
- Chat history is stored in the `ChatHistory` model in PostgreSQL






