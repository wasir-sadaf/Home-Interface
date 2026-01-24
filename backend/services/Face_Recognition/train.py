import cv2
import os
import numpy as np

IMG_SIZE = (100, 100)
dataset = "dataset"

faces = []
labels = []
label_map = {}
label_id = 0

for person in os.listdir(dataset):
    path = os.path.join(dataset, person)
    if not os.path.isdir(path):
        continue

    label_map[label_id] = person
    for img_name in os.listdir(path):
        img = cv2.imread(os.path.join(path, img_name), cv2.IMREAD_GRAYSCALE)
        if img is None:
            continue
        img = cv2.resize(img, IMG_SIZE)
        faces.append(img)
        labels.append(label_id)

    label_id += 1

faces = np.array(faces)
labels = np.array(labels)

recognizer = cv2.face.LBPHFaceRecognizer_create()
recognizer.train(faces, labels)
recognizer.save("face_model.yml")

print("Training done.")
