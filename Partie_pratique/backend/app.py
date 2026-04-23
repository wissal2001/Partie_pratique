from flask import Flask, request, jsonify
from flask import render_template
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

orders = [
    {
        "user_id": "user_1",
        "order_id": "order_1",
        "restaurant": "Mf Chicken",
        "dishes": ["riz", "frites"],
        "status": "preparing"
    },
    {
        "user_id": "user_1",
        "order_id": "order_2",
        "restaurant": "Mcdo",
        "dishes": ["menu big mac"],
        "status": "delivered"
    }
]
@app.route('/ui/orders/<user_id>')
def orders_ui(user_id):
    user_orders = [o for o in orders if o["user_id"] == user_id]
    return render_template("orders.html", orders=user_orders)

@app.route('/orders/status/<status>', methods=['GET'])
def get_by_status(status):
    result = [o for o in orders if o["status"] == status]
    return jsonify(result)


@app.route('/orders/<order_id>/status', methods=['PUT'])
def update_status(order_id):
    data = request.json

    for o in orders:
        if o["order_id"] == order_id:
            o["status"] = data["status"]
            return jsonify({"message": "updated"})

    return jsonify({"message": "order not found"}), 404


@app.route('/orders/<user_id>', methods=['GET'])
def get_orders(user_id):
    result = [o for o in orders if o["user_id"] == user_id]
    return jsonify(result)


@app.route('/')
def home():
    return jsonify({"message": "API OK"})


if __name__ == '__main__':
    app.run(debug=True)