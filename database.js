// IndexedDB local storage. No server or external database is used.
const LocalDB = (() => {
  const DB_NAME = "HabeshaCalendarDB";
  const STORE = "events";
  let db;
  function open() {
    return new Promise((resolve, reject) => {
      if (db) return resolve(db);
      if (!("indexedDB" in window)) return reject(new Error("IndexedDB is not supported in this browser."));
      const request = indexedDB.open(DB_NAME, 1);
      request.onupgradeneeded = () => {
        const d = request.result;
        if (!d.objectStoreNames.contains(STORE)) {
          const store = d.createObjectStore(STORE, { keyPath: "id" });
          store.createIndex("date", "date", { unique: false });
        }
      };
      request.onsuccess = () => { db = request.result; resolve(db); };
      request.onerror = () => reject(request.error);
    });
  }
  async function all() {
    const d = await open();
    return new Promise((resolve, reject) => {
      const r = d.transaction(STORE, "readonly").objectStore(STORE).getAll();
      r.onsuccess = () => resolve(r.result.sort((a,b) => a.date.localeCompare(b.date)));
      r.onerror = () => reject(r.error);
    });
  }
  async function save(item) {
    const d = await open();
    return new Promise((resolve, reject) => {
      const r = d.transaction(STORE, "readwrite").objectStore(STORE).put(item);
      r.onsuccess = () => resolve(item);
      r.onerror = () => reject(r.error);
    });
  }
  async function remove(id) {
    const d = await open();
    return new Promise((resolve, reject) => {
      const r = d.transaction(STORE, "readwrite").objectStore(STORE).delete(id);
      r.onsuccess = () => resolve();
      r.onerror = () => reject(r.error);
    });
  }
  async function replace(items) {
    const d = await open();
    return new Promise((resolve, reject) => {
      const tx = d.transaction(STORE, "readwrite"), store = tx.objectStore(STORE);
      store.clear(); items.forEach(x => store.put(x));
      tx.oncomplete = resolve; tx.onerror = () => reject(tx.error);
    });
  }
  return { all, save, remove, replace };
})();