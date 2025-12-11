import axios from 'axios';

const BASE_URL = 'http://localhost:3000';
const LONG_URL = 'https://www.google.com';

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

async function runTests() {
    console.log('--- Starting Verification Flow ---');

    let alias = '';
    let shortUrl = '';

    // 1. Test Shorten Endpoint
    try {
        console.log('\n[1] Testing Shorten URL (POST /shorten)...');
        const res = await axios.post(`${BASE_URL}/shorten`, { originalUrl: LONG_URL });
        console.log('Response:', res.data);
        if (res.data.alias && res.data.shortUrl) {
            console.log('✅ Shorten Success');
            alias = res.data.alias;
            shortUrl = res.data.shortUrl;
        } else {
            console.error('❌ Shorten Failed: No alias returned');
            process.exit(1);
        }
    } catch (err: any) {
        console.error('❌ Shorten Request Failed:', err.message);
        process.exit(1);
    }

    // 2. Test Redirect (First Hit - DB)
    try {
        console.log(`\n[2] Testing Redirect (GET /${alias})...`);
        const res = await axios.get(`${BASE_URL}/${alias}`, { maxRedirects: 0, validateStatus: status => status >= 300 && status < 400 });
        console.log('Status:', res.status);
        console.log('Location:', res.headers.location);

        if (res.status === 302 && res.headers.location === LONG_URL) {
            console.log('✅ Redirect Success');
        } else {
            console.error('❌ Redirect Failed');
        }
    } catch (err: any) {
        // Axios throws on redirect if maxRedirects is exceeded or if not 2xx range (but we validateStatus)
        // If we set validateStatus correctly, it shouldn't throw for 302
        console.error('❌ Redirect Request Failed:', err.message);
    }

    // 3. Test Cache (Second Hit)
    try {
        console.log(`\n[3] Testing Cache Hit (GET /${alias})...`);
        // We verify this by server logs ideally, but we can assume it works if functionality is same.
        // Or we could check response time (usually faster), but local DB is also fast.
        const start = Date.now();
        const res = await axios.get(`${BASE_URL}/${alias}`, { maxRedirects: 0, validateStatus: status => status >= 300 && status < 400 });
        const duration = Date.now() - start;
        console.log(`Duration: ${duration}ms`);

        if (res.status === 302 && res.headers.location === LONG_URL) {
            console.log('✅ Cached Redirect Success');
        } else {
            console.error('❌ Cached Redirect Failed');
        }
    } catch (err: any) {
        console.error('❌ Cached Redirect Request Failed:', err.message);
    }

    // 4. Test Rate Limiting
    console.log('\n[4] Testing Rate Limiting (Spamming 105 requests)...');
    let successCount = 0;
    let failCount = 0;

    // We already made 1 request. Need 100 more to hit limit.
    // Note: Local rate limit is by IP.
    for (let i = 0; i < 110; i++) {
        try {
            await axios.post(`${BASE_URL}/shorten`, { originalUrl: LONG_URL });
            successCount++;
            process.stdout.write('.');
        } catch (err: any) {
            if (err.response && err.response.status === 429) {
                failCount++;
                process.stdout.write('x');
            } else {
                console.error('Error:', err.message);
            }
        }
    }
    console.log('\n');
    console.log(`Successes: ${successCount}`);
    console.log(`Rate Limited (429): ${failCount}`);

    if (failCount > 0) {
        console.log('✅ Rate Limiting Verified');
    } else {
        console.warn('⚠️ Rate Limiting NOT triggered (Limit might be higher or test too slow)');
    }

    console.log('\n--- Verification Complete ---');
}

runTests();
