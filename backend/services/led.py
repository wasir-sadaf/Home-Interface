from gpiozero import LED
from time import sleep

led = LED(23)  # GPIO23 (Physical Pin 16)

led.on()
print("LED is ON using GPIO23")

while True:
    sleep(1)
