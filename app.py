from flask import Flask, render_template, request
import os
import sys

# Add the current directory to Python path to find the data module
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

try:
    from data.analytics_data import get_analytics_data, get_insights, get_actions
except ImportError as e:
    print(f"Error importing data module: {e}")
    print("Make sure the data/analytics_data.py file exists")
    sys.exit(1)

app = Flask(__name__)

# Enable debug mode for better error messages
app.config['DEBUG'] = True


@app.route('/')
def dashboard():
    try:
        # Get selected country from query parameter, default to UK
        selected_country = request.args.get('country', 'UK')

        # Get all available countries for dropdown
        all_countries = ['UK', 'US', 'Germany', 'France', 'Spain', 'Italy']

        # Get data for selected country
        analytics_data = get_analytics_data(selected_country)
        insights = get_insights(selected_country)
        actions = get_actions(selected_country)

        return render_template('dashboard.html',
                               analytics_data=analytics_data,
                               insights=insights,
                               actions=actions,
                               selected_country=selected_country,
                               all_countries=all_countries)
    except Exception as e:
        return f"Error loading dashboard: {str(e)}", 500


@app.route('/health')
def health_check():
    return "Flask app is running successfully!"


if __name__ == '__main__':
    print("Starting Flask Analytics Dashboard...")
    print("Debug mode: ON")
    print("Host: 0.0.0.0")
    print("Port: 5000")
    print("Access URL: http://localhost:5000")
    print("Alternative URL: http://127.0.0.1:5000")
    print("-" * 50)

    # Check if templates directory exists
    if not os.path.exists('templates'):
        print("ERROR: 'templates' directory not found!")
        print("Please create the templates directory and add dashboard.html")
        sys.exit(1)

    # Check if data directory exists
    if not os.path.exists('data'):
        print("ERROR: 'data' directory not found!")
        print("Please create the data directory and add analytics_data.py")
        sys.exit(1)

    # Check if static directory exists
    if not os.path.exists('static'):
        print("WARNING: 'static' directory not found. Creating it...")
        os.makedirs('static/css', exist_ok=True)
        os.makedirs('static/js', exist_ok=True)

    try:
        app.run(debug=True, host='0.0.0.0', port=5000, use_reloader=True)
    except OSError as e:
        if "Address already in use" in str(e):
            print("\nERROR: Port 5000 is already in use!")
            print("Try these solutions:")
            print("1. Kill the process using port 5000:")
            print("   - Windows: netstat -ano | findstr :5000, then taskkill /PID <PID> /F")
            print("   - Mac/Linux: lsof -ti:5000 | xargs kill -9")
            print("2. Or run on a different port:")
            print("   app.run(debug=True, host='0.0.0.0', port=5001)")
        else:
            print(f"Error starting Flask app: {e}")
    except KeyboardInterrupt:
        print("\nShutting down Flask app...")
    except Exception as e:
        print(f"Unexpected error: {e}")