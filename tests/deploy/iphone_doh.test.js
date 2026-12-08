const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { resolve } = require('node:path');
const { test } = require('node:test');

const directory = resolve(__dirname, '../../deploy/iphone-doh');

test('profile iPhone trỏ tới route DoH trên Caddy', () => {
  const profile = readFileSync(resolve(directory, 'KhanhDuy-DNS.mobileconfig'), 'utf8');
  const caddy = readFileSync(resolve(directory, 'Caddyfile'), 'utf8');
  const [, url] = profile.match(/<key>ServerURL<\/key>\s*<string>([^<]+)<\/string>/);
  const endpoint = new URL(url);

  assert.equal(endpoint.protocol, 'https:');
  assert.ok(caddy.startsWith(endpoint.hostname + ' {'));
  assert.match(caddy, /reverse_proxy \/dns-query 127\.0\.0\.1:3000\b/);
  assert.equal(endpoint.pathname, '/dns-query');
  assert.match(profile, /<string>com\.apple\.dnsSettings\.managed<\/string>/);
  assert.match(profile, /<key>DNSProtocol<\/key>\s*<string>HTTPS<\/string>/);
  assert.doesNotMatch(profile, /com\.apple\.security\.root/);
});
