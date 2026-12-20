/* Pengganti google.script.run untuk hosting di luar Apps Script (GitHub Pages).
   Memanggil fungsi server lewat doPost di Api.gs. Frontend tidak perlu diubah. */
(function () {
  var TIMEOUT = 60000;
  function call(fn, args) {
    var url = String(window.SIRSA_API || "").trim();
    if (!url || /GANTI_DENGAN/.test(url))
      return Promise.reject(new Error("Alamat API belum diatur. Isi SIRSA_API di config.js."));
    var ctl = new AbortController(), t = setTimeout(function () { ctl.abort(); }, TIMEOUT);
    return fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" }, // text/plain: tanpa preflight CORS
      body: JSON.stringify({ fn: fn, args: args }),
      redirect: "follow",
      signal: ctl.signal
    }).then(function (r) { return r.text(); })
      .then(function (txt) {
        clearTimeout(t);
        var j;
        try { j = JSON.parse(txt); }
        catch (e) { throw new Error("Respons server tidak valid. Pastikan Apps Script di-deploy sebagai Web app: Execute as Me, Who has access Anyone, dan sudah New version."); }
        if (!j.ok) throw new Error(j.error || "Kesalahan server");
        return j.data;
      })
      .catch(function (e) {
        clearTimeout(t);
        if (e && e.name === "AbortError") throw new Error("Server terlalu lama merespons. Coba lagi.");
        if (e instanceof TypeError) throw new Error("Tidak bisa terhubung ke server. Periksa koneksi internet.");
        throw e;
      });
  }
  function runner(ok, bad) {
    return new Proxy({}, {
      get: function (_, name) {
        if (name === "withSuccessHandler") return function (f) { return runner(f, bad); };
        if (name === "withFailureHandler") return function (f) { return runner(ok, f); };
        if (name === "withUserObject") return function () { return runner(ok, bad); };
        return function () {
          var a = Array.prototype.slice.call(arguments);
          call(String(name), a).then(
            function (d) { if (ok) ok(d); },
            function (e) { if (bad) bad(e); else console.error(e); }
          );
        };
      }
    });
  }
  window.google = { script: { run: runner(null, null) } };
})();
