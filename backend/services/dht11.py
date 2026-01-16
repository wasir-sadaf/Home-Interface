import time
import board
import adafruit_dht
import requests

# Backend URL
API_URL = "http://localhost:5000/api/sensors"

# DHT11 on GPIO27
dht = adafruit_dht.DHT11(board.D27)

print("Sensor sender started...")

while True:
    try:
        temperature = dht.temperature
        humidity = dht.humidity

        if temperature is not None and humidity is not None:
            data = {
                "temperature": round(temperature, 1),
                "humidity": round(humidity, 1)
            }

            # Send to backend
            response = requests.post(API_URL, json=data, timeout=3)

            print("Sent:", data, "| Status:", response.status_code)

    except Exception as e:
        print("Error:", e)

    time.sleep(3)
