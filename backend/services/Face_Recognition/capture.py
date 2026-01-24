import os
import cv2
import time
from picamera2 import Picamera2

# ========== SETTINGS ==========
DATASET_DIR = "dataset"
NUM_IMAGES = 30
DELAY_BETWEEN = 0.3

# ==============================
name = input("Enter person's name: ").strip()
person_dir = os.path.join(DATASET_DIR, name)

if not os.path.exists(person_dir):
    os.makedirs(person_dir)

# Initialize camera
picam2 = Picamera2()
picam2.configure(picam2.create_preview_configuration(main={"size": (640, 480)}))
picam2.start()
time.sleep(2)  # camera warm-up

print("[INFO] Camera started. Look at the camera...")

count = 0

try:
    while count < NUM_IMAGES:
        frame = picam2.capture_array()

        # Convert from RGB (Picamera2) to BGR (OpenCV)
        frame = cv2.cvtColor(frame, cv2.COLOR_RGB2BGR)

        # Show instructions on screen
        cv2.putText(frame, f"Capturing: {count+1}/{NUM_IMAGES}",
                    (20, 40), cv2.FONT_HERSHEY_SIMPLEX,
                    1, (0, 255, 0), 2)

        cv2.imshow("Face Capture", frame)

        # Save image
        img_path = os.path.join(person_dir, f"{count}.jpg")
        cv2.imwrite(img_path, frame)

        count += 1
        time.sleep(DELAY_BETWEEN)

        if cv2.waitKey(1) & 0xFF == ord('q'):
            break

except KeyboardInterrupt:
    print("\n[INFO] Interrupted by user")

finally:
    picam2.close()
    cv2.destroyAllWindows()

print(f"\n✅ Done. Saved {count} images in {person_dir}")
