
import random
from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

def check_win(player, computer):
    if player == computer:
        return "draw", "It's a tie!"

    elif player == "rock":
        if computer == "scissors":
            return "win", "Rock smashes scissors! You win!"
        else:
            return "lose", "Paper covers rock! You lose."

    elif player == "paper":
        if computer == "rock":
            return "win", "Paper covers rock! You win!"
        else:
            return "lose", "Scissors cuts paper! You lose."

    elif player == "scissors":
        if computer == "paper":
            return "win", "Scissors cuts paper! You win!"
        else:
            return "lose", "Rock smashes scissors! You lose!"


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/play", methods=["POST"])
def play():
    data = request.get_json()

    player = data.get("choice", "").lower()

    options = ["rock", "paper", "scissors"]
    if player not in options:
        return jsonify({"error": "Invalid choice"}), 400

    computer = random.choice(options)

    result, message = check_win(player, computer)

    return jsonify({
        "player": player,
        "computer": computer,
        "result": result,
        "message": message
    })



if __name__ == "__main__":
    app.run(debug=True)
