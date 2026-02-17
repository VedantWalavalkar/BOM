import { Worker } from "worker_threads";

export function startInterestWorker() {
  const workerPath = new URL(
    "../workers/interestWorker.js",
    import.meta.url
  );

  const worker = new Worker(workerPath, {
    type: "module",
  });

  worker.postMessage("START");

  worker.on("message", (msg) => {
    console.log("Worker message:", msg);
  });

  worker.on("error", (err) => {
    console.error("Worker error:", err);
  });

  worker.on("exit", (code) => {
    console.log("Worker exited:", code);
  });
}
