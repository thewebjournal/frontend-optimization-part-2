const btn = document.getElementById("startBtn");
const output = document.getElementById("output");

// create worker
const worker = new Worker("worker.js");

btn.addEventListener("click", () => {
    output.textContent = "Processing...";
    const data = Array.from({ length: 1_000_000 }, (_, i) => i + 1);
    worker.postMessage(data);
});

worker.onmessage = (event) => {
    output.textContent = "✅ Done!\nFirst 5 results:\n" + event.data.join(", ");
};
