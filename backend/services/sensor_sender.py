from gpiozero import DigitalInputDevice, Buzzer
import time
import requests

MQ2_PIN = 17
BUZZER_PIN = 18

BACKEND = "http://localhost:5000/api"
STATUS_URL = f"{BACKEND}/alarm/status"
SENSOR_URL = f"{BACKEND}/sensors"

mq2 = DigitalInputDevice(MQ2_PIN)
buzzer = Buzzer(BUZZER_PIN)

print("Smart Alarm System started")

def is_alarm_enabled():
    try:
        r = requests.get(STATUS_URL, timeout=2)
        return r.json().get("enabled", False)
    except:
        return False

try:
    while True:
        alarm_on = is_alarm_enabled()

        if not alarm_on:
            buzzer.off()
            print("Alarm OFF (system idle)")
            time.sleep(1.5)
            continue

        # Alarm is ON → read MQ2
        gas = mq2.value

        if gas == 1:
            print("Gas detected! Buzzer ON")
            buzzer.on()
        else:
            print("No gas. Buzzer OFF")
            buzzer.off()

        # Send gas value to backend
        try:
            requests.post(SENSOR_URL, json={"gas": gas}, timeout=2)
        except:
            pass

        time.sleep(1)

except KeyboardInterrupt:
    buzzer.off()
    print("Stopped")
