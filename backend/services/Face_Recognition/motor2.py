from gpiozero import Motor
from time import sleep

# Motor connected to OUT3 & OUT4
motor2 = Motor(forward=22, backward=24, enable=25)

while True:
    print("Motor 2 Forward")
    motor2.forward()
    sleep(3)

    print("Stop")
    motor2.stop()
    sleep(2)

    print("Motor 2 Backward")
    motor2.backward()
    sleep(3)

    print("Stop")
    motor2.stop()
    sleep(2)
