// Pages normally request only the versions for their database. Keep the
// complete snapshot as a fallback and isolate cached entries by snapshot URL.

(function () {
  "use strict";

  var DATA_URL = document.currentScript.dataset.snapshot || "/data/zenodo.json";
  var DATA_MAX_AGE = 60 * 60 * 1000; // 1 hour
  var IDB_NAME = "metapsyZenodo";
  var IDB_STORE = "cache";
  var IDB_KEY = DATA_URL.split(".")[0];
  var RETRY_DELAY = 5000;

  // In-memory cache: the authoritative copy for this page view.
  var _data = null;
  var _loading = null;

  // ---- IndexedDB helpers (best-effort; any failure falls back to network) ----
  function idbOpen() {
    return new Promise(function (resolve, reject) {
      var req;
      try {
        req = indexedDB.open(IDB_NAME, 1);
      } catch (e) {
        reject(e);
        return;
      }
      req.onupgradeneeded = function () {
        var db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = function () { resolve(req.result); };
      req.onerror = function () { reject(req.error); };
    });
  }

  function idbGet(key) {
    return idbOpen().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(IDB_STORE, "readonly");
        var req = tx.objectStore(IDB_STORE).get(key);
        req.onsuccess = function () { resolve(req.result || null); };
        req.onerror = function () { reject(req.error); };
      });
    }).catch(function () { return null; });
  }

  function idbSet(key, value) {
    return idbOpen().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(IDB_STORE, "readwrite");
        tx.objectStore(IDB_STORE).put(value, key);
        tx.oncomplete = function () { resolve(); };
        tx.onerror = function () { reject(tx.error); };
      });
    }).catch(function () { /* persistence is optional */ });
  }

  function fetchData() {
    return fetch(DATA_URL, { cache: "no-cache" }).then(function (res) {
      if (!res.ok) {
        throw new Error("Failed to load " + DATA_URL + ": " + res.status);
      }
      return res.json();
    });
  }

  function load() {
    var now = Date.now();
    // 1) Try a fresh IndexedDB cache.
    return idbGet(IDB_KEY).then(function (cached) {
      if (cached && cached.url === DATA_URL && cached.data &&
          typeof cached.savedAt === "number" &&
          (now - cached.savedAt) <= DATA_MAX_AGE) {
        _data = cached.data;
        return _data;
      }
      // 2) Fetch from the network; make data available in memory immediately
      //    so injects can render even if persistence later fails.
      return fetchData().then(function (data) {
        _data = data;
        idbSet(IDB_KEY, { url: DATA_URL, data: data, savedAt: now }); // best-effort, async
        console.log("Zenodo data refreshed at:", new Date(now).toLocaleString());
        return data;
      });
    });
  }

  // Share one pending promise across all shortcodes, including on retries.
  async function loadWithRetry() {
    for (;;) {
      try {
        return await load();
      } catch (err) {
        console.error(err);
        await new Promise(function (resolve) { setTimeout(resolve, RETRY_DELAY); });
      }
    }
  }

  window.zenodoReady = function () { return _loading; };
  window.isDataSaved = function () { return _data !== null; };

  window.getApiResponse = function () { return _data; };

  window.makeid = function (length) {
    var result = "";
    var characters =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    for (var i = 0; i < length; i++) {
      result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return result;
  };

  window.refreshZenodoSnapshot = function () {
    _data = null;
    _loading = idbSet(IDB_KEY, { data: null, savedAt: 0 }).then(loadWithRetry);
    return _loading;
  };

  _loading = loadWithRetry();
})();
