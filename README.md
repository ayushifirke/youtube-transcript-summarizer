# YouTube Transcript Summarizer

A Flask-based web application developed as an academic mini project. The application fetches YouTube video transcripts and generates summarized versions using NLP models. 
⚠️ Note: Some transcripts may not be available due to video restrictions.

## Project Overview
This project was created to understand API integration, text processing, frontend-backend interaction, and summarization workflows using NLP. It focuses on learning the basics rather than building a production-ready app.

## Features
- Fetch transcript of YouTube videos (if available)
- Generate concise summary using Hugging Face transformers
- Simple and clean user interface
- Demonstrates basic API handling and Python web app workflow

## Technologies Used
- Python
- Flask
- HTML
- CSS
- JavaScript
- Hugging Face Transformers
- YouTube Transcript API

## File Description
- `app.py` – Core Flask app handling requests and summarization
- `templates/index.html` – Main web interface
- `templates/help.html` – Help page for users
- `static/style.css` – Styling for the web pages
- `static/script.js` – Handles user input and frontend interaction
- `requirements.txt` – List of Python dependencies
- `README.md` – Project documentation

## How to Run the Project
1. Install dependencies using:
`pip install -r requirements.txt`

2. Run app.py using Python in the terminal:
`python app.py`

3. Open a web browser and go to `http://127.0.0.1:5000/`

## Use Case

This project is useful for beginners to understand:
- Basic web app development using Flask
- Interaction between frontend and backend
- Handling APIs and processing text data
- Using NLP models for text summarization

## Future Enhancements
- Handle more types of videos (auto-detect language, captions)
- Improve frontend design and usability
- Allow batch summarization of multiple videos
- Integrate with YouTube Data API for live search

## Author
Ayushi Firke
Engineering Student