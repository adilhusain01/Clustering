const cluster = require("node:cluster");
const os = require("node:os");

if (cluster.isPrimary) {
  const cpuCount = os.cpus().length;

  console.log(`Total CPU's are ${cpuCount}`);
  console.log(`Primary PID: ${[process.pid]}`);

  cluster.setupPrimary({
    exec: __dirname + "/../01-single-node/index.js",
  });

  for (let i = 0; i < cpuCount; i++) cluster.fork();

  cluster.on("exit", (worker, code, signal) => {
    console.log(`Worker ${worker.process.pid} has been killed`);
    console.log(`Starting another worker`);
    cluster.fork();
  });
}
