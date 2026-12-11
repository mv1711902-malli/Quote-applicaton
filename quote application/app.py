
from flask import Flask, render_template,jsonify
import sqlite3
import requests
from datetime import datetime

app = Flask(__name__)

DATABASE = "quotes.db"

# Create database and table
def init_db():
    conn = sqlite3.connect(DATABASE)

    conn.execute("""
        CREATE TABLE IF NOT EXISTS quotes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            quote TEXT NOT NULL,
            author TEXT,
            created_at TEXT NOT NULL
        )
    """)

    conn.commit()
    conn.close()


# Homepage
@app.route("/")
def home():
    return render_template("index.html")


# Fetch random quote from external API
@app.route("/api/quote")
def get_quote():

    try:
        response = requests.get(
            "https://zenquotes.io/api/random",
            timeout=10
        )

        response.raise_for_status()

        data = response.json()

        quote = data[0]["q"]
        author = data[0]["a"]

        # Save quote into database
        conn = sqlite3.connect(DATABASE)

        conn.execute(
            """
            INSERT INTO quotes (quote, author, created_at)
            VALUES (?, ?, ?)
            """,
            (quote, author, datetime.now().isoformat())
        )

        conn.commit()
        conn.close()

        return jsonify({
            "success": True,
            "quote": quote,
            "author": author
        })

    except requests.RequestException:
        return jsonify({
            "success": False,
            "message": "Unable to connect to quote API. Please try again."
        }), 503

    except (ValueError, KeyError, IndexError):
        return jsonify({
            "success": False,
            "message": "Invalid response received from quote API."
        }), 502


# Get quote history
@app.route("/api/history")
def get_history():

    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row

    rows = conn.execute(
        """
        SELECT id, quote, author, created_at
        FROM quotes
        ORDER BY id DESC
        """
    ).fetchall()

    conn.close()

    history = [dict(row) for row in rows]

    return jsonify(history)


# Run application
if __name__ == "__main__":
    init_db()

    app.run(
        host="127.0.0.1",
        port=5000,
        debug=True
    )
