from gpiozero import Motor, LED
import requests
import time

# -----------------------
# GPIO setup
# -----------------------

# Fan (L298N)
fan = Motor(forward=22, backward=24)

# LED (GPIO23)
led = LED(23)

# -----------------------
# Backend
# -----------------------
BACKEND = "http://localhost:5000/api"
APPLIANCE_URL = f"{BACKEND}/appliances"

print("Fan + Light service started...")

# -----------------------
# Main loop
# -----------------------
while True:
    try:
        res = requests.get(APPLIANCE_URL, timeout=2)
        data = res.json()

        print("Backend says:", data)

        # Read both states separately
        fan_state = data.get("fan", False)
        light_state = data.get("light", False)

        # Control fan
        if fan_state:
            fan.forward()
        else:
            fan.stop()

        # Control LED
        if light_state:
            led.on()
        else:
            led.off()

        print(f"Fan: {'ON' if fan_state else 'OFF'} | Light: {'ON' if light_state else 'OFF'}")

    except Exception as e:
        print("Error:", e)
        fan.stop()
        led.off()

    time.sleep(0.5)
