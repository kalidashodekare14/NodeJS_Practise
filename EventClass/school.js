const EventEmitter = require("events");

// const emitter = new EventEmitter();

class School extends EventEmitter {
  startPeriod() {
    console.log("Class started");

    // raise event when bell raise
    // raise an event
    setTimeout(() => {
      this.emit("bellRing", {
        period: "first",
        text: "period ended",
      });
    }, 3000);
  }
}

module.exports = School;
