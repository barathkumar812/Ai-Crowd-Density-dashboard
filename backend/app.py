from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/api/status")
def status():
    return jsonify({
        "crowd_count": 125,
        "density": "Medium",
        "status": "Normal"
    })

if __name__ == "__main__":
    app.run(debug=True)