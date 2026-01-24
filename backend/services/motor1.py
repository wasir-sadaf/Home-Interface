from gpiozero import Motor
from time import sleep

# L298N connections
motor = Motor(forward=22, backward=24, enable=25)

while True:
    print("Forward")
    motor.forward()
    sleep(3)

    print("Stop")
    motor.stop()
    sleep(2)

    print("Backward")
    motor.backward()
    sleep(3)

    print("Stop")
    motor.stop()
    sleep(2)
