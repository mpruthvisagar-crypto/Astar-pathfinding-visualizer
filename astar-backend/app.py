from flask import Flask, request, jsonify
from flask_cors import CORS

from astar import astar

import time

app = Flask(__name__)

CORS(app)


@app.route("/find-path", methods=["POST"])
def find_path():

    data = request.json

    start = tuple(data["start"])
    goal = tuple(data["goal"])

    walls = set(
        tuple(wall)
        for wall in data["walls"]
    )

    start_time = time.perf_counter()

    result = astar(
        start,
        goal,
        walls
    )

    end_time = time.perf_counter()

    execution_time = end_time - start_time

    return jsonify({
        "path": result["path"],
        "visited": result["visited"],
        "time": execution_time,
        "path_length": len(result["path"])
    })


if __name__ == "__main__":
    app.run(debug=True)