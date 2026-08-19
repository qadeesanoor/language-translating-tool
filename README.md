# Language Translating Tool

A simple and user-friendly **web-based language translation application** built with **Python Flask**, **HTML**, **CSS**, and **JavaScript**. The application uses the **MyMemory Translation API** to translate text between different languages through a clean and responsive interface.

## Features

* Translate text between multiple languages
* Simple and intuitive user interface
* Flask backend for handling translation requests
* Integration with the MyMemory Translation API
* Source and target language selection
* Input validation and error handling
* 500-character input limit
* Responsive frontend design
* Fast API communication with request timeout handling
* JSON-based communication between frontend and backend

## Technology Stack

| Technology   | Purpose                        |
| ------------ | ------------------------------ |
| Python       | Backend development            |
| Flask        | Web framework and API handling |
| HTML5        | Application structure          |
| CSS3         | Styling and responsive design  |
| JavaScript   | Frontend interaction           |
| Requests     | API communication              |
| MyMemory API | Translation service            |

## Project Structure

```text
language-translating-tool/
│
├── app.py
│
├── templates/
│   └── index.html
│
├── static/
│   ├── script.js
│   └── style.css
│
└── README.md
```

## How It Works

The application follows a simple request-response workflow:

```text
User Input
    │
    ▼
Select Source Language
    │
    ▼
Select Target Language
    │
    ▼
Flask Backend
    │
    ▼
MyMemory Translation API
    │
    ▼
Translated Text
    │
    ▼
Displayed in Web Interface
```

The Flask backend receives the user's text and selected language pair, sends the request to the MyMemory Translation API, processes the response, and returns the translated text to the frontend.

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/qadeesanoor/language-translating-tool.git
cd language-translating-tool
```

### 2. Create a Virtual Environment

#### Windows

```bash
python -m venv venv
venv\Scripts\activate
```

#### macOS / Linux

```bash
python3 -m venv venv
source venv/bin/activate
```

### 3. Install Dependencies

Install the required Python packages:

```bash
pip install flask requests
```

If the project contains a `requirements.txt` file, you can instead run:

```bash
pip install -r requirements.txt
```

### 4. Run the Application

```bash
python app.py
```

The application will be available at:

```text
http://127.0.0.1:5000
```

Open the address in your browser to use the translator.

## Usage

1. Enter the text you want to translate.
2. Select the **source language**.
3. Select the **target language**.
4. Submit the translation request.
5. The translated result will be displayed in the application.

The backend validates the input before sending it to the translation service. Empty text, missing language selections, and text exceeding 500 characters are rejected with appropriate error messages.

## API Integration

The application uses the **MyMemory Translation API** for translation.

The Flask backend sends:

```text
Text + Source Language + Target Language
```

to the translation service and returns the translated result as JSON.

Example response:

```json
{
  "translatedText": "Hello World"
}
```

## Error Handling

The application includes handling for:

* Empty translation input
* Missing source language
* Missing target language
* Input exceeding 500 characters
* Translation API connection failures
* Invalid API responses
* Missing translation results

## Future Improvements

Potential improvements include:

* Automatic language detection
* Translation history
* Copy-to-clipboard functionality
* Text-to-speech support
* Speech-to-text input
* Dark mode
* Larger text input support
* Additional translation APIs
* Improved mobile responsiveness
* User authentication and saved translations

## Learning Objectives

This project demonstrates practical experience with:

* Flask web application development
* REST API integration
* Frontend and backend communication
* JSON data handling
* HTTP requests using Python
* Input validation
* Error handling
* Basic web application architecture

## Project Status

**Status:** Completed

This project was developed as a practical implementation of a web-based language translation system using Flask and an external translation API.
