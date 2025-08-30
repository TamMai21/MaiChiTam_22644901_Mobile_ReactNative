"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __asyncValues = (this && this.__asyncValues) || function (o) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var m = o[Symbol.asyncIterator], i;
    return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function () { return this; }, i);
    function verb(n) { i[n] = o[n] && function (v) { return new Promise(function (resolve, reject) { v = o[n](v), settle(resolve, reject, v.done, v.value); }); }; }
    function settle(resolve, reject, d, v) { Promise.resolve(v).then(function(v) { resolve({ value: v, done: d }); }, reject); }
};
// A. Basics with Promise
// 1. Create a Promise that returns the string "Hello Async" after 2 seconds.
setTimeout(() => {
    console.log('Bai 1Hello Async');
}, 2000);
// 2. Write a function that returns a Promise resolving with the number 10 after 1 second.
const cau2 = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(10);
        }, 1000);
    });
};
cau2().then(result => {
    console.log(`bai 2: ${result}`);
});
// 3. Write a function that rejects a Promise with the error "Something went wrong" after 1 second.
const cau3 = () => {
    return new Promise((reject) => {
        setTimeout(() => {
            reject("Bai 3 Something went wrong");
        }, 1000);
    });
};
cau3().then(result => console.log(result));
// 4. Use .then() and .catch() to handle a Promise that returns a random number.
const cau4 = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let numbe = Math.random();
            if (numbe > 0.5)
                resolve(numbe);
            reject(numbe);
        }, 3000);
    });
};
cau4().then((num) => console.log(`Bai 4 resolved number is ${num}`)).catch((num => console.log(`Bai 4 rejected number is ${num}`)));
// 5. Create a function simulateTask(time) that returns a Promise resolving with "Task done" after time ms.
const cau5 = (time) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log('Bai 5 Task done');
        }, time);
    });
};
cau5(4000).then((res) => { });
// 6. Use Promise.all() to run 3 simulated Promises in parallel and print the result.
const simulate = (delay, value) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(value);
        }, delay);
    });
};
const promise1 = simulate(1000, 'First Promise resolved after 1 second');
const promise2 = simulate(2000, 'Second Promise resolved after 2 seconds');
const promise3 = simulate(1500, 'Third Promise resolved after 1.5 seconds');
Promise.all([promise1, promise2, promise3])
    .then((results) => {
    console.log('All promises resolved:');
    results.forEach((result, index) => {
        console.log(`Bai 6 Result of promise ${index + 1}: ${result}`);
    });
});
// 7. Use Promise.race() to return whichever Promise resolves first.
Promise.race([promise1, promise2, promise3])
    .then((results) => {
    console.log(`Bai 7 Promise resolved first: ${results}`);
});
// 8. Create a Promise chain: square the number 2, then double it, then add 5.
const cau8 = () => {
    return new Promise((resolve) => {
        resolve(Math.sqrt(2));
    }).then((result) => {
        return result * 2;
    }).then((result) => {
        return result + 5;
    });
};
cau8().then(finalResult => {
    console.log(`Bai 8 final result: ${finalResult}`);
});
// 9. Write a Promise that reads an array after 1 second and filters even numbers.
const cau9 = (arr) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const evenNumbers = arr.filter((e) => e % 2 === 0);
            resolve(evenNumbers);
        }, 1000);
    });
};
let arr = Array.of(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);
cau9(arr).then(result => console.log(`bai 9: ${result}`))
    // 10. Use .finally() to log "Done" when a Promise finishes (success or failure).
    .finally(() => {
    console.log('Bai 10: Promise has finished.');
});
// B. Async/Await
// 11. Convert Exercise 1 into async/await.
const bai11 = () => __awaiter(void 0, void 0, void 0, function* () {
    yield new Promise((resolve) => {
        setTimeout(() => {
            console.log('Bai 11: Hello Async');
            resolve();
        }, 2000);
    });
});
bai11();
// 12. Write an async function that calls simulateTask(2000) and logs the result.
const bai12 = () => __awaiter(void 0, void 0, void 0, function* () {
    let val = yield simulate(6000, "value bai 12");
    return val;
});
bai12().then((result) => {
    console.log(`Bai 12: ${result}`);
});
// 13. Handle errors using try/catch with async/await.
const bai13 = () => __awaiter(void 0, void 0, void 0, function* () {
    let resl = yield cau4();
    return resl;
});
(() => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const result = yield bai13();
        console.log(`Bai 13 resolved: ${result}`);
    }
    catch (error) {
        console.log(`Bai 13 error: ${error}`);
    }
}))();
// 14. Write an async function that takes a number, waits 1 second, and returns the number × 3.
const bai14 = (num) => __awaiter(void 0, void 0, void 0, function* () {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(num * 3);
        }, 1000);
    });
});
bai14(250).then((res) => console.log(`Bai 14: ${res}`));
// 15. Call multiple async functions sequentially using await.
const asyncFunc1 = (num) => __awaiter(void 0, void 0, void 0, function* () {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(num * 2);
        }, 1000);
    });
});
const asyncFunc2 = (num) => __awaiter(void 0, void 0, void 0, function* () {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(num + 10);
        }, 1000);
    });
});
const asyncFunc3 = (num) => __awaiter(void 0, void 0, void 0, function* () {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(num - 5);
        }, 1000);
    });
});
const bai15 = (input) => __awaiter(void 0, void 0, void 0, function* () {
    const result1 = yield asyncFunc1(input);
    const result2 = yield asyncFunc2(result1);
    const result3 = yield asyncFunc3(result2);
    return result3;
});
bai15(100).then((result) => { console.log(`Bai 15 ${result}`); });
// 16. Call multiple async functions in parallel using Promise.all().
const bai16 = (input) => __awaiter(void 0, void 0, void 0, function* () {
    const results = yield Promise.all([
        asyncFunc1(input),
        asyncFunc2(input),
        asyncFunc3(input)
    ]);
    return results;
});
bai16(4000).then((result) => {
    console.log(`Bai 16 result: ${result}`);
});
// 17. Use for await...of to iterate over an array of Promises.
const bai17 = (arrays) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, e_1, _b, _c;
    const promises = arrays.map(arr => cau9(arr));
    try {
        for (var _d = true, promises_1 = __asyncValues(promises), promises_1_1; promises_1_1 = yield promises_1.next(), _a = promises_1_1.done, !_a; _d = true) {
            _c = promises_1_1.value;
            _d = false;
            const result = _c;
            console.log(`Bai 17 result: ${result}`);
        }
    }
    catch (e_1_1) { e_1 = { error: e_1_1 }; }
    finally {
        try {
            if (!_d && !_a && (_b = promises_1.return)) yield _b.call(promises_1);
        }
        finally { if (e_1) throw e_1.error; }
    }
});
const arr1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const arr2 = [2, 4, 6, 8];
const arr3 = [1, 3, 5, 7];
(() => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield bai17([arr1, arr2, arr3]);
    }
    catch (error) {
        console.error(`Error: ${error}`);
    }
}))();
// 18. Write an async function fetchUser(id) that simulates an API call (resolves a user object after 1 second).
class User {
    constructor(id, name) {
        this.id = id,
            this.name = name;
    }
}
const fetchUser = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                id,
                name: `User${id}`
            });
        }, 1000);
    });
});
(() => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const user = yield fetchUser(1);
        console.log(`Fetched user: ID = ${user.id}, Name = ${user.name}`);
    }
    catch (error) {
        console.error(`Error: ${error}`);
    }
}))();
// 19. Create an async function fetchUsers(ids: number[]) that calls fetchUser for each ID.
// 20. Add a timeout: if the API call takes more than 2 seconds, throw an error.
// C. Fetch API & Simulated I/O
// 21. Use fetch to get data from a public API (e.g.,
// https://jsonplaceholder.typicode.com/todos/1).
// 22. Call the API multiple times and log the results.
// 23. Write an async function that fetches a list of todos and filters out those that are not
// completed.
// 24. Write an async function postData() that sends a POST request to a test API.
// 25. Create a function downloadFile that simulates downloading a file in 3 seconds and logs
// when done.
// 26. Use async/await with setTimeout to simulate a 5-second wait.
// 27. Write a function fetchWithRetry(url, retries) that retries up to retries times if
// the API call fails.
// 28. Write an async function batchProcess() that processes 5 async tasks at once (use
// Promise.all).
// 29. Write an async function queueProcess() that processes tasks sequentially in a queue.
// 30. Use async/await + Promise.allSettled() to handle multiple API calls and display their
// success/failure status.
