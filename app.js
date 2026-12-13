(function () {
    'use strict';

    var KEYS = {
        USERS: 'laporrt_users_v1',
        REPORTS: 'laporrt_reports_v1',
        SESSION: 'laporrt_session_v1',
        FLASH: 'laporrt_flash_v1'
    };

    var DEFAULT_USERS = [
        {
            id: 1,
            role: 'warga',
            nama: 'Dina Pratiwi',
            email: 'dina@warga.rt006.id',
            telp: '08571254326',
            username: 'dina',
            password: '123456'
        },
        {
            id: 2,
            role: 'pengurus',
            nama: 'Budi Santoso',
            email: 'ketua@rt006.id',
            telp: '081298765432',
            username: 'pengurus',
            password: '123456',
            jabatan: 'Ketua RT'
        }
    ];

    var DEFAULT_REPORTS = [
        {
            id: 3,
            kode: 'LPR-003',
            userId: 1,
            pelapor: 'Dina Pratiwi',
            telp: '08571254326',
            kategori: 'Lampu jalan rusak',
            judul: 'Lampu jalan mati di Gang Melati',
            tanggalKejadian: '2026-11-28',
            tanggalMasuk: '28 Nov 2026',
            tanggalDikirim: '28 November 2026, 08.40',
            lokasi: 'Gang Melati, depan No. 12, RT 006',
            keterangan: 'Lampu jalan di depan rumah nomor 12 tidak menyala sejak 28 November. Jalan menjadi gelap pada malam hari.',
            status: 'Sedang diproses',
            foto: 'xi-laporansaya.png'
        },
        {
            id: 2,
            kode: 'LPR-002',
            userId: 1,
            pelapor: 'Arif Hidayat',
            telp: '08546987456',
            kategori: 'Parkir sembarangan',
            judul: 'Parkir menutup akses gang',
            tanggalKejadian: '2026-11-27',
            tanggalMasuk: '27 Nov 2026',
            tanggalDikirim: '27 November 2026, 14.15',
            lokasi: 'Gang Anggrek, dekat pertigaan RT 006',
            keterangan: 'Kendaraan terparkir di bahu gang sempit sehingga akses warga dan motor terhambat.',
            status: 'Validasi',
            foto: 'xi-laporansaya.png'
        },
        {
            id: 1,
            kode: 'LPR-001',
            userId: 99,
            pelapor: 'Siti Rahma',
            telp: '081365478954',
            kategori: 'Sampah menumpuk',
            judul: 'Sampah menumpuk dekat pos RT',
            tanggalKejadian: '2026-11-24',
            tanggalMasuk: '24 Nov 2026',
            tanggalDikirim: '24 November 2026, 09.10',
            lokasi: 'Pos Ronda RT 006',
            keterangan: 'Tumpukan sampah belum terangkut selama tiga hari dan mulai menimbulkan bau tidak sedap.',
            status: 'Selesai',
            foto: 'xi-laporansaya.png'
        }
    ];

    function seedData() {
        if (!localStorage.getItem(KEYS.USERS)) {
            localStorage.setItem(KEYS.USERS, JSON.stringify(DEFAULT_USERS));
        }
        if (!localStorage.getItem(KEYS.REPORTS)) {
            localStorage.setItem(KEYS.REPORTS, JSON.stringify(DEFAULT_REPORTS));
        }
    }

    function getUsers() {
        try {
            return JSON.parse(localStorage.getItem(KEYS.USERS)) || [];
        } catch (e) {
            return [];
        }
    }

    function saveUsers(users) {
        localStorage.setItem(KEYS.USERS, JSON.stringify(users));
    }

    function getReports() {
        try {
            return JSON.parse(localStorage.getItem(KEYS.REPORTS)) || [];
        } catch (e) {
            return [];
        }
    }

    function saveReports(reports) {
        localStorage.setItem(KEYS.REPORTS, JSON.stringify(reports));
    }

    function getSession() {
        try {
            return JSON.parse(localStorage.getItem(KEYS.SESSION));
        } catch (e) {
            return null;
        }
    }

    function setSession(user) {
        localStorage.setItem(KEYS.SESSION, JSON.stringify({
            id: user.id,
            role: user.role,
            nama: user.nama,
            username: user.username,
            email: user.email,
            telp: user.telp,
            jabatan: user.jabatan || 'Ketua RT'
        }));
    }

    function clearSession() {
        localStorage.removeItem(KEYS.SESSION);
    }

    function setFlash(type, message) {
        sessionStorage.setItem(KEYS.FLASH, JSON.stringify({ type: type, message: message }));
    }

    function popFlash() {
        var raw = sessionStorage.getItem(KEYS.FLASH);
        if (!raw) return null;
        sessionStorage.removeItem(KEYS.FLASH);
        try {
            return JSON.parse(raw);
        } catch (e) {
            return null;
        }
    }

    function esc(str) {
        return String(str == null ? '' : str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function formatTanggalIndo(dateStr) {
        if (!dateStr) return '-';
        var bulan = [
            'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
            'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
        ];
        var parts = dateStr.split('-');
        if (parts.length !== 3) return dateStr;
        var y = parts[0];
        var m = parseInt(parts[1], 10) - 1;
        var d = parseInt(parts[2], 10);
        return d + ' ' + (bulan[m] || parts[1]) + ' ' + y;
    }

    function formatTanggalSingkat(dateObj) {
        var bulan = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
        return dateObj.getDate() + ' ' + bulan[dateObj.getMonth()] + ' ' + dateObj.getFullYear();
    }

    function formatTanggalJam(dateObj) {
        var bulan = [
            'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
            'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
        ];
        var hh = String(dateObj.getHours()).padStart(2, '0');
        var mm = String(dateObj.getMinutes()).padStart(2, '0');
        return dateObj.getDate() + ' ' + bulan[dateObj.getMonth()] + ' ' + dateObj.getFullYear() + ', ' + hh + '.' + mm;
    }

    function showBanner(container, type, message) {
        if (!container) return;
        var existing = container.querySelector('.rt-alert');
        if (existing) existing.remove();

        var div = document.createElement('div');
        div.className = 'rt-alert';
        var isErr = type === 'error';
        div.style.cssText = [
            'padding: 10px 14px',
            'border-radius: 6px',
            'font-size: 13px',
            'margin-bottom: 14px',
            'border: 1px solid ' + (isErr ? '#fecaca' : '#bbf7d0'),
            'background: ' + (isErr ? '#fef2f2' : '#f0fdf4'),
            'color: ' + (isErr ? '#b91c1c' : '#15803d')
        ].join(';');
        div.textContent = message;
        container.insertBefore(div, container.firstChild);
    }

    function badgeClass(status) {
        var s = (status || '').toLowerCase();
        if (s.indexOf('selesai') !== -1) return 'selesai';
        if (s.indexOf('proses') !== -1) return 'proses';
        if (s.indexOf('tolak') !== -1) return 'ditolak';
        return 'validasi';
    }

    function getCurrentPage() {
        var path = window.location.pathname.split('/').pop();
        return path || 'index.html';
    }

    function bindLogout() {
        var btns = document.querySelectorAll('a.btn-nav');
        btns.forEach(function (btn) {
            if (btn.textContent.trim().toLowerCase() === 'logout') {
                btn.addEventListener('click', function () {
                    clearSession();
                });
            }
        });
    }

    function initLogin(role) {
        var card = document.querySelector('.card');
        var form = card ? card.querySelector('form') : null;
        if (!form) return;

        var flash = popFlash();
        if (flash) {
            showBanner(form, flash.type, flash.message);
        }

        var demoHint = document.createElement('p');
        demoHint.style.cssText = 'font-size:12px;color:#64748b;margin-top:10px;text-align:center;';
        demoHint.textContent = role === 'pengurus'
            ? 'Akun demo Pengurus: pengurus / 123456'
            : 'Akun demo Warga: dina / 123456';
        form.appendChild(demoHint);

        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var loginInput = form.querySelector('input[type="text"]');
            var passInput = form.querySelector('input[type="password"], input#password');
            var loginVal = (loginInput ? loginInput.value : '').trim().toLowerCase();
            var passVal = passInput ? passInput.value : '';

            var users = getUsers();
            var found = users.find(function (u) {
                return u.role === role &&
                    (u.username.toLowerCase() === loginVal || u.email.toLowerCase() === loginVal) &&
                    u.password === passVal;
            });

            if (!found) {
                showBanner(form, 'error', 'Username/email atau password ' + (role === 'pengurus' ? 'Pengurus RT' : 'Warga') + ' tidak sesuai.');
                return;
            }

            setSession(found);
            window.location.href = role === 'pengurus' ? 'home-pengurus.html' : 'home-warga.html';
        });
    }

    function initRegister(role) {
        var card = document.querySelector('.card');
        var form = card ? card.querySelector('form') : null;
        if (!form) return;

        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var inputs = form.querySelectorAll('input');
            var nama = (inputs[0] ? inputs[0].value : '').trim();
            var email = (inputs[1] ? inputs[1].value : '').trim();
            var telp = (inputs[2] ? inputs[2].value : '').trim();
            var username = (inputs[3] ? inputs[3].value : '').trim();
            var password = inputs[4] ? inputs[4].value : '';

            if (!nama || !email || !telp || !username || !password) {
                showBanner(form, 'error', 'Harap lengkapi semua kolom yang wajib diisi.');
                return;
            }

            var users = getUsers();
            var dup = users.some(function (u) {
                return u.username.toLowerCase() === username.toLowerCase() ||
                    u.email.toLowerCase() === email.toLowerCase();
            });

            if (dup) {
                showBanner(form, 'error', 'Username atau email sudah terdaftar.');
                return;
            }

            var newId = users.reduce(function (max, u) { return Math.max(max, u.id || 0); }, 0) + 1;
            users.push({
                id: newId,
                role: role,
                nama: nama,
                email: email,
                telp: telp,
                username: username,
                password: password,
                jabatan: role === 'pengurus' ? 'Pengurus RT' : undefined
            });
            saveUsers(users);

            setFlash('success', 'Pendaftaran berhasil! Silakan masuk dengan akun Anda.');
            window.location.href = role === 'pengurus' ? 'login-pengurus.html' : 'login-warga.html';
        });
    }

    function initHome(role) {
        var session = getSession();
        if (session && session.role === role && session.nama) {
            var h1 = document.querySelector('.main-text h1');
            if (h1) {
                h1.innerHTML = 'Selamat Datang,<br>' + esc(session.nama) + '!';
            }
        }
    }

    function initBuatLaporan() {
        var form = document.querySelector('form.form-card');
        if (!form) return;

        var fileInput = document.getElementById('foto');
        var uploadLabel = form.querySelector('.upload');
        var selectedPhotoDataUrl = '';

        if (fileInput && uploadLabel) {
            fileInput.addEventListener('change', function () {
                var files = fileInput.files;
                var infoSpan = uploadLabel.querySelector('span');
                if (!files || files.length === 0) {
                    selectedPhotoDataUrl = '';
                    if (infoSpan) infoSpan.textContent = 'Pilih file JPG atau PNG, maksimal 5 MB per foto.';
                    return;
                }
                if (files.length > 3) {
                    showBanner(form, 'error', 'Maksimal 3 foto yang dapat dipilih.');
                    fileInput.value = '';
                    return;
                }
                if (infoSpan) {
                    infoSpan.textContent = files.length + ' foto dipilih (' + files[0].name + ')';
                }
                var reader = new FileReader();
                reader.onload = function (ev) {
                    selectedPhotoDataUrl = ev.target.result || '';
                };
                reader.readAsDataURL(files[0]);
            });
        }

        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var kategori = (document.getElementById('kategori') || {}).value || '';
            var tanggal = (document.getElementById('tanggal') || {}).value || '';
            var judul = ((document.getElementById('judul') || {}).value || '').trim();
            var lokasi = ((document.getElementById('lokasi') || {}).value || '').trim();
            var keterangan = ((document.getElementById('keterangan') || {}).value || '').trim();

            if (!kategori || !tanggal || !judul || !lokasi || !keterangan) {
                showBanner(form, 'error', 'Harap lengkapi seluruh informasi kejadian.');
                return;
            }

            var session = getSession();
            var userId = session ? session.id : 1;
            var pelapor = session ? session.nama : 'Dina Pratiwi';
            var telp = session ? session.telp : '08571254326';

            var reports = getReports();
            var nextId = reports.reduce(function (max, r) { return Math.max(max, r.id || 0); }, 0) + 1;
            var kode = 'LPR-' + String(nextId).padStart(3, '0');
            var now = new Date();

            reports.unshift({
                id: nextId,
                kode: kode,
                userId: userId,
                pelapor: pelapor,
                telp: telp,
                kategori: kategori,
                judul: judul,
                tanggalKejadian: tanggal,
                tanggalMasuk: formatTanggalSingkat(now),
                tanggalDikirim: formatTanggalJam(now),
                lokasi: lokasi,
                keterangan: keterangan,
                status: 'Validasi',
                foto: selectedPhotoDataUrl || 'xi-laporansaya.png'
            });
            saveReports(reports);

            setFlash('success', 'Laporan berhasil dikirim.');
            window.location.href = 'lap-saya-warga.html?id=' + nextId;
        });
    }

    function initLaporanSaya() {
        var wrap = document.querySelector('.wrap');
        var historyBox = document.querySelector('.history');
        var detailBox = document.querySelector('.detail');
        if (!historyBox || !detailBox) return;

        var flash = popFlash();
        if (flash && wrap) {
            showBanner(wrap, flash.type, flash.message);
        }

        var session = getSession();
        var allReports = getReports();
        var myReports = session
            ? allReports.filter(function (r) { return r.userId === session.id || r.userId === 1; })
            : allReports;

        if (myReports.length === 0) {
            historyBox.innerHTML = '<h3>Riwayat laporan</h3><p style="font-size:12px;color:#64748b;">Belum ada laporan.</p>';
            detailBox.innerHTML =
                '<h3>Detail laporan</h3>' +
                '<h2>Belum ada laporan yang dikirim</h2>' +
                '<p style="font-size:13px;color:#64748b;margin:10px 0 18px;">Silakan buat laporan baru jika Anda menemukan masalah di lingkungan RT 006.</p>' +
                '<a href="lap-buat-warga.html" class="btn-kirim" style="display:inline-block;text-decoration:none;">+ Buat Laporan Baru</a>';
            return;
        }

        var params = new URLSearchParams(window.location.search);
        var activeId = parseInt(params.get('id'), 10) || myReports[0].id;
        if (!myReports.some(function (r) { return r.id === activeId; })) {
            activeId = myReports[0].id;
        }

        function render(selectedId) {
            var selected = myReports.find(function (r) { return r.id === selectedId; }) || myReports[0];

            var listHtml = '<h3>Riwayat laporan</h3>';
            myReports.forEach(function (r) {
                var cls = r.id === selected.id ? 'item active' : 'item';
                listHtml += '<a href="#" class="' + cls + '" data-id="' + r.id + '">' +
                    '<strong>' + esc(r.judul) + '</strong>' +
                    '<span>' + esc(r.kategori) + '</span>' +
                    '</a>';
            });
            historyBox.innerHTML = listHtml;

            historyBox.querySelectorAll('a.item').forEach(function (item) {
                item.addEventListener('click', function (e) {
                    e.preventDefault();
                    render(parseInt(item.getAttribute('data-id'), 10));
                });
            });

            var st = (selected.status || 'Validasi').toLowerCase();
            var steps = [
                { key: 'validasi', title: 'Validasi', desc: 'Laporan dan lokasi diperiksa', active: st === 'validasi' },
                { key: 'ditolak', title: 'Ditolak', desc: 'Laporan tidak diterima', active: st === 'ditolak' },
                { key: 'proses', title: 'Sedang diproses', desc: 'Sedang dalam proses penyelesaian', active: st.indexOf('proses') !== -1 },
                { key: 'selesai', title: 'Selesai', desc: 'Laporan telah selesai ditangani', active: st === 'selesai' }
            ];

            var stepsHtml = steps.map(function (s) {
                return '<div class="step' + (s.active ? ' active' : '') + '">' +
                    '<strong>' + s.title + '</strong>' +
                    '<span>' + s.desc + '</span>' +
                    '</div>';
            }).join('');

            detailBox.innerHTML =
                '<h3>Detail laporan</h3>' +
                '<h2>' + esc(selected.judul) + '</h2>' +
                '<div class="info-row">' +
                    '<div><small>Tanggal kejadian</small><b>' + esc(formatTanggalIndo(selected.tanggalKejadian)) + '</b></div>' +
                    '<div><small>Tanggal dikirim</small><b>' + esc(selected.tanggalDikirim) + '</b></div>' +
                '</div>' +
                '<div class="info"><small>Lokasi</small><p>' + esc(selected.lokasi) + '</p></div>' +
                '<div class="info"><small>Keterangan</small><p>' + esc(selected.keterangan) + '</p></div>' +
                '<img class="foto" src="' + esc(selected.foto || 'xi-laporansaya.png') + '" alt="Foto laporan">' +
                '<h4>Perkembangan laporan</h4>' +
                '<div class="bottom">' +
                    '<div class="timeline">' + stepsHtml + '</div>' +
                    '<button type="button" class="btn-hapus" id="btnHapusLaporan">Hapus Laporan</button>' +
                '</div>';

            var delBtn = document.getElementById('btnHapusLaporan');
            if (delBtn) {
                delBtn.addEventListener('click', function () {
                    if (!confirm('Hapus laporan "' + selected.judul + '"?')) return;
                    var remainingAll = getReports().filter(function (r) { return r.id !== selected.id; });
                    saveReports(remainingAll);
                    myReports = myReports.filter(function (r) { return r.id !== selected.id; });
                    if (myReports.length === 0) {
                        window.location.reload();
                    } else {
                        render(myReports[0].id);
                    }
                });
            }
        }

        render(activeId);
    }

    function initDaftarPengurus() {
        var table = document.querySelector('table.list');
        if (!table) return;

        var reports = getReports();
        var headerRow = table.querySelector('tr');
        var headerHtml = headerRow ? headerRow.outerHTML : '';

        if (reports.length === 0) {
            table.innerHTML = headerHtml +
                '<tr><td colspan="5" style="text-align:center;color:#64748b;padding:24px;">Belum ada laporan masuk.</td></tr>';
            return;
        }

        var rowsHtml = reports.map(function (r) {
            var cls = badgeClass(r.status);
            var extraStyle = cls === 'ditolak' ? ' style="background:#fee2e2;color:#b91c1c;"' : '';
            return '<tr>' +
                '<td><strong>' + esc(r.judul) + '</strong><span>' + esc(r.kode) + ' &middot; ' + esc(r.kategori) + '</span></td>' +
                '<td><strong>' + esc(r.pelapor) + '</strong><span>' + esc(r.telp) + '</span></td>' +
                '<td class="tgl">' + esc(r.tanggalMasuk) + '</td>' +
                '<td><span class="badge ' + cls + '"' + extraStyle + '>' + esc(r.status) + '</span></td>' +
                '<td><a href="lap-detail-pengurus.html?id=' + r.id + '" class="lihat">Lihat detail</a></td>' +
                '</tr>';
        }).join('');

        table.innerHTML = headerHtml + rowsHtml;
    }

    function initDetailPengurus() {
        var wrap = document.querySelector('.wrap');
        var form = document.querySelector('form.status-card');
        if (!form) return;

        var flash = popFlash();
        if (flash && wrap) {
            showBanner(wrap, flash.type, flash.message);
        }

        var reports = getReports();
        if (reports.length === 0) return;

        var params = new URLSearchParams(window.location.search);
        var id = parseInt(params.get('id'), 10) || reports[0].id;
        var report = reports.find(function (r) { return r.id === id; }) || reports[0];

        var titleEl = document.querySelector('.judul-detail h1');
        if (titleEl) titleEl.textContent = report.judul;

        var infoCard = document.querySelector('.layout .kartu');
        if (infoCard) {
            infoCard.innerHTML =
                '<h3>Informasi laporan</h3>' +
                '<div class="baris">' +
                    '<div><small>Pelapor</small><b>' + esc(report.pelapor) + '</b></div>' +
                    '<div><small>Tanggal kejadian</small><b>' + esc(formatTanggalIndo(report.tanggalKejadian)) + '</b></div>' +
                '</div>' +
                '<div class="kv"><small>Kategori</small><b>' + esc(report.kategori) + '</b></div>' +
                '<div class="kv"><small>Lokasi kejadian</small><p>' + esc(report.lokasi) + '</p></div>' +
                '<div class="kv"><small>Keterangan</small><p>' + esc(report.keterangan) + '</p></div>' +
                '<div class="kv"><small>Gambar</small><img class="foto" src="' + esc(report.foto || 'xi-laporansaya.png') + '" alt="Foto laporan"></div>';
        }

        var currentStatus = (report.status || '').toLowerCase();
        form.querySelectorAll('input[name="status"]').forEach(function (radio) {
            if ((radio.value === 'ditolak' && currentStatus === 'ditolak') ||
                (radio.value === 'diproses' && currentStatus.indexOf('proses') !== -1) ||
                (radio.value === 'selesai' && currentStatus === 'selesai')) {
                radio.checked = true;
            }
        });

        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var checked = form.querySelector('input[name="status"]:checked');
            if (!checked) {
                showBanner(form, 'error', 'Pilih status penanganan terlebih dahulu.');
                return;
            }
            var map = {
                ditolak: 'Ditolak',
                diproses: 'Sedang diproses',
                selesai: 'Selesai'
            };
            var newStatus = map[checked.value] || 'Validasi';

            var updated = getReports().map(function (r) {
                if (r.id === report.id) {
                    r.status = newStatus;
                }
                return r;
            });
            saveReports(updated);

            setFlash('success', 'Status laporan "' + report.judul + '" diperbarui menjadi "' + newStatus + '".');
            window.location.href = 'lap-detail-pengurus.html?id=' + report.id;
        });
    }

    function initProfil(role) {
        var form = document.querySelector('form.profil');
        if (!form) return;

        var users = getUsers();
        var session = getSession();
        var user = (session && session.role === role)
            ? users.find(function (u) { return u.id === session.id; })
            : users.find(function (u) { return u.role === role; });

        if (!user) user = DEFAULT_USERS[role === 'pengurus' ? 1 : 0];

        var namaEl = document.getElementById('nama');
        var usernameEl = document.getElementById('username');
        var emailEl = document.getElementById('email');
        var telpEl = document.getElementById('telp');
        var cardName = document.querySelector('.akun h2');
        var cardUname = document.querySelector('.akun .akun-info:last-of-type b');

        function syncCard(u) {
            if (cardName) cardName.textContent = u.nama;
            if (cardUname) cardUname.textContent = u.username;
        }

        if (namaEl) namaEl.value = user.nama || '';
        if (usernameEl) usernameEl.value = user.username || '';
        if (emailEl) emailEl.value = user.email || '';
        if (telpEl) telpEl.value = user.telp || '';
        syncCard(user);

        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var newNama = namaEl ? namaEl.value.trim() : '';
            var newUname = usernameEl ? usernameEl.value.trim() : '';
            var newEmail = emailEl ? emailEl.value.trim() : '';
            var newTelp = telpEl ? telpEl.value.trim() : '';

            if (!newNama || !newUname || !newEmail || !newTelp) {
                showBanner(form, 'error', 'Semua kolom profil wajib diisi.');
                return;
            }

            var all = getUsers();
            var updatedUser = null;
            all = all.map(function (u) {
                if (u.id === user.id) {
                    u.nama = newNama;
                    u.username = newUname;
                    u.email = newEmail;
                    u.telp = newTelp;
                    updatedUser = u;
                }
                return u;
            });
            saveUsers(all);
            if (updatedUser) {
                user = updatedUser;
                setSession(updatedUser);
                syncCard(updatedUser);
            }
            showBanner(form, 'success', 'Perubahan profil berhasil disimpan.');
        });
    }

    seedData();
    bindLogout();

    var page = getCurrentPage();
    if (page === 'login-warga.html') initLogin('warga');
    else if (page === 'login-pengurus.html') initLogin('pengurus');
    else if (page === 'regist-warga.html') initRegister('warga');
    else if (page === 'regist-pengurus.html') initRegister('pengurus');
    else if (page === 'home-warga.html') initHome('warga');
    else if (page === 'home-pengurus.html') initHome('pengurus');
    else if (page === 'lap-buat-warga.html') initBuatLaporan();
    else if (page === 'lap-saya-warga.html') initLaporanSaya();
    else if (page === 'lap-daftar-pengurus.html') initDaftarPengurus();
    else if (page === 'lap-detail-pengurus.html') initDetailPengurus();
    else if (page === 'profil-warga.html') initProfil('warga');
    else if (page === 'profil-pengurus.html') initProfil('pengurus');
})();
