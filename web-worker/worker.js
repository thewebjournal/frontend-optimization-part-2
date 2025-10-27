self.onmessage = function (event) {
    const numbers = event.data;

    // hard task
    const squared = numbers.map(n => n * n);

    self.postMessage(squared.slice(0, 5));
};
