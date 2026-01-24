from gpiozero import Motor
import time

# Motor connections:
# IN1 -> GPIO5
# IN2 -> GPIO6
# ENA -> GPIO25
motor = Motor(forward=5, backward=6, enable=25)

# Adjust this value until it equals ~90 degrees on your motor
TURN_TIME = 0.3   # start with 0.2–0.5 seconds and tune

print("Turning ~90 degrees...")
motor.forward()
time.sleep(TURN_TIME)
motor.stop()

print("Done")
