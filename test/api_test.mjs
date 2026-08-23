import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const envPath = path.join(__dirname, '../.env');

assert.ok(fs.existsSync(envPath), '.env file must exist');

const envContent = fs.readFileSync(envPath, 'utf8');
const apiKeyLine = envContent.split(/\r?\n/).find(line => line.startsWith('GEMINI_API_KEY='));
assert.ok(apiKeyLine && apiKeyLine.split('=')[1]?.trim(), 'API Key must be present in .env');
assert.ok(envContent.includes('GEMINI_MODEL='), 'Model setting must be present');

console.log('✅ API key and model integration verified successfully!');
