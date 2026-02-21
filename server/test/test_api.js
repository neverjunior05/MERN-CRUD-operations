// Simple API test script for POST /api/user
const url = 'http://localhost:1000/api/user';

async function run() {
  try {
    const payload = {
      name: `CLI Test ${Date.now()}`,
      email: `cli+${Date.now()}@example.com`,
      address: '123 CLI St'
    };

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const text = await res.text();
    console.log('Status:', res.status);
    try { console.log('Response JSON:', JSON.parse(text)); }
    catch { console.log('Response text:', text); }
  } catch (err) {
    console.error('Request failed:', err.message || err);
    process.exitCode = 1;
  }
}

run();
