import fs from 'fs';
import https from 'https';

const content = fs.readFileSync('src/data/exercises.ts', 'utf8');
const matches = [...content.matchAll(/videoId:\s*'([^']+)'/g)];
const uniqueIds = [...new Set(matches.map(m => m[1]))];

console.log(`Checking ${uniqueIds.length} unique video IDs...`);

async function checkVideo(id: string): Promise<any> {
  return new Promise((resolve) => {
    https.get(`https://img.youtube.com/vi/${id}/mqdefault.jpg`, (res) => {
      resolve({ id, status: res.statusCode, length: res.headers['content-length'] });
    }).on('error', () => resolve({ id, status: 0 }));
  });
}

async function run() {
  const results = [];
  for (const id of uniqueIds) {
    const res = await checkVideo(id);
    results.push(res);
  }
  // 1097 or 1081 bytes is usually the "video unavailable" default thumbnail
  const broken = results.filter(r => r.status !== 200 || r.length === '1097' || r.length === '1081');
  console.log('Broken or suspicious IDs:');
  console.log(JSON.stringify(broken, null, 2));
}

run();
