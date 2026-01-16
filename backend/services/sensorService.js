const dht = require("node-dht-sensor");
const { execSync } = require("child_process");

// BCM pin numbers
const DHT_PIN = 27;
const MQ2_PIN = 17;

// Read MQ-2 using gpioget (libgpiod v2)
function readMQ2() {
  try {
    const output = execSync(`gpioget -c /dev/gpiochip0 ${MQ2_PIN}`)
      .toString()
      .trim();

    // Output:  "17"=active  OR  "17"=inactive
    if (output.includes("active")) return 1;
    if (output.includes("inactive")) return 0;

    return null;
  } catch (err) {
    console.error("MQ2 read error:", err.message);
    return null;
  }
}

// Read DHT11 + MQ2 together
function readSensors() {
  return new Promise((resolve, reject) => {
    dht.read(11, DHT_PIN, (err, temperature, humidity) => {
      if (err) {
        console.error("DHT11 error:", err);
        return reject(err);
      }

      const gas = readMQ2();

      resolve({
        temperature: Math.round(temperature),
        humidity: Math.round(humidity),
        gas: gas
      });
    });
  });
}

module.exports = { readSensors };
