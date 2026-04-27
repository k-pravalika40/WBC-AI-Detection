Project Overview
WBC.AI is an end-to-end medical diagnostic system developed to bridge the gap between low-cost microscopic hardware and high-precision pathology. The system employs a dual-stage AI pipeline:

ESRGAN (Enhanced Super-Resolution Generative Adversarial Networks) for 4x image restoration.

VGG19 for automated White Blood Cell classification and disease inference.

Phase 1: Backend Environment Setup

The backend is the "Intelligence Layer" of the project, built using Flask and Python. It handles image processing, model inference, and the pathological logic engine.

1. Prerequisites
Python 3.9 or higher installed.

NVIDIA GPU (Optional but recommended for faster ESRGAN inference).

Virtual Environment tool (venv).

2. Setup Steps
Navigate to the Backend Directory:

Bash
cd backend
Create a Virtual Environment:

Bash
python -m venv venv
Activate the Environment:

Windows: .\venv\Scripts\activate

Linux/macOS: source venv/bin/activate

Install Core Dependencies:

pip install flask flask-cors tensorflow torch torchvision opencv-python numpy pillow pandas 
pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cpu
pip install numpy opencv-python pillow
pip install flask flask-cors werkzeug
pip install flask-cors flask-sqlalchemy
pip install flask-bcrypt flask-jwt-extended

Model Weight Configuration:
Ensure your trained weights are placed in the backend/models/ folder:

esrgan_gen.pth (Generator weights)

vgg19_classifier.h5 (Classification weights)

Phase 2: Frontend Environment Setup
The frontend is the "Presentation Layer," built using React.js. It provides the clinical dashboard for doctors to upload images and view reports.

1. Prerequisites
Node.js (v16 or higher) installed.

npm (Node Package Manager).

2. Setup Steps
Navigate to the Frontend Directory:

cd ../frontend
Install Node Modules:

npm install
npm install recharts lucide-react
npm install html2pdf.js --save

Configure API Endpoint:
Ensure your src/config.js or API call service points to the Flask server (default: http://localhost:5000).

Phase 3: Running the Project
To run the full application, you must have two terminal windows open—one for the backend and one for the frontend.

Step 1: Start the Backend (Flask API)
In your first terminal (inside the backend folder with the virtual environment activated):

python app.py
Target: http://127.0.0.1:5000

Logs: You should see the models loading into memory.

Step 2: Start the Frontend (React Development Server)
In your second terminal (inside the frontend folder):

npm run dev
Target: http://localhost:3000

Action: Your browser will automatically open the Landing Page.

System Workflow for Testing

Login: Use your credentials to enter the clinical dashboard.

Upload: Go to the "Image Uploading Page" and select a low-resolution WBC image.

Analyze: Click "Analyze." The backend will enhance the image (ESRGAN) and then classify it (VGG19).

Review Report: The results page will show the cell type and a Disease Prediction if any abnormalities are detected.