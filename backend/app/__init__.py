 
# backend/app/__init__.py
from flask import Flask
from flask_cors import CORS

def create_app():
    app = Flask(__name__)
    CORS(app)  # Enable CORS for React frontend
    
    # Register routes
    from app.routes import prices, events, analytics
    app.register_blueprint(prices.bp)
    app.register_blueprint(events.bp)
    app.register_blueprint(analytics.bp)
    
    return app