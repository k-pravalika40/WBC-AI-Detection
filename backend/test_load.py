import torch
from models.esrgan_arch import RRDBNet
from models.vgg19_arch import get_vgg19_model

# Device setup
device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')

try:
    # --- Test ESRGAN ---
    esrgan = RRDBNet(3, 3, 64, 23, gc=32).to(device)
    esrgan.load_state_dict(torch.load('models/RRDB_ESRGAN_x4.pth', map_location=device))
    esrgan.eval()
    print("✅ ESRGAN loaded successfully!")

    # --- Test VGG19 (The Fix) ---
    # 1. Load the full checkpoint dictionary
    checkpoint = torch.load('models/vgg19_blood_cell_final.pth', map_location=device)
    
    # 2. Extract the data your model actually needs
    state_dict = checkpoint['model_state_dict']
    class_names = checkpoint['class_names']
    accuracy = checkpoint.get('test_accuracy', 'N/A')

    # 3. Initialize the model with the CORRECT number of classes from the file
    vgg19 = get_vgg19_model(num_classes=len(class_names)).to(device)
    
    # 4. Load ONLY the weights into the model
    vgg19.load_state_dict(state_dict)
    vgg19.eval()

    print("✅ VGG19 loaded successfully!")
    print(f"📊 Model Training Accuracy: {accuracy}%")
    print(f"🏷️ Detected Classes: {class_names}")

except Exception as e:
    print(f"❌ Error: {e}")