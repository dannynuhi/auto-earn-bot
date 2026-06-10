const https = require('https');
async function claimLuckyPot() {
  const email = process.env.HONEYGAIN_EMAIL;
  const password = process.env.HONEYGAIN_PASSWORD;
  if (!email || !password) { console.log("Missing credentials"); return; }
  const loginRes = await fetch('https://dashboard.honeygain.com/api/v1/users/login', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  const loginData = await loginRes.json();
  if (!loginData.token) { console.log("Login failed"); return; }
  const claimRes = await fetch('https://dashboard.honeygain.com/api/v1/lucky_pot/claim', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${loginData.token}`, 'Content-Type': 'application/json' }
  });
  const claimData = await claimRes.json();
  if (claimData.success) console.log(`✅ Claimed! +${claimData.amount || '?'} credits`);
  else console.log("❌ Already claimed today or error:", claimData.message);
}
claimLuckyPot();
