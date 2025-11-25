const cluster = require("cluster");
const os = require("os");

const totalCPUs = os.cpus().length;
console.log(totalCPUs);
console.log(`Master process PID: ${process.pid}`);
