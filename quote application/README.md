✨ Quote Generator with History
A modern, responsive, and interactive Quote Generator application that fetches random motivational quotes from an external API and automatically stores generated quotes in a local SQLite database.
📌 Project Overview
Quote Generator with History is a web-based application designed to provide users with inspiring and motivational quotes.
Users can generate new random quotes, view the author's name, copy quotes, and access their previously generated quotes through the history section.
This project demonstrates frontend development, Python backend development, external API integration, and database management.
🚀 Features

✨ Generate random motivational quotes.
🌐 Fetch quotes using the ZenQuotes API.
👤 Display quote and author information.
📋 Copy quotes to clipboard.
📚 Automatically save generated quotes.
🗄️ Store quote history using SQLite database.
🔄 View previously generated quotes.
📱 Responsive and mobile-friendly design.
⚡ Real-time frontend and backend communication.
🛡️ Basic API error handling.

🛠️ Technologies Used



Technology
Purpose




HTML5
Webpage structure


CSS3
Styling and responsive design


JavaScript
Frontend functionality


Python
Backend programming


Flask
Python web framework


SQLite
Database management


Requests
API communication


ZenQuotes API
Random quote generation



📂 Project Structure
Quote-Generator/
│
├── app.py
├── requirements.txt
│
├── templates/
│   └── index.html
│
├── static/
│   ├── style.css
│   └── script.js
│
└── quotes.db

⚙️ Installation and Setup
Step 1: Clone the Repository
git clone YOUR_GITHUB_REPOSITORY_URL

Step 2: Open the Project Folder
cd Quote-Generator

Step 3: Install Required Packages
pip install -r requirements.txt

Step 4: Run the Application
python app.py

Step 5: Open in Browser
Visit:
http://127.0.0.1:5000

Now you can use the Quote Generator application.
🔗 API Integration
API Name: ZenQuotes API
API Endpoint:
https://zenquotes.io/api/random

The application uses the ZenQuotes API to fetch random motivational quotes.
The Python Flask backend processes the API response and sends the quote information to the frontend in JSON format.
🗄️ Database Management
Database: SQLite
The application automatically creates a database named quotes.db.
Database Table: quotes



Column
Description




id
Unique quote ID


quote
Quote text


author
Quote author


created_at
Date and time



Generated quotes are stored automatically and retrieved whenever the user opens the history section.
🔄 Application Workflow

User opens the Quote Generator website.
User clicks the Generate New Quote button.
JavaScript sends a request to the Python Flask backend.
Flask communicates with the ZenQuotes API.
The API returns random quote information.
Python saves the quote in the SQLite database.
The backend sends the quote to the frontend.
The frontend displays the quote and author.
The history section displays previously generated quotes.

📚 API Routes



Route
Method
Function




/
GET
Display homepage


/api/quote
GET
Generate and save a new quote


/api/history
GET
Retrieve quote history



🎓 Learning Outcomes
Through this project, I learned:

How to develop responsive web applications.
How to integrate frontend and backend technologies.
How to work with external APIs.
How to use Python Flask.
How to manage data using SQLite.
How to use JavaScript Fetch API.
How to process JSON responses.
How to handle API errors.
How to store and retrieve database records.

🔮 Future Enhancements

Add user login and registration.
Add favorite quotes functionality.
Search quotes by author.
Filter quotes by category.
Add dark and light themes.
Share quotes on social media.
Add a daily quote notification.

👨‍💻 Author
Veeramreddy Nagamallikarjuna

Project Name: Quote Generator with History
Task ID: task4
Project Type: Full Stack Web Development
Technologies: HTML, CSS, JavaScript, Python, Flask and SQLite.

📜 License
This project is developed for educational and learning purposes.
⭐ Acknowledgement
Thanks to ZenQuotes API for providing quote data for this project.

Developed with ❤️ by Veeramreddy Nagamallikarjuna
