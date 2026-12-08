# DNS cho iPhone

Endpoint DoH là `https://dns.khanhduy.id.vn/dns-query`. Caddy cấp chứng chỉ HTTPS và chuyển truy vấn tới AdGuard Home trên loopback.

## Ubuntu 22.04

1. Tạo bản ghi A `dns.khanhduy.id.vn` trỏ tới `180.93.195.103`. Chỉ tạo AAAA nếu VPS có IPv6 hoạt động. Cho phép TCP 80 và 443 qua firewall, giữ nguyên quyền SSH.
2. Cài [AdGuard Home](https://github.com/AdguardTeam/AdGuardHome#getting-started). Giữ cổng 3000 đóng với Internet. Từ máy tính, chạy `ssh -L 3000:127.0.0.1:3000 root@180.93.195.103`, rồi mở `http://127.0.0.1:3000` để thiết lập giao diện quản trị trên `127.0.0.1:3000` và DNS nội bộ trên `127.0.0.1:5353`.
3. Dừng AdGuard Home, đặt `http.doh.insecure_enabled: true` trong `AdGuardHome.yaml` rồi khởi động lại. Bản trước v0.107.74 dùng `tls.allow_unencrypted_doh: true`. [Tài liệu AdGuard Home](https://github.com/AdguardTeam/AdGuardHome/wiki/Configuration)
4. Cài [Caddy](https://caddyserver.com/docs/install). Trên VPS mới, chép `Caddyfile` vào `/etc/caddy/Caddyfile`. Nếu máy đã dùng Caddy, thêm khối tên miền vào cấu hình hiện có. Nếu Nginx hoặc dịch vụ khác đang giữ cổng 443, cấu hình reverse proxy trên dịch vụ đó.
5. Chạy `sudo caddy validate --config /etc/caddy/Caddyfile` và `sudo systemctl reload caddy`. Endpoint mặc định cho phép truy vấn công khai.

## Kiểm tra và cài trên iPhone

```bash
curl -fsS -D - -o /dev/null \
  -H 'Accept: application/dns-message' \
  'https://dns.khanhduy.id.vn/dns-query?dns=AAABAAABAAAAAAAAB2V4YW1wbGUDY29tAAABAAE'
```

Khi nhận HTTP 200 và `content-type: application/dns-message`, chuyển file `KhanhDuy-DNS.mobileconfig` sang iPhone. Mở file, rồi vào **Cài đặt → Cài đặt chung → VPN & Quản lý thiết bị** để cài profile **KhanhDuy DNS**. Profile chưa ký.
