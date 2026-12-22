/* app.js — kerangka tampilan, menu, tema, login, halaman publik, dan pemasangan aplikasi di HP. */
(function (W) {
  'use strict';
  var MENU = [
    { id: 'ringkasan', l: 'Ringkasan', ikon: 'dashboard' }, { id: 'program', l: 'Program Kerja', ikon: 'assignment' }, { id: 'kegiatan', l: 'Kegiatan dan Presensi', ikon: 'event_available' }, { id: 'surat', l: 'Surat dan Arsip', ikon: 'folder_open' }, { id: 'kas', l: 'Kas Gugus', ikon: 'account_balance_wallet' }, { id: 'materi', l: 'Bank Materi', ikon: 'library_books' }, { id: 'galeri', l: 'Galeri dan Berita', ikon: 'photo_library' }, { id: 'anggota', l: 'Sekolah dan Anggota', ikon: 'groups' }, { id: 'laporan', l: 'Laporan', ikon: 'analytics' },
    { grup: 'Modul tambahan' }, { id: 'scan', l: 'Scan QR Petugas', ikon: 'qr_code_scanner' }, { id: 'kuisioner', l: 'Kuisioner', ikon: 'reviews' }, { id: 'rekrutmen', l: 'Rekrutmen Panitia', ikon: 'person_add' }, { id: 'studio', l: 'Studio Dokumen', ikon: 'workspace_premium' }, { id: 'notifikasi', l: 'Notifikasi dan Kontak', ikon: 'forward_to_inbox' }, { id: 'akses', l: 'Hak Akses', ikon: 'admin_panel_settings' }, { grup: '' }, { id: 'pengaturan', l: 'Pengaturan', ikon: 'settings' }
  ];
  function bolehMenu(m) { var h = Hal[m.id]; return h && (!h.izin || h.izin()); }
  function menuTampil() { var out = [], g = null; MENU.forEach(function (m) { if (m.grup !== undefined) { g = m; return; } if (!bolehMenu(m)) return; if (g) { if (g.grup) out.push(g); g = null; } out.push(m); }); return out; }
  function logo() { var id = set('ID_LOGO'); return id && Sesi.me ? '<img data-thumb="' + esc(id) + '" alt="">' : ik('school', 'f'); }
  function merek() { return '<a class="merek" href="#/ringkasan"><span class="lg">' + logo() + '</span><span><b>SIM-GUGUS 073</b><small>Komunitas Belajar</small></span></a>'; }
  function tombolTema() { var g = document.documentElement.dataset.tema === 'gelap'; return ik(g ? 'light_mode' : 'dark_mode'); }
  function nTugas() { return ((Sesi.boot && Sesi.boot.tugas) || []).reduce(function (s, t) { return s + t.n; }, 0); }
  function pitaDemo() {
    if (!DEMO_AKTIF) return ''; var d = W.DEMO && W.DEMO.akun();
    return '<div id="demo">' + ik('science') + '<span><b>Mode demo.</b><span class="pj"> Data contoh, tersimpan sementara di browser ini.</span></span>' + (d ? '<label>Lihat sebagai <select data-ubah="demoPeran" aria-label="Pilih peran demo">' + UI.opsi(d.map(function (a) { return [a.id, a.l]; }), Sesi.uid) + '</select></label>' : '') + '</div>';
  }
  var App = {
    tampil: '',
    /** Pasang sidebar, header, dan navigasi bawah satu kali; setelah itu hanya bagian yang berubah yang disentuh. */
    kerangka: function (h, id) {
      if (h.publik) { this.tampil = 'publik'; $('#app').innerHTML = '<div id="isi" class="lepas"></div>'; $('#isi').style.cssText = 'padding:0;max-width:none;gap:0'; document.title = (h.judul || '') + ' · SIM-GUGUS 073'; return; }
      if (this.tampil !== 'dalam') {
        this.tampil = 'dalam'; $('#app').innerHTML = '<aside id="sisi"></aside><div id="utama">' + pitaDemo() + '<header id="atas"></header><main id="isi"></main><footer id="kaki"></footer><div id="ombak" aria-hidden="true"><svg viewBox="0 0 1440 150" preserveAspectRatio="none"><path d="M0 70C240 20 420 30 700 80S1200 110 1440 40V150H0Z"/><path d="M0 110C260 70 520 80 780 115S1240 130 1440 90V150H0Z"/></svg></div></div><nav id="bawah" aria-label="Navigasi bawah"></nav>';
        this.gambarSisi();
      }
      var me = Sesi.me, dash = id === 'ringkasan';
      $('#atas').innerHTML = '<div class="judul"><h1>' + (dash ? '<span class="hanyahp">Halo, ' + esc(me.nama.split(/[ ,]/)[0]) + '</span><span class="kolapsm">Ringkasan</span>' : esc(h.judul)) + '</h1><p>' + (dash ? '<span class="hanyahp">' + esc(me.sekolah || me.jabatan) + '</span><span class="kolapsm">Kinerja Gugus 073</span>' : esc(h.sub || '')) + '</p></div><div class="alat-atas">' +
        (h.periode ? '<select class="lebar" data-ubah="gantiTa" aria-label="Tahun ajaran">' + UI.opsi(Sesi.boot.tahun.map(function (t) { return [t, 'Tahun Ajaran ' + t]; }), Periode.ta) + '</select><select class="lebar" data-ubah="gantiSmt" aria-label="Semester">' + UI.opsi([['Ganjil', 'Semester Ganjil'], ['Genap', 'Semester Genap'], ['Semua', 'Satu tahun']], Periode.smt) + '</select>' : '') +
        '<button class="btn ikon lebar" data-a="cetakLayar" aria-label="Cetak halaman" title="Cetak halaman">' + ik('print') + '</button><button class="btn ikon lebar" data-a="gantiTema" aria-label="Ganti mode terang atau gelap" title="Mode terang atau gelap">' + tombolTema() + '</button><button class="btn ikon lonceng" data-a="bukaTugas" aria-label="Tugas Anda" title="Tugas Anda">' + ik('notifications') + (nTugas() ? '<span class="n">' + nTugas() + '</span>' : '') + '</button><button class="profil" data-a="menuProfil" aria-label="Menu profil">' + avatar(me.nama) + '</button></div>';
      $$('#menu a').forEach(function (a) { var on = a.getAttribute('href') === '#/' + (h.induk || id); a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
      var b = { ringkasan: 0, kegiatan: 1, hadir: 2, surat: 3 }[h.induk || id]; $$('#bawah > *').forEach(function (e, i) { e.classList.toggle('on', i === b); });
      document.title = h.judul + ' · SIM-GUGUS 073'; $('#kaki').innerHTML = dash ? '' : esc(set('NAMA_GUGUS'));
    },
    gambarSisi: function () {
      $('#sisi').innerHTML = merek() + '<nav id="menu" aria-label="Menu utama">' + menuTampil().map(function (m) { return m.grup ? '<h6>' + m.grup + '</h6>' : '<a href="#/' + m.id + '">' + ik(m.ikon) + '<span>' + m.l + '</span></a>'; }).join('') + '</nav><div class="piala"><i>' + ik('award_star', 'f') + '</i><span>' + esc(set('MOTTO')) + '</span></div><button class="keluar" data-a="keluar">' + ik('logout') + 'Keluar</button>';
      $('#bawah').innerHTML = '<a href="#/ringkasan">' + ik('home') + 'Beranda</a><a href="#/kegiatan">' + ik('event_available') + 'Kegiatan</a><a href="#/hadir" class="tengah"><i>' + ik('qr_code_scanner') + '</i>Presensi</a><a href="#/surat">' + ik('folder_open') + 'Arsip</a><button data-a="bukaMenu">' + ik('menu') + 'Menu</button>';
      UI.setelahGambar($('#sisi'));
    },
    segarTugas: function () { var e = Data.intip('auth.boot', {}); if (!e || !Sesi.boot) return; var beda = JSON.stringify([e.d.akses, e.d.set, e.d.me]) !== JSON.stringify([Sesi.boot.akses, Sesi.boot.set, Sesi.boot.me]); Sesi.terapkan(e.d); if (beda && App.tampil === 'dalam') App.gambarSisi(); var b = $('.lonceng'); if (b) b.innerHTML = ik('notifications') + (nTugas() ? '<span class="n">' + nTugas() + '</span>' : ''); },
    muatBoot: function () {
      var b = Sesi.tersimpan();
      if (b) { Sesi.terapkan(b); Data.pulihkanSesi(); Data.c['auth.boot|{}'] = { d: b, t: 0, h: 0, basi: true }; var p = Router.tampilkan(); Q('auth.boot', {}, { ttl: 0 }); return p; }     // muat ulang halaman tanpa menunggu server
      $('#app').innerHTML = '<div class="publik" style="background:#0B1240"><div style="text-align:center;color:#fff"><span class="putar" style="width:30px;height:30px;display:inline-block"></span><p style="margin-top:14px;font-weight:600">Menyiapkan data Anda</p></div></div>'; App.tampil = '';
      return Q('auth.boot', {}).then(function (b) { Sesi.terapkan(b); siapkanLatar(); Router.tampilkan(); }, function (er) { if (er.code === 'PIN_WAJIB') { Sesi.wajibGanti = true; return Router.pergi('masuk', {}, true); } if (er.code !== 'AUTH_REQUIRED') $('#app').innerHTML = '<div class="publik"><div class="kotak">' + UI.galat(er) + '</div></div>'; });
    }
  };
  W.App = App;
  /** Setelah layar pertama tampil, isi cache menu yang paling mungkin dibuka. */
  function siapkanLatar() {
    var kunci = function (d) { return d.reduce(function (a, id) { var h = Hal[id]; return h && h.muat && (!h.izin || h.izin()) ? a.concat(h.muat({}, {})) : a; }, []); };
    Data.prefetch(kunci(['kegiatan', 'program', 'surat', 'kas', 'materi']));
    if (boleh('kegiatan') && innerWidth > 1080) setTimeout(function () { Q('kegiatan.list', { ta: Periode.ta }).then(function (l) { var id = kegAwal(l); if (id) Data.prefetch([['kegiatan.detail', { id: id }]].concat(kunci(['anggota', 'galeri', 'kuisioner', 'studio', 'notifikasi']))); }).catch(function () { }); }, 1500);
    else setTimeout(function () { Data.prefetch(kunci(['anggota', 'galeri', 'kuisioner'])); }, 3000);
  }

  /* ------------------------------------------------------------ aksi umum */
  Object.assign(W.Aksi, {
    gantiTa: function (c, el) { Periode.atur(el.value, Periode.smt); }, gantiSmt: function (c, el) { Periode.atur(Periode.ta, el.value); },
    cetakLayar: function () { W.print(); },
    gantiTema: function () { var h = document.documentElement, g = h.dataset.tema === 'gelap' ? 'terang' : 'gelap'; h.dataset.tema = g; ls.set('tema', g); $$('[data-a=gantiTema]').forEach(function (b) { b.innerHTML = tombolTema(); }); },
    keluar: function () { konfirmasi('Keluar dari aplikasi?', 'Anda perlu memasukkan email dan PIN lagi untuk masuk.', { ya: 'Keluar' }).then(function (y) { if (y) Sesi.keluar(); }); },
    bukaTugas: function () { var t = Sesi.boot.tugas || []; modal({ judul: 'Tugas Anda', lebar: 'kecil', isi: t.length ? '<div class="jadwal">' + t.map(function (x) { return '<a href="#/' + x.ke + '" data-a="tutupModal"><span class="tglk w3">' + x.n + '</span><span><b>' + esc(x.teks.charAt(0).toUpperCase() + x.teks.slice(1)) + '</b><small>Buka halaman</small></span></a>'; }).join('') + '</div>' : kosong({ ikon: 'task_alt', judul: 'Semua beres', isi: 'Tidak ada yang menunggu tindakan Anda.' }) }); },
    menuProfil: function (c, el) { UI.menu(el, [{ l: 'Profil dan kartu QR', ikon: 'badge', fn: function () { Router.pergi('profil'); } }, { l: 'Segarkan data', ikon: 'refresh', fn: function () { Data.hapusSemua(); (boleh('pengaturan', 'u') ? T('sistem.segarkan', {}, { diam: true }).catch(function () { }) : Promise.resolve()).then(function () { Router.tampilkan(); UI.toast('Data disegarkan dari server.', 'info'); }); } }, { l: 'Ganti mode terang/gelap', ikon: 'dark_mode', fn: function () { W.Aksi.gantiTema(); } }, W.pasangPWA ? { l: 'Pasang di HP ini', ikon: 'mobile_arrow_down', fn: pasang } : null, '-', { l: 'Keluar', ikon: 'logout', bahaya: 1, fn: function () { W.Aksi.keluar(); } }]); },
    bukaMenu: function () { modal({ judul: 'Menu', isi: '<div class="grid k3" style="grid-template-columns:repeat(3,minmax(0,1fr));gap:10px">' + menuTampil().filter(function (m) { return m.id; }).concat([{ id: 'profil', l: 'Profil', ikon: 'badge' }]).map(function (m) { return '<a class="btn" style="flex-direction:column;min-height:92px;white-space:normal;text-align:center;font-size:12.5px;padding:8px" href="#/' + m.id + '">' + ik(m.ikon) + m.l + '</a>'; }).join('') + '</div>' + (h_periode() ? '<div class="form" style="grid-template-columns:1fr 1fr">' + '<div><span class="lbl">Tahun ajaran</span><select data-ubah="gantiTa">' + UI.opsi(Sesi.boot.tahun, Periode.ta) + '</select></div><div><span class="lbl">Semester</span><select data-ubah="gantiSmt">' + UI.opsi(['Ganjil', 'Genap', 'Semua'], Periode.smt) + '</select></div></div>' : '') + '<div class="baris"><button class="btn" data-a="gantiTema" style="flex:1">' + tombolTema() + '</button><button class="btn" data-a="keluar" style="flex:3">' + ik('logout') + 'Keluar</button></div>' }); },
    demoPeran: function (c, el) { W.DEMO.masuk(el.value).then(function (s) { UI.tutupSemua(); Data.hapusSemua(); Router.HST = {}; Sesi.buang(); Sesi.simpan(s.token, s.uid, false); App.tampil = ''; Router.pergi('ringkasan', {}, true); }); }
  });
  function h_periode() { var h = Router.ctx && Hal[Router.ctx.id]; return h && h.periode; }

  /* ------------------------------------------------------------ LOGIN DAN PIN */
  function pinKolom(n, l, auto) { return '<div class="kolom" data-k="' + n + '"><label for="f-' + n + '">' + l + '</label><span class="pin"><input id="f-' + n + '" name="' + n + '" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="12" autocomplete="' + auto + '" data-ketik="ketikPin"><span class="ktk" aria-hidden="true">' + '<span></span>'.repeat(6) + '</span></span><small class="salah" role="alert"></small></div>'; }
  function gambarPin(inp) { var v = inp.value = inp.value.replace(/\D/g, ''), k = inp.nextElementSibling, n = Math.max(6, Math.min(12, v.length + (v.length >= 6 && v.length < 12 ? 0 : 0))), lihat = inp.type === 'text'; k.innerHTML = ''; for (var i = 0; i < n; i++) { var s = document.createElement('span'); s.textContent = i < v.length ? (lihat ? v[i] : '•') : ''; s.className = (i < v.length ? 'isi' : '') + (i === Math.min(v.length, n - 1) ? ' kini' : ''); k.appendChild(s); } }
  halaman('masuk', {
    judul: 'Masuk', publik: true, diam: true,
    gambar: function (c) {
      var g = Sesi.wajibGanti;
      return '<div class="login"><div class="kiri"><a class="merek" style="padding:0" href="#/masuk"><span class="lg">' + ik('school', 'f') + '</span><span><b>SIM-GUGUS 073</b><small>Gugus 073 Kecamatan Sepatan Timur</small></span></a><div class="gambar"><img src="aset/masuk.webp" width="526" height="360" alt="Tiga guru berdiskusi di perpustakaan sekolah"><h2>Komunitas Belajar Terpadu</h2><p>Kelola program kerja, presensi kegiatan, arsip surat, dan laporan sekolah anggota dalam satu portal.</p></div><div class="kakik"><span>Gugus 073 Kecamatan Sepatan Timur</span><span>Versi ' + VERSI + '</span></div></div><div class="kn"><form class="kotak" data-kirim="' + (g ? 'gantiPin' : 'masuk') + '" novalidate><div class="tab" role="tablist"><button type="button" role="tab" class="' + (g ? '' : 'on') + '"' + (g ? ' data-a="batalGanti"' : '') + '>Masuk</button><button type="button" role="tab" class="' + (g ? 'on' : '') + '"' + (g ? '' : ' disabled title="Terbuka otomatis saat pertama masuk"') + '>Buat PIN Baru</button></div>' +
        (g ? '<h1>Buat PIN baru</h1><p>PIN sementara hanya untuk masuk pertama. Buat PIN 6 sampai 12 angka yang mudah Anda ingat.</p><div class="form satu">' + pinKolom('baru', 'PIN baru', 'new-password') + pinKolom('ulang', 'Ulangi PIN baru', 'new-password') + '<button class="btn utama besar" type="submit">Simpan PIN</button></div>'
          : '<h1>Selamat Datang</h1><p>Masuk ke SIM-GUGUS 073</p><div class="form satu">' + F.teks('email', 'Email', ls.get('email') || '', { tipe: 'email', ph: 'nama@sekolah.sch.id', auto: 'username', x: 'inputmode="email" autocapitalize="none" spellcheck="false"' }) + '<div style="position:relative">' + pinKolom('pin', 'PIN', 'current-password') + '<button type="button" class="btn polos kecil" data-a="lihatPin" style="position:absolute;right:-8px;top:-9px">' + ik('visibility') + 'Tampilkan</button></div>' + F.cek('ingat', 'Tetap masuk di perangkat ini sampai 6 jam', !!ls.get('email')) + '<button class="btn utama besar" type="submit">Masuk' + ik('arrow_forward') + '</button></div><p class="kecilt" style="text-align:center;margin:18px 0 0">Lupa PIN? Hubungi Sekretaris Gugus.</p>') +
        (DEMO_AKTIF && !g ? '<div class="info" style="margin-top:16px;display:block"><b>Mode demo.</b> Pilih peran untuk mencoba tanpa PIN:<select data-ubah="demoPeran" style="margin-top:8px" aria-label="Pilih peran demo">' + UI.opsi((W.DEMO ? W.DEMO.akun() : []).map(function (a) { return [a.id, a.l]; }), '', 'Pilih peran') + '</select></div>' : '') + '</form></div></div>';
    },
    pasang: function (c) { $$('.pin input').forEach(gambarPin); API.hangatkan(); var e = $('#f-email'); if (matchMedia('(pointer:fine)').matches) { var f = Sesi.wajibGanti ? $('#f-baru') : e && e.value ? $('#f-pin') : e; if (f) f.focus(); } },
    aksi: {
      ketikPin: function (c, el) { gambarPin(el); }, lihatPin: function (c, el) { var i = $('#f-pin'), l = i.type === 'password'; i.type = l ? 'text' : 'password'; el.innerHTML = ik(l ? 'visibility_off' : 'visibility') + (l ? 'Sembunyikan' : 'Tampilkan'); gambarPin(i); i.focus(); },
      batalGanti: function () { Sesi.buang(); Router.tampilkan(); },
      masuk: function (c, form) {
        var v = UI.ambil(form), b = $('[type=submit]', form); if (b.disabled) return; if (!v.email) return UI.salahkan(form, { email: 1 }, 'Email wajib diisi.'); if (v.pin.length < 6) return UI.salahkan(form, { pin: 1 }, 'PIN minimal 6 angka.');
        var asli = b.innerHTML; b.disabled = true; b.innerHTML = '<span class="putar"></span>Memeriksa'; Data.hapusSemua();
        var tuju = tujuanAwal(), h = Hal[tuju.id], muat = h && h.muat && tuju.id !== 'ringkasan' ? h.muat(tuju.q, {}) : [['dash.data', {}]];
        T('auth.login', { email: v.email, pin: v.pin }, { lengkap: true, sesudah: [['auth.boot', {}]].concat(muat) }).then(function (res) {   // login sampai halaman pertama = satu panggilan
          Sesi.simpan(res.data.token, res.data.uid, res.data.wajibGanti, v.ingat); if (v.ingat) ls.set('email', v.email); else ls.del('email');
          var boot = res.sesudah && res.sesudah[0]; if (res.data.wajibGanti) return Router.tampilkan(); if (boot && boot.ok) { Sesi.terapkan(boot.data); isiDash(res.sesudah[1]); siapkanLatar(); } buka();
        }, function (er) { b.disabled = false; b.innerHTML = asli; if (!UI.salahkan(form, er.fields, er.message)) UI.toast(er.message, 'gagal'); var p = $('#f-pin'); p.value = ''; gambarPin(p); });
      },
      gantiPin: function (c, form) {
        var v = UI.ambil(form), b = $('[type=submit]', form); if (b.disabled) return; if (v.baru.length < 6) return UI.salahkan(form, { baru: 1 }, 'PIN minimal 6 angka.'); if (v.baru !== v.ulang) return UI.salahkan(form, { ulang: 1 }, 'PIN tidak sama. Ketik ulang.');
        b.disabled = true; b.innerHTML = '<span class="putar"></span>Menyimpan';
        T('auth.gantiPin', { baru: v.baru }, { lengkap: true, sesudah: [['auth.boot', {}], ['dash.data', {}]] }).then(function (res) { Sesi.simpan(res.data.token, Sesi.uid, false); var bt = res.sesudah && res.sesudah[0]; if (bt && bt.ok) { Sesi.terapkan(bt.data); isiDash(res.sesudah[1]); siapkanLatar(); } UI.toast('PIN baru tersimpan.'); buka(); }, function (er) { b.disabled = false; b.textContent = 'Simpan PIN'; if (!UI.salahkan(form, er.fields && { baru: 1 }, er.message)) UI.toast(er.message, 'gagal'); });
      }
    }
  });
  /* dash.data diminta tanpa periode saat login (server memakai periode berjalan); simpan dengan kunci yang dipakai halaman */
  function isiDash(r) { if (r && r.ok && r.data && r.data.kartu !== undefined || r && r.ok && r.data && r.data.ringkas) Data.c[Data.kunci('dash.data', Periode.p())] = { d: r.data, t: Date.now(), h: 0 }; }
  function tujuanAwal() { var t = String(Router.tujuan || '').replace(/^#\/?/, ''), i = t.indexOf('?'), q = {}; if (i > -1) new URLSearchParams(t.slice(i + 1)).forEach(function (v, k) { q[k] = v; }); var id = i > -1 ? t.slice(0, i) : t; return Hal[id] && !Hal[id].publik ? { id: id, q: q } : { id: 'ringkasan', q: {} }; }
  function buka() { var t = tujuanAwal(); Router.tujuan = ''; App.tampil = ''; Router.pergi(t.id, t.q, true); }

  /* ------------------------------------------------------------ VERIFIKASI DOKUMEN PUBLIK */
  function kepalaPublik(sub) { return '<div class="merek"><span class="lg">' + ik('school', 'f') + '</span><span><b>SIM-GUGUS 073</b><small>' + (sub || 'Komunitas Belajar') + '</small></span></div>'; }
  halaman('verifikasi', {
    judul: 'Verifikasi Dokumen', publik: true, muat: function (q) { return q.d ? [['publik.verifikasi', { d: q.d }]] : []; },
    gambar: function (c, d) {
      var isi;
      if (!c.q.d) isi = '<h1 style="font-size:22px;text-align:center">Verifikasi Dokumen</h1><p class="teks" style="text-align:center;margin:8px 0 16px">Ketik kode verifikasi yang tertera di bawah QR dokumen.</p><form class="form satu" data-kirim="cariKode">' + F.teks('d', 'Kode verifikasi', '', { x: 'autocapitalize="characters"' }) + '<button class="btn utama besar">Periksa</button></form>';
      else if (!d || !d.ada) isi = '<div class="segel x">' + ik('gpp_bad') + '</div><h1 style="font-size:24px;text-align:center;color:#B91C1C">Dokumen Tidak Ditemukan</h1><p class="teks" style="text-align:center">Kode ini tidak tercatat di arsip resmi. Periksa kembali atau hubungi pengurus gugus.</p>';
      else { var batal = d.status !== 'Terbit'; isi = '<div style="text-align:center"><span class="pil biru" style="background:#E3E9FF;color:#1E40AF">Verifikasi dokumen resmi</span></div><div class="segel ' + (batal ? 'x' : '') + '">' + ik(batal ? 'gpp_bad' : 'verified_user') + '</div><h1 style="font-size:25px;text-align:center;color:' + (batal ? '#B91C1C' : '#166534') + '">' + (batal ? 'Dokumen Dibatalkan' : 'Dokumen Terverifikasi') + '</h1><p class="teks" style="text-align:center;margin:6px 0 18px">' + (batal ? 'Dokumen ini pernah terbit tetapi sudah tidak berlaku.' : 'Dokumen ini sah dan tercatat dalam arsip resmi Gugus 073.') + '</p><dl class="data" style="color:#1E293B"><dt>Jenis</dt><dd>' + esc(d.jenis) + '</dd><dt>Nomor</dt><dd>' + esc(d.nomor) + '</dd><dt>Judul</dt><dd>' + esc(d.judul) + '</dd><dt>Tanggal</dt><dd>' + tgl(d.tgl, 'panjang') + '</dd><dt>Status</dt><dd><span class="pil" style="background:' + (batal ? '#FEE2E2;color:#B91C1C' : '#DCFCE7;color:#166534') + '">' + esc(d.status) + '</span></dd></dl>'; }
      return '<div class="publik"><div class="kotak"><div class="dalam">' + kepalaPublik() + isi + '</div><div class="kakik">Dipindai melalui sistem SIM-GUGUS 073 Sepatan Timur</div></div></div>';
    }, aksi: { cariKode: function (c, f) { var k = UI.ambil(f).d; if (k) Router.pergi('verifikasi', { d: k.trim() }); } }
  });
  /* ------------------------------------------------------------ FORMULIR PENDAFTARAN PANITIA PUBLIK */
  var DRAF = 'daftar_';
  halaman('daftar', {
    judul: 'Pendaftaran Panitia', publik: true, muat: function (q) { return q.k ? [['publik.rekrutInfo', { k: q.k }]] : []; },
    gambar: function (c, d) {
      var isi, v = {}; try { v = JSON.parse(ls.get(DRAF + c.q.k) || '{}'); } catch (e) { }
      if (!d) isi = kosong({ ikon: 'link_off', judul: 'Tautan tidak lengkap', isi: 'Minta tautan pendaftaran yang benar kepada panitia.' });
      else if (c.st.selesai) isi = '<div class="segel">' + ik('check_circle') + '</div><h1 style="font-size:24px;text-align:center">Pendaftaran terkirim</h1><p class="teks" style="text-align:center;margin:8px 0 18px">Terima kasih, ' + esc(c.st.selesai) + '. Panitia akan menghubungi Anda lewat WhatsApp atau email.</p><button class="btn penuh" data-a="lagi">Daftarkan orang lain</button>';
      else if (!d.buka) isi = '<h1 style="font-size:22px;text-align:center">' + esc(d.judul) + '</h1>' + kosong({ ikon: 'event_busy', judul: 'Pendaftaran sedang ditutup', isi: 'Hubungi pengurus gugus bila Anda ingin menjadi panitia.' });
      else isi = '<h1 style="font-size:22px">Daftar Panitia</h1><p class="tebal" style="font-size:16px;margin-top:2px">' + esc(d.judul) + '</p><p class="teks" style="color:#475569;margin:4px 0 14px">' + esc(d.hari) + ', ' + esc(d.jam) + '<br>' + esc(d.lokasi) + '</p>' + (d.info ? '<div class="info" style="margin-bottom:14px;white-space:pre-wrap">' + esc(d.info) + '</div>' : '') + '<form class="form satu" data-kirim="kirimDaftar" data-ketik="draf">' + F.teks('nama', 'Nama lengkap', v.nama, { wajib: 1, auto: 'name' }) + F.teks('hp', 'Nomor WhatsApp', v.hp, { wajib: 1, tipe: 'tel', ph: '08…', auto: 'tel' }) + F.teks('email', 'Email', v.email, { wajib: 1, tipe: 'email', auto: 'email', ket: 'Dipakai untuk masuk ke aplikasi bila diterima.' }) + F.teks('identitas', 'NIP atau NUPTK', v.identitas, { ket: 'Boleh dikosongkan.', x: 'inputmode="numeric"' }) + F.pilih('npsn', 'Asal sekolah', v.npsn, d.sekolah.concat([['lain', 'Sekolah lain']]), { wajib: 1, kosong: 'Pilih sekolah' }) + F.teks('asal', 'Nama sekolah lain', v.asal, { ket: 'Isi bila memilih Sekolah lain.' }) + F.pilih('divisi1', 'Divisi pilihan 1', v.divisi1, d.divisi, { wajib: 1, kosong: 'Pilih divisi' }) + F.pilih('divisi2', 'Divisi pilihan 2', v.divisi2, d.divisi, { kosong: 'Tidak ada' }) + F.berkas('foto', 'Foto diri', { terima: 'image/jpeg,image/png', foto: 640, ket: 'Boleh dikosongkan. Dipakai untuk kartu panitia.' }) + '<div style="position:absolute;left:-9999px" aria-hidden="true"><input name="situs" tabindex="-1" autocomplete="off"></div>' + F.cek('setuju', 'Data yang saya isi benar dan boleh dipakai untuk keperluan kepanitiaan kegiatan ini.', false) + '<button class="btn utama besar">Kirim pendaftaran</button></form>';
      return '<div class="publik"><div class="kotak"><div class="dalam">' + kepalaPublik('Komunitas Belajar Gugus 073') + isi + '</div></div></div>';
    },
    aksi: {
      draf: function (c, f) { var v = UI.ambil(f); delete v.setuju; delete v.situs; ls.set(DRAF + c.q.k, JSON.stringify(v)); }, lagi: function (c) { c.st.selesai = ''; Router.ulang(); },
      kirimDaftar: function (c, f) { var v = UI.ambil(f), b = $('.besar', f), ft = UI.berkasDari(f, 'foto')[0]; if (b.disabled) return; b.disabled = true; (ft ? UI.siapkanBerkas(ft, { foto: 640 }) : Promise.resolve(null)).then(function (x) { b.disabled = false; return simpan('publik.rekrutDaftar', Object.assign(v, { k: c.q.k, foto: x ? x.base64 : '' }), { tombol: b, wadah: f, proses: 'Mengirim', sesudah: [], segar: false }); }).then(function (r) { if (r) { ls.del(DRAF + c.q.k); c.st.selesai = r.nama; Router.ulang(); W.scrollTo(0, 0); } }).catch(function (e) { b.disabled = false; UI.toast(e.message, 'gagal'); }); }
    }
  });

  /* ------------------------------------------------------------ PASANG DI HP (PWA) */
  W.pasangPWA = /iPhone|iPad/.test(navigator.userAgent) && !navigator.standalone ? 'ios' : null;
  W.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); W.pasangPWA = e; }); W.addEventListener('appinstalled', function () { W.pasangPWA = null; UI.toast('Aplikasi terpasang di layar utama.'); });
  function pasang() { if (W.pasangPWA === 'ios') return modal({ judul: 'Pasang di iPhone', lebar: 'kecil', isi: '<ol class="teks" style="padding-left:20px"><li>Buka alamat ini di Safari.</li><li>Tekan tombol Bagikan.</li><li>Pilih <b>Tambahkan ke Layar Utama</b>, lalu <b>Tambah</b>.</li></ol>' }); if (W.pasangPWA) { W.pasangPWA.prompt(); W.pasangPWA.userChoice.then(function () { W.pasangPWA = null; }); } }
  W.Aksi.pasangPWA = pasang;
  if ('serviceWorker' in navigator && location.protocol === 'https:' && !W.TANPA_SW) W.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () { }); });

  /* ------------------------------------------------------------ MULAI */
  function mulai() { document.body.insertAdjacentHTML('afterbegin', W.IKON); if (!location.hash) history.replaceState(null, '', '#/ringkasan'); if (Sesi.muat()) { Router.tampilkan(); } else { API.hangatkan(); Router.tampilkan(); } }
  if (DEMO_AKTIF) { var s1 = document.createElement('script'); s1.src = 'js/demo.js?v=' + VERSI; s1.onload = mulai; if (W.DEMO) mulai(); else document.head.appendChild(s1); } else mulai();
})(window);
