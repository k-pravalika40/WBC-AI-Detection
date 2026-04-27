import torch.nn as nn
from torchvision import models

def get_vgg19_model(num_classes=4):
    """
    Creates the VGG19 structure with a modified final layer for WBC classification.
    """
    # 1. Load standard VGG19 structure (without weights)
    model = models.vgg19(weights=None)
    
    # 2. Access the classifier part of the model
    # model.classifier[6] is the final linear layer (Linear 4096 -> 1000)
    in_features = model.classifier[6].in_features
    
    # 3. Replace the final layer with your custom class count (4)
    model.classifier[6] = nn.Linear(in_features, num_classes)
    
    return model