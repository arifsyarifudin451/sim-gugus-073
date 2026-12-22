/* inti.js — klien API, cache instan, sesi, dan router (pola gas-scale-turbo2).
   Prinsip: satu klik paling banyak satu perjalanan jaringan; kembali ke menu yang pernah dibuka = nol. */
(function (W) {
  'use strict';
  var CFG = W.KONFIG || {}, VERSI = '1.0.0';
  var DEMO = !CFG.GAS_URL || !/^https?:\/\//.test(CFG.GAS_URL);
  function $(s, e) { return (e || document).querySelector(s); }
  function $$(s, e) { return Array.prototype.slice.call((e || document).querySelectorAll(s)); }
  function esc(s) { return String(s === null || s === undefined ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function debounce(fn, ms) { var t; return function () { var a = arguments, s = this; clearTimeout(t); t = setTimeout(function () { fn.apply(s, a); }, ms); }; }
  function jeda(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 10); }
  function hashData(d) { var s = JSON.stringify(d) || '', h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return h; }
  var ss = { get: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) { } }, del: function (k) { try { sessionStorage.removeItem(k); } catch (e) { } } };
  var ls = { get: function (k) { try { return localStorage.getItem('g073_' + k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem('g073_' + k, v); } catch (e) { } }, del: function (k) { try { localStorage.removeItem('g073_' + k); } catch (e) { } } };

  /* ------------------------------------------------------------ bilah kemajuan */
  var Muat = { n: 0, mulai: function () { this.n++; var b = $('#bilah'); if (b) b.classList.add('jalan'); }, selesai: function () { this.n = Math.max(0, this.n - 1); if (!this.n) { var b = $('#bilah'); if (b) b.classList.remove('jalan'); } } };

  /* ------------------------------------------------------------ KLIEN API */
  function ApiError(code, message, fields) { this.code = code || 'SERVER'; this.message = message || 'Terjadi kesalahan.'; this.fields = fields || null; }
  ApiError.prototype = Object.create(Error.prototype);
  /* Aksi baca: aman digabung (batch) dan diulang otomatis. Selain ini dianggap aksi tulis. */
  var BACA = {}; ('publik.info publik.verifikasi publik.rekrutInfo auth.boot auth.keluar pengaturan.get rahasia.status log.list akses.get sekolah.list anggota.list program.list kegiatan.list kegiatan.detail kegiatan.layar presensi.cek presensi.ttd ' +
    'berkas.ambil berkas.thumb surat.list surat.detail surat.siap kas.data materi.list galeri.list dash.data laporan.data scan.index scan.rekap kuis.saya kuis.list kuis.hasil rekrut.data tpl.list doc.data notif.data notif.status notif.kuras crm.list migrasi.pindai sistem.segarkan').split(' ').forEach(function (a) { BACA[a] = 1; });
  var API = {
    token: '', putus: false, lastMs: 0, log: [],
    panggil: function (action, payload, o) {
      o = o || {}; var self = this, req = { action: action, token: this.token, payload: Object.assign({}, payload) }, t0 = performance.now();
      if (o.sesudah) req.payload._sesudah = o.sesudah;
      if (!BACA[action] && action !== 'batch') req.rid = o.rid || uid();                      // aman diulang: server mengenali permintaan yang sama
      if (!o.diam) Muat.mulai();
      return this._kirim(req, o, 0).then(function (res) {
        if (!o.diam) Muat.selesai();
        self.lastMs = res.ms; self.log.push({ aksi: action, total: Math.round(performance.now() - t0), server: res.ms, cache: !!res.cached }); if (self.log.length > 100) self.log.shift();
        if (res.nq > 0) kurasNotif();
        if (!res.ok) { var er = res.error || {}; if (er.code === 'AUTH_REQUIRED') Sesi.berakhir(er.message); throw new ApiError(er.code, er.message, er.fields); }
        if (!BACA[action] && action !== 'batch') Data.setelahTulis(o.sesudah, res.sesudah);
        return o.lengkap ? res : res.data;
      }, function (err) { if (!o.diam) Muat.selesai(); throw err instanceof ApiError ? err : new ApiError('JARINGAN', (err && err.message) || 'Koneksi gagal.'); });
    },
    _kirim: function (req, o, coba) {
      var self = this;
      var ulangi = function (ms) { return jeda(ms * (coba + 1) + Math.random() * 500).then(function () { return self._kirim(req, o, coba + 1); }); };   // jeda acak
      var p = DEMO ? W.DEMO.kirim(req) : (function () {
        var ctrl = W.AbortController ? new AbortController() : null, batas = setTimeout(function () { if (ctrl) ctrl.abort(); }, o.batasMs || 60000);
        return fetch(CFG.GAS_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(req), redirect: 'follow', signal: ctrl ? ctrl.signal : undefined })
          .then(function (r) { clearTimeout(batas); if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); }, function (e) { clearTimeout(batas); throw e; })
          .then(function (t) { try { return JSON.parse(t); } catch (e) { throw new Error('Balasan server tidak dikenali. Periksa alamat /exec dan akses "Siapa saja".'); } });
      })();
      return p.then(function (res) {
        if (self.putus) { self.putus = false; tandaKoneksi(); }
        if (!res.ok && res.error && res.error.code === 'SERVER_BUSY' && coba < 4) return ulangi(700);
        return res;
      }, function (err) {
        if (coba < 2) return ulangi(700);
        self.putus = true; tandaKoneksi();
        throw new ApiError('JARINGAN', err && err.name === 'AbortError' ? 'Server terlalu lama merespons. Coba lagi.' : navigator.onLine === false ? 'Anda sedang offline. Periksa koneksi internet.' : (err && /server/.test(err.message) ? err.message : 'Tidak dapat terhubung ke server. Coba lagi.'));
      });
    },
    hangatkan: function () { if (DEMO) return; var t = +ss.get('hangat') || 0; if (Date.now() - t < 240000) return; ss.set('hangat', Date.now()); fetch(CFG.GAS_URL + '?w=1', { mode: 'no-cors' }).catch(function () { }); }
  };
  var kurasNotif = debounce(function () { API.panggil('notif.kuras', {}, { diam: true }).catch(function () { }); }, 800);
  function tandaKoneksi() { document.documentElement.classList.toggle('luring', API.putus || navigator.onLine === false); }
  W.addEventListener('online', function () { API.putus = false; tandaKoneksi(); }); W.addEventListener('offline', tandaKoneksi);

  /* ------------------------------------------------------------ LAPISAN DATA: tampil dari cache dulu, segarkan di latar */
  var Data = {
    c: {}, inflight: {}, epoch: 0, dipakai: {}, antre: null, SEGAR: 30000,
    kunci: function (a, p) { return a + '|' + JSON.stringify(p || {}); },
    intip: function (a, p) { var e = this.c[this.kunci(a, p)]; return e && !e.tulis ? e : null; },
    ambil: function (a, p, o) {
      o = o || {}; var k = this.kunci(a, p), e = this.c[k]; this.dipakai[k] = 1;
      if (e && !o.paksa && !e.tulis) { if (e.basi || Date.now() - e.t > (o.ttl === undefined ? this.SEGAR : o.ttl)) this._jaringan(a, p, k, true); return Promise.resolve(e.d); }
      return this._jaringan(a, p, k, false);
    },
    _jaringan: function (a, p, k, latar) {
      var self = this, ep = this.epoch; if (this.inflight[k]) return this.inflight[k];
      var pr = this._antre(a, p, latar).then(function (d) {
        delete self.inflight[k]; if (ep !== self.epoch && latar) return d;                    // hasil sebelum menyimpan: buang
        var lama = self.c[k], h = hashData(d); self.c[k] = { d: d, t: Date.now(), h: h }; self.simpanSesi();
        if (latar && lama && lama.h !== h && self.dipakai[k]) Router.segarkanDiam(); return d;
      }, function (er) { delete self.inflight[k]; if (latar) return null; throw er; });
      this.inflight[k] = pr; return pr;
    },
    _antre: function (a, p, diam) { var self = this; return new Promise(function (ok, gagal) { if (!self.antre) { self.antre = []; setTimeout(function () { self._kirimAntre(); }, 0); } self.antre.push({ a: a, p: p, ok: ok, gagal: gagal, diam: diam }); }); },
    _kirimAntre: function () {                                                                 // semua baca pada saat yang sama → satu permintaan
      var q = this.antre; this.antre = null;
      while (q && q.length) {
        var paket = q.splice(0, 10); if (paket.length === 1) { var j = paket[0]; API.panggil(j.a, j.p, { diam: j.diam }).then(j.ok, j.gagal); continue; }
        (function (paket) {
          API.panggil('batch', { calls: paket.map(function (j) { return { action: j.a, payload: j.p }; }) }, { diam: paket.every(function (j) { return j.diam; }) }).then(function (hasil) {
            paket.forEach(function (j, i) { var r = hasil[i] || {}; if (r.ok) j.ok(r.data); else { var e = r.error || {}; if (e.code === 'AUTH_REQUIRED') Sesi.berakhir(e.message); j.gagal(new ApiError(e.code, e.message)); } });
          }, function (er) { paket.forEach(function (j) { j.gagal(er); }); });
        })(paket);
      }
    },
    setelahTulis: function (minta, hasil) { this.epoch++; var c = this.c, self = this; Object.keys(c).forEach(function (k) { c[k].basi = true; c[k].tulis = true; }); (hasil || []).forEach(function (r, i) { var q = minta && minta[i]; if (r && r.ok && q) self.c[self.kunci(q[0], q[1])] = { d: r.data, t: Date.now(), h: hashData(r.data) }; }); this.simpanSesi(); this.segarkanSisa(); },
    /** Sesudah menyimpan, data menu lain wajib diambil baru. Ambil sekaligus di latar (paling banyak dua panggilan) supaya menu berikutnya tetap terbuka seketika. */
    segarkanSisa: debounce(function () { if (!API.token || document.hidden) return; var c = Data.c; Object.keys(c).filter(function (k) { return c[k].tulis && !/^(berkas|presensi\.ttd|scan|kegiatan\.layar|laporan)/.test(k); }).sort(function (a, b) { return c[b].t - c[a].t; }).slice(0, 20).forEach(function (k) { var i = k.indexOf('|'); if (!Data.inflight[k]) Data._jaringan(k.slice(0, i), JSON.parse(k.slice(i + 1)), k, true); }); }, 900),
    hapusSemua: function () { this.c = {}; this.inflight = {}; this.dipakai = {}; this.epoch++; ss.del('swr_' + Sesi.uid); },
    prefetch: function (daftar, segera) { var self = this, f = function () { daftar.forEach(function (x) { var k = self.kunci(x[0], x[1]), e = self.c[k]; if ((!e || e.tulis) && !self.inflight[k]) self._jaringan(x[0], x[1] || {}, k, true); }); }; if (segera) f(); else if (W.requestIdleCallback) requestIdleCallback(f, { timeout: 2500 }); else setTimeout(f, 900); },
    simpanSesi: debounce(function () { try { var o = {}; Object.keys(Data.c).filter(function (k) { return !/^(berkas|presensi\.ttd)/.test(k) && !Data.c[k].tulis; }).sort(function (a, b) { return Data.c[b].t - Data.c[a].t; }).slice(0, 25).forEach(function (k) { o[k] = Data.c[k]; }); ss.set('swr_' + Sesi.uid, JSON.stringify(o)); } catch (e) { } }, 1200),
    pulihkanSesi: function () { try { var o = JSON.parse(ss.get('swr_' + Sesi.uid) || '{}'); Object.keys(o).forEach(function (k) { o[k].basi = true; Data.c[k] = o[k]; }); } catch (e) { } }
  };
  function Q(a, p, o) { return Data.ambil(a, p, o); }
  function T(a, p, o) { return API.panggil(a, p, o); }

  /* ------------------------------------------------------------ SESI */
  var Sesi = {
    uid: '', me: null, boot: null, wajibGanti: false,
    muat: function () { try { var raw = ss.get('sesi') || ls.get('sesi'), s = raw && JSON.parse(raw); if (s && s.x > Date.now()) { API.token = s.t; this.uid = s.u; this.wajibGanti = !!s.g; return true; } } catch (e) { } this.buang(); return false; },
    simpan: function (token, uid, ganti, ingat) { API.token = token; this.uid = uid; this.wajibGanti = !!ganti; var s = JSON.stringify({ t: token, u: uid, g: ganti ? 1 : 0, x: Date.now() + 6 * 3600e3 - 60000 }); ss.set('sesi', s); if (ingat === undefined) ingat = !!ls.get('sesi'); if (ingat) ls.set('sesi', s); else ls.del('sesi'); },
    buang: function () { ss.del('sesi'); ls.del('sesi'); ss.del('boot_' + this.uid); if (this.uid) Data.hapusSemua(); API.token = ''; this.uid = ''; this.me = null; this.boot = null; this.wajibGanti = false; },
    terapkan: function (b) { this.boot = b; this.me = b.me; ss.set('boot_' + this.uid, JSON.stringify(b)); if (!Periode.ta) { Periode.ta = ss.get('ta') || b.set.TAHUN_AJARAN; Periode.smt = ss.get('smt') || b.set.SEMESTER; } if (b.tahun.indexOf(Periode.ta) === -1) Periode.ta = b.set.TAHUN_AJARAN; },
    tersimpan: function () { try { return JSON.parse(ss.get('boot_' + this.uid)); } catch (e) { return null; } },
    berakhir: function (pesan) { if (!API.token) return; this.buang(); Router.tujuan = location.hash; if (W.UI) { UI.tutupSemua(); UI.toast(pesan || 'Sesi berakhir. Silakan masuk lagi.', 'info'); } Router.pergi('masuk'); },
    keluar: function () { var t = API.token; if (t) API.panggil('auth.keluar', {}, { diam: true }).catch(function () { }); setTimeout(function () { Sesi.buang(); Router.tujuan = ''; Router.HST = {}; Router.pergi('masuk'); }, 0); }
  };
  var Periode = { ta: '', smt: '', atur: function (ta, smt) { this.ta = ta; this.smt = smt; ss.set('ta', ta); ss.set('smt', smt); Router.segar(); }, p: function () { return { ta: this.ta, smt: this.smt }; } };
  function set(k, def) { return (Sesi.boot && Sesi.boot.set[k]) || def || ''; }
  function boleh(fitur, mode) { var lv = Sesi.boot && Sesi.boot.akses[fitur]; return mode === 'u' ? lv === 'u' : lv === 'u' || lv === 'l'; }
  function namaSekolah(npsn) { var s = Sesi.boot && Sesi.boot.sekolah.filter(function (x) { return x.npsn === npsn; })[0]; return s ? s.nama : npsn ? 'NPSN ' + npsn : '–'; }

  /* ------------------------------------------------------------ ROUTER */
  var Hal = {};
  function halaman(id, d) { Hal[id] = d; }
  var Router = {
    seq: 0, ctx: null, HST: {}, tujuan: '',
    baca: function () { var h = location.hash.replace(/^#\/?/, ''), i = h.indexOf('?'), q = {}; if (i > -1) new URLSearchParams(h.slice(i + 1)).forEach(function (v, k) { q[k] = v; }); return { id: (i > -1 ? h.slice(0, i) : h) || 'ringkasan', q: q }; },
    alamat: function (id, q) { var s = new URLSearchParams(q || {}).toString(); return '#/' + id + (s ? '?' + s : ''); },
    pergi: function (id, q, ganti) { var a = this.alamat(id, q); if (location.hash === a) return this.tampilkan(); if (ganti) { history.replaceState(null, '', a); this.tampilkan(); } else location.hash = a; },
    daftarMuat: function (ctx) { var h = Hal[ctx.id]; return h && h.muat ? h.muat(ctx.q, ctx.st) : []; },
    /** Data yang sedang dipakai layar ini; dikirim bersama aksi simpan agar layar langsung terbarui tanpa panggilan kedua. */
    aktif: function () { return this.ctx && API.token ? this.daftarMuat(this.ctx).concat([['auth.boot', {}]]).slice(0, 8) : []; },
    tampilkan: function (o) {
      o = o || {}; var r = this.baca(), h = Hal[r.id];
      if (!h) { return this.pergi('ringkasan', {}, true); }
      if (!h.publik) {
        if (!API.token) { if (r.id !== 'masuk') this.tujuan = location.hash; return this.pergi('masuk', {}, true); }
        if (Sesi.wajibGanti && r.id !== 'masuk') return this.pergi('masuk', {}, true);
        if (!Sesi.boot) return App.muatBoot();
        if (h.izin && !h.izin()) { UI.toast('Menu itu tidak tersedia untuk peran Anda.', 'info'); return this.pergi('ringkasan', {}, true); }
      } else if (r.id === 'masuk' && API.token && !Sesi.wajibGanti) return this.pergi('ringkasan', {}, true);
      var seq = ++this.seq, lama = this.ctx, sama = lama && lama.id === r.id && !o.baru, self = this;
      if (lama && !sama && Hal[lama.id].lepas) Hal[lama.id].lepas(lama);
      var ctx = { id: r.id, q: r.q, st: this.HST[r.id] = this.HST[r.id] || {}, basi: function () { return seq !== self.seq; }, el: null };
      this.ctx = ctx; if (!sama) Data.dipakai = {};
      App.kerangka(h, r.id); ctx.el = $('#isi');
      var daftar = this.daftarMuat(ctx), ada = daftar.map(function (x) { return Data.intip(x[0], x[1]); });
      var gambar = function (data) { if (ctx.basi()) return; self.gambar(ctx, data, !sama || o.gulir); };
      if (ada.every(Boolean)) { gambar(ada.map(function (e) { return e.d; })); daftar.forEach(function (x) { Q(x[0], x[1]).catch(function () { }); }); return Promise.resolve(); }
      var tulang = setTimeout(function () { if (!ctx.basi() && !(sama && ctx.el.firstChild)) { ctx.el.innerHTML = UI.kerangka(h.kerangka); W.scrollTo(0, 0); } }, sama ? 400 : 90);
      if (sama) ctx.el.classList.add('redup');
      return Promise.all(daftar.map(function (x) { return Q(x[0], x[1]); })).then(function (d) { clearTimeout(tulang); gambar(d); }, function (er) { clearTimeout(tulang); if (ctx.basi() || er.code === 'AUTH_REQUIRED') return; ctx.el.classList.remove('redup'); ctx.el.innerHTML = UI.galat(er); });
    },
    gambar: function (ctx, data, atas) {
      var h = Hal[ctx.id], y = W.scrollY, el = ctx.el; ctx.data = data; el.classList.remove('redup');
      try { el.innerHTML = h.gambar.apply(h, [ctx].concat(data)); } catch (e) { console.error(e); el.innerHTML = UI.galat(e); return; }
      el.dataset.hal = ctx.id; UI.setelahGambar(el, ctx); if (h.pasang) h.pasang.apply(h, [ctx].concat(data));
      if (atas) { W.scrollTo(0, 0); el.classList.remove('masuk'); void el.offsetWidth; el.classList.add('masuk'); } else W.scrollTo(0, y);
    },
    /** Gambar ulang dari cache tanpa jaringan (dipakai setelah filter atau tab berubah). */
    ulang: function () { if (this.ctx && this.ctx.data) this.gambar(this.ctx, this.ctx.data, false); },
    segar: function () { return this.tampilkan(); },
    segarkanDiam: debounce(function () { var a = document.activeElement, el = $('#isi'); if (el && el.contains(a) && /INPUT|TEXTAREA|SELECT/.test(a.tagName)) { a.addEventListener('blur', function () { Router.segarkanDiam(); }, { once: true }); return; } if (Router.ctx && Hal[Router.ctx.id] && !Hal[Router.ctx.id].diam) Router.tampilkan(); App.segarTugas(); }, 120)
  };
  W.addEventListener('hashchange', function () { if (W.UI) UI.tutupSemua(); Router.tampilkan({ baru: true, gulir: true }); });
  /* Ambil data lebih dulu saat kursor atau jari mendekati tautan menu */
  var niat = {};
  ['mouseover', 'touchstart', 'focusin'].forEach(function (ev) {
    document.addEventListener(ev, function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#/"]'); if (!a || !Sesi.boot) return; var u = a.getAttribute('href').slice(2), i = u.indexOf('?'), id = i > -1 ? u.slice(0, i) : u, h = Hal[id], q = {};
      if (!h || !h.muat || h.publik || (h.izin && !h.izin()) || Date.now() - (niat[u] || 0) < 20000) return; if (i > -1) new URLSearchParams(u.slice(i + 1)).forEach(function (v, k) { q[k] = v; });
      niat[u] = Date.now(); Data.prefetch(h.muat(q, Router.HST[id] || {}), true);
    }, { passive: true });
  });
  Object.assign(W, { VERSI: VERSI, DEMO_AKTIF: DEMO, $: $, $$: $$, esc: esc, debounce: debounce, jeda: jeda, uid: uid, ss: ss, ls: ls, API: API, Data: Data, Q: Q, T: T, Sesi: Sesi, Periode: Periode, set: set, boleh: boleh, namaSekolah: namaSekolah, Hal: Hal, halaman: halaman, Router: Router, ApiError: ApiError });
})(window);
