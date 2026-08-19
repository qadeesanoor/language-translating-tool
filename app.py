from flask import Flask, render_template, request, jsonify
import requests

app = Flask(__name__)

MYMEMORY_URL = "https://api.mymemory.translated.net/get"


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/translate", methods=["POST"])
def translate():
    data = request.get_json(silent=True) or {}
    text = (data.get("text") or "").strip()
    source = data.get("source")
    target = data.get("target")

    if not text:
        return jsonify({"error": "No text provided."}), 400
    if not source or not target:
        return jsonify({"error": "Source and target languages are required."}), 400
    if len(text) > 500:
        return jsonify({"error": "Text exceeds 500 character limit."}), 400

    try:
        resp = requests.get(
            MYMEMORY_URL,
            params={"q": text, "langpair": f"{source}|{target}"},
            timeout=10,
        )
        resp.raise_for_status()
        payload = resp.json()
    except requests.RequestException as e:
        return jsonify({"error": f"Translation service unreachable: {e}"}), 502

    if payload.get("responseStatus") and payload["responseStatus"] != 200:
        return jsonify({"error": payload.get("responseDetails", "Translation failed.")}), 502

    translated = payload.get("responseData", {}).get("translatedText")
    if not translated:
        return jsonify({"error": "No translation returned."}), 502

    return jsonify({"translatedText": translated})


if __name__ == "__main__":
    app.run(debug=True)
