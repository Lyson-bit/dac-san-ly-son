// Service worker – Đặc Sản Lý Sơn Quê Tôi
// Mỗi lần sửa trang: tăng số phiên bản CACHE (lyson-v83, v3...) để app trên điện thoại tự cập nhật.
const CACHE = "lyson-v135";
// Ảnh để riêng, KHÔNG xóa khi cập nhật trang: khách quay lại không phải tải lại ảnh (tiết kiệm băng thông).
// Quy tắc: thay ảnh thì đặt TÊN FILE MỚI, đừng ghi đè ảnh cũ cùng tên.
const IMG = "lyson-img-1";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/logo-v3-32.png",
  "./icons/logo-v3-180.png",
  "./icons/logo-v3-192.png",
  "./icons/logo-v3-512.png"
];

// Trang học lưu sẵn để máy chủ bận hoặc mất mạng vẫn mở được; thiếu file nào cũng không hỏng việc cài
const HOC = ["./hoc_tieng_anh.html", "./phien_dich.html", "./hoc_truc_tiep.html", "./tu_dien_v4.js", "./luyen_giong_v4.js"];
const nghi = (ms) => new Promise((ok) => setTimeout(ok, ms));
// GitHub Pages thỉnh thoảng trả 503: chờ một chút rồi gọi lại, tối đa 3 lần
async function goi(req) {
  let r, loi;
  for (let i = 0; i < 3; i++) {
    try { r = await fetch(req); loi = null; if (r.status < 500 && r.status !== 429) return r; } catch (x) { loi = x; }
    if (i < 2) await nghi(500 * (i + 1));
  }
  if (r && !loi) return r;
  throw loi;
}

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS).then(() => Promise.all(HOC.map((u) => goi(u).then((r) => r.ok && c.put(u, r)).catch(() => {}))))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k !== IMG && k !== "lyson-nghe-1").map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  // Chỉ lưu file của trang, phông chữ Google và thư viện bản đồ; bỏ qua ô bản đồ, tìm địa chỉ, YouTube
  const url = new URL(req.url);
  if (url.origin !== self.location.origin && !/fonts\.(googleapis|gstatic)\.com$|cdnjs\.cloudflare\.com$/.test(url.hostname)) return;
  // Video (videos/*.mp4): để trình duyệt tự tải theo đoạn (Range), không qua bộ nhớ đệm, iPhone phát được
  if (url.pathname.indexOf("/videos/") >= 0) return;
  // Bộ nghe trong máy (nghe/*.bin, 73 MB): trang Phiên dịch tự tải, tự kiểm mã băm và tự cất ở kho lyson-nghe-1
  if (url.pathname.indexOf("/nghe/") >= 0) return;

  // Trang HTML: lấy bản mới từ mạng, mất mạng thì dùng bản đã lưu.
  // Trang chủ lưu vào "./index.html"; trang khác (hanh_trinh_3d.html) lưu theo đúng địa chỉ của nó,
  // để trang 3D không bao giờ ghi đè trang chủ khi mất mạng.
  if (req.mode === "navigate") {
    const home = url.origin === self.location.origin && /\/(index\.html)?$/.test(url.pathname);
    e.respondWith((async () => {
      const luu = async () => (home ? caches.match("./index.html") : (await caches.match(req)) || caches.match(req, { ignoreSearch: true }));
      const mang = goi(req).then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(home ? "./index.html" : req, copy)); }
        return res;
      });
      mang.catch(() => {});
      // có bản lưu thì không bắt người dùng chờ mạng: trang học quá 0,8 giây, trang khác quá 5 giây như cũ là mở bản lưu, bản mới tải ngầm cho lần sau
      const cho = nghi(/\/(hoc_tieng_anh|hoc_truc_tiep|phien_dich)\.html$/.test(url.pathname) ? 800 : 5000).then(async () => (await luu()) || mang);
      try {
        const res = await Promise.race([mang, cho]);
        if (res.ok || res.type === "opaqueredirect" || res.status < 500) return res;
        return (await luu()) || res;
      } catch (x) { return (await luu()) || caches.match("./index.html"); }
    })());
    return;
  }

  // Ảnh, thư viện có số phiên bản trong tên (lib/three.r128.min.js) và thuyết minh (audio/tm1_*.mp3): lưu ở kho riêng, giữ qua các bản cập nhật
  if (url.origin === self.location.origin && (url.pathname.indexOf("/images/") >= 0 || url.pathname.indexOf("/lib/") >= 0 || url.pathname.indexOf("/audio/") >= 0 || url.pathname.indexOf("/chu/") >= 0)) {
    e.respondWith(
      caches.open(IMG).then((c) => c.match(req).then((hit) => hit || fetch(req).then((res) => {
        if (res && res.ok) c.put(req, res.clone());
        return res;
      })))
    );
    return;
  }

  // File khác (icon, font): dùng bản đã lưu trước, chưa có thì tải và lưu lại
  e.respondWith(
    caches.match(req).then((hit) => hit || goi(req).then((res) => {
      if (res && (res.ok || res.type === "opaque")) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy));
      }
      return res;
    }))
  );
});
