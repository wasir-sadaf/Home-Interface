import cv2

cap = cv2.VideoCapture(0)

if not cap.isOpened():
    print("❌ Camera not opened")
    exit()

count = 0

while True:
    ret, frame = cap.read()
    if not ret:
        print("❌ Failed to grab frame")
        break

    cv2.imshow("Capture", frame)

    key = cv2.waitKey(1)
    if key == ord('s'):
        cv2.imwrite(f"images/Huzaifa_{count}.jpg", frame)
        print("Saved", count)
        count += 1

    if key == ord('q'):
        break

cap.release()
cv2.destroyAllWindows()
