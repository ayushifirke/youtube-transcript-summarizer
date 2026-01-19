from flask import Flask, request, jsonify, render_template
from youtube_transcript_api import YouTubeTranscriptApi, TranscriptsDisabled, NoTranscriptFound
from transformers import pipeline
import warnings
import re

warnings.filterwarnings("ignore")

app = Flask(__name__)

# Load summarizer once
summarizer = pipeline(
    "summarization",
    model="sshleifer/distilbart-cnn-12-6"
)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/help")
def help_page():
    return render_template("help.html")

def extract_video_id(url):
    """
    Supports:
    - https://www.youtube.com/watch?v=VIDEOID
    - https://youtu.be/VIDEOID
    """
    match = re.search(r"(?:v=|youtu\.be/)([A-Za-z0-9_-]{11})", url)
    return match.group(1) if match else None

def fetch_transcript(video_id):
    try:
        transcript = YouTubeTranscriptApi.get_transcript(video_id, languages=["en"])
        return " ".join(item["text"] for item in transcript)

    except TranscriptsDisabled:
        return None, "Transcripts are disabled for this video."

    except NoTranscriptFound:
        return None, "No English transcript found for this video."

    except Exception as e:
        return None, f"Failed to fetch transcript: {str(e)}"

def summarize_text(text):
    max_chunk_size = 900
    chunks = [text[i:i + max_chunk_size] for i in range(0, len(text), max_chunk_size)]

    summaries = []
    for chunk in chunks:
        result = summarizer(
            chunk,
            max_length=150,
            min_length=50,
            do_sample=False
        )
        summaries.append(result[0]["summary_text"])

    return " ".join(summaries)

@app.route("/summarize", methods=["POST"])
def summarize():
    data = request.json
    video_url = data.get("url")

    video_id = extract_video_id(video_url)
    if not video_id:
        return jsonify({"error": "Invalid YouTube URL"}), 400

    transcript, error = fetch_transcript(video_id)
    if error:
        return jsonify({"error": error}), 400

    summary = summarize_text(transcript)
    return jsonify({"summary": summary})

if __name__ == "__main__":
    app.run(debug=True)
