const axios = require('axios');

async function claimFreecash() {
  const userId = process.env.FREECASH_USER_ID;
  const token = process.env.FREECASH_TOKEN;
  if (!userId || !token) {
    console.log("Missing Freecash credentials – skipping");
    return;
  }
  try {
    const res = await axios.post('https://api.freecash.com/v1/daily/login', {
      userId, token
    });
    console.log("Claimed daily bonus:", res.data);
  } catch (err) {
    console.log("Claim failed:", err.response?.data || err.message);
  }
}

claimFreecash();
