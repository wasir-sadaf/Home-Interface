const dht = require("node-dht-sensor");

dht.read(11, 27, (err, temperature, humidity) => {
  if (err) {
    console.error("DHT Error:", err);
  } else {
    console.log("Temp:", temperature);
    console.log("Humidity:", humidity);
  }
});
