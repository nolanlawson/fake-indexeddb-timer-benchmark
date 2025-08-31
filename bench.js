import {indexedDB} from "./fdb.js";

const NUM_RECORDS = 1000;

const log = (...str) => {
    pre.textContent = str.join("\t") + "\n";
};

async function test() {
    const dbName = `keyvalues-${Math.random()}`
    let db;
    await new Promise((resolve, reject) => {
        const req = indexedDB.open(dbName, 1);
        req.onerror = reject;
        req.onupgradeneeded = () => {
            db = req.result;
            const store = db.createObjectStore("keyvalues", {keyPath: "a"});
            store.createIndex("b", "b", {multiEntry: true});
        };
        req.onsuccess = () => resolve();
    });

    const start = performance.now();

    await new Promise((resolve, reject) => {
        const txn = db.transaction("keyvalues", "readwrite");
        const store = txn.objectStore("keyvalues");
        txn.oncomplete = () => resolve();
        txn.onerror = () => reject(txn.error);
        for (let i = 0; i < NUM_RECORDS; i++) {
            store.put({
                a: i,
                b: Array(100)
                    .fill()
                    .map((_, i) => i),
            });
        }
    });

    const end = performance.now();
    log("Total time (ms)", end - start);
    indexedDB.deleteDatabase(dbName)
}

sT.onclick = () => {
    log('Running...')
    globalThis.setImmediateImplementation = setTimeout
    test()
}
mC.onclick = () => {
    log('Running...')
    globalThis.setImmediateImplementation = fn => {
        const channel = new MessageChannel();
        channel.port1.onmessage = fn
        channel.port2.postMessage(undefined);
    };
    test()
}
w.onclick = () => {
    log('Running...')
    globalThis.setImmediateImplementation = (fn => {
        window.addEventListener('message', fn, {once: true})
        window.postMessage(undefined)
    });
    test()
}

pTUB.onclick = () => {
    log('Running...')
    globalThis.setImmediateImplementation = (fn => {
        scheduler.postTask(fn, { priority: 'user-blocking' })
    });
    test()
}

pTUV.onclick = () => {
    log('Running...')
    globalThis.setImmediateImplementation = (fn => {
        scheduler.postTask(fn, { priority: 'user-visible' })
    });
    test()
}

pTB.onclick = () => {
    log('Running...')
    globalThis.setImmediateImplementation = (fn => {
        scheduler.postTask(fn, { priority: 'background' })
    });
    test()
}
