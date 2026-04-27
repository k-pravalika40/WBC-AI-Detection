import torch
import torch.nn.functional as F
import numpy as np
from PIL import Image
import torchvision.transforms as transforms
from models.esrgan_arch import RRDBNet
from models.vgg19_arch import get_vgg19_model

device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')

# --- Load Models ---
esrgan = RRDBNet(3, 3, 64, 23, gc=32).to(device)
esrgan.load_state_dict(torch.load('models/RRDB_ESRGAN_x4.pth', map_location=device))
esrgan.eval()

vgg_checkpoint = torch.load('models/vgg19_blood_cell_final.pth', map_location=device)
CLASSES = vgg_checkpoint['class_names']
vgg19 = get_vgg19_model(num_classes=len(CLASSES)).to(device)
vgg19.load_state_dict(vgg_checkpoint['model_state_dict'])
vgg19.eval()

vgg_transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225])
])

def process_and_predict(image_path, fast_mode=False):
    img = Image.open(image_path).convert('RGB')
    
    # Enhancement Phase
    if not fast_mode:
        img_tensor = transforms.ToTensor()(img).unsqueeze(0).to(device)
        with torch.no_grad():
            upscaled_tensor = esrgan(img_tensor)
        upscaled_img = upscaled_tensor.squeeze().cpu().clamp(0, 1).numpy()
        upscaled_img = np.transpose(upscaled_img, (1, 2, 0))
        processed_img = Image.fromarray((upscaled_img * 255).astype(np.uint8))
    else:
        processed_img = img

    # Classification Phase (VGG19)
    input_tensor = vgg_transform(processed_img).unsqueeze(0).to(device)
    with torch.no_grad():
        outputs = vgg19(input_tensor)
        probabilities = F.softmax(outputs, dim=1)
        confidence, predicted = torch.max(probabilities, 1)

    # We return the prediction even if confidence is low to ensure the count is correct
    return {
        "prediction": CLASSES[predicted.item()],
        "confidence": round(confidence.item() * 100, 2)
    }