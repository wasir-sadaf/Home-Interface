import lgpio
import time

SERVO_PIN = 22

h = lgpio.gpiochip_open(0)
lgpio.gpio_claim_output(h, SERVO_PIN)

def set_angle(angle):
    # Convert angle to pulse width (500–2500 us)
    pulse = 500 + (angle / 180) * 2000
    lgpio.tx_servo(h, SERVO_PIN, int(pulse))

print("Servo test started")

try:
    while True:
        set_angle(0)
        print("0°")
        time.sleep(2)

        set_angle(90)
        print("90°")
        time.sleep(2)

        set_angle(180)
        print("180°")
        time.sleep(2)

except KeyboardInterrupt:
    pass
finally:
    lgpio.tx_servo(h, SERVO_PIN, 0)
    lgpio.gpiochip_close(h)
