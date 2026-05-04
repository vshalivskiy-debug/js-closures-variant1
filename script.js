// ================= COUNTER =================
function createCounter(initial = 0) {
    let value = initial;

    return {
        increment: () => value++,
        decrement: () => value--,
        get: () => value,
        reset: () => value = initial
    };
}

// обмежений лічильник
function createLimitedCounter(min, max) {
    let value = min;

    return {
        increment: () => { if (value < max) value++; },
        decrement: () => { if (value > min) value--; },
        get: () => value
    };
}

// кроковий лічильник
function createStepCounter(step = 1) {
    let value = 0;

    return {
        increment: () => value += step,
        decrement: () => value -= step,
        get: () => value
    };
}

// ================= MEMOIZE =================
function memoize(fn) {
    const cache = {};

    return function(n) {
        if (cache[n]) return cache[n];

        const result = fn(n);
        cache[n] = result;
        return result;
    };
}

// fibonacci
function fib(n) {
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);
}

const fastFib = memoize(fib);

// ================= RUN =================
function run() {
    const out = document.getElementById("out");

    // Counter
    const c = createCounter(5);
    c.increment();
    c.increment();

    // Limited
    const lc = createLimitedCounter(0, 3);
    lc.increment();
    lc.increment();
    lc.increment(); // більше не росте

    // Step
    const sc = createStepCounter(2);
    sc.increment();
    sc.increment();

    // Performance
    console.time("Normal fib");
    fib(35);
    console.timeEnd("Normal fib");

    console.time("Memo fib");
    fastFib(35);
    console.timeEnd("Memo fib");

    out.textContent =
        "Counter: " + c.get() + "\n" +
        "Limited Counter: " + lc.get() + "\n" +
        "Step Counter: " + sc.get() + "\n\n" +
        "Fibonacci (дивись Console для швидкості)";
}