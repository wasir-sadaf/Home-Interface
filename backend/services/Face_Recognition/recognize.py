import cv2
import os
import time
import sys
from picamera2 import Picamera2
from gpiozero import Motor

IMG_SIZE = (100, 100)

# --------------------
# MOTOR (L298N OUT3, OUT4, ENB)
# --------------------
motor = Motor(forward=5, backward=6, enable=25)

# --------------------
# LOAD FACE MODEL
# --------------------
recognizer = cv2.face.LBPHFaceRecognizer_create()
recognizer.read("face_model.yml")

# --------------------
# FACE DETECTOR
# --------------------
cascade_path = "/usr/share/opencv4/haarcascades/haarcascade_frontalface_default.xml"
face_cascade = cv2.CascadeClassifier(cascade_path)

if face_cascade.empty():
    print("❌ Haarcascade not loaded")
    sys.exit()

# --------------------
# CAMERA
# --------------------
picam2 = Picamera2()
picam2.configure(picam2.create_preview_configuration(main={"size": (640, 480)}))
picam2.start()

time.sleep(1)
print("[INFO] Looking for face...")

# --------------------
# MAIN LOOP
# --------------------
while True:
    frame = picam2.capture_array()
    gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)

    faces = face_cascade.detectMultiScale(gray, 1.2, 5)

    for (x, y, w, h) in faces:
        face = gray[y:y+h, x:x+w]
        face = cv2.resize(face, IMG_SIZE)

        label, confidence = recognizer.predict(face)

        print("✅ Face recognized → Running motor")

        motor.forward()
        time.sleep(0.3)
        motor.stop()

        # Cleanup and exit
        picam2.stop()
        cv2.destroyAllWindows()
        sys.exit()

    cv2.imshow("Camera", frame)

    if cv2.waitKey(1) & 0xFF == ord('q'):
        break

picam2.stop()
cv2.destroyAllWindows()
