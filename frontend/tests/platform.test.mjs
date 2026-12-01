import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let passed = 0;
let failed = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`  PASS: ${message}`);
    passed++;
  } else {
    console.error(`  FAIL: ${message}`);
    failed++;
  }
}

console.log('\nRunning publishing platform verification tests...\n');

// 1. Localization dictionaries
console.log('1. Multilingual Dictionaries (i18n & RTL)');
const dictPath = path.join(__dirname, '../src/lib/dictionaries.ts');
const dictContent = fs.readFileSync(dictPath, 'utf8');

assert(dictContent.includes('en: {'), 'English dictionary exists');
assert(dictContent.includes('ar: {'), 'Arabic dictionary exists');
assert(dictContent.includes('it: {'), 'Italian dictionary exists');
assert(dictContent.includes('Life Is an Experience. Pour It Well.'), 'English tagline defined');
assert(dictContent.includes('الحياة تجربة.. فاسكبها بإتقان.'), 'Arabic tagline defined');
assert(dictContent.includes('La Vita è un’Esperienza. Versala Bene.'), 'Italian tagline defined');
assert(dictContent.includes('Draft Mode Active'), 'English draft banner defined');
assert(dictContent.includes('وضع المعاينة نشط'), 'Arabic draft banner defined');

// 2. Seed article data
console.log('\n2. Article & Content Integrity');
const mockDataPath = path.join(__dirname, '../src/lib/mockData.ts');
const mockContent = fs.readFileSync(mockDataPath, 'utf8');

assert(mockContent.includes('art-of-classic-cocktails-timeless-recipes'), 'Classic cocktails article slug present');
assert(mockContent.includes('behind-the-bar-master-mixologist'), 'Mixologist interview slug present');
assert(mockContent.includes('top-10-hidden-speakeasies'), 'Speakeasies guide slug present');
assert(mockContent.includes('isNew: true'), 'NEW badge active on primary featured story');

// 3. App Router routes
console.log('\n3. App Router Route Structure');
const appDir = path.join(__dirname, '../src/app');
assert(fs.existsSync(path.join(appDir, '[locale]/layout.tsx')), 'Localized layout exists');
assert(fs.existsSync(path.join(appDir, '[locale]/page.tsx')), 'Localized homepage exists');
assert(fs.existsSync(path.join(appDir, '[locale]/articles/[slug]/page.tsx')), 'Dynamic article route exists');
assert(fs.existsSync(path.join(appDir, '[locale]/categories/[slug]/page.tsx')), 'Dynamic category route exists');
assert(fs.existsSync(path.join(appDir, '[locale]/loading.tsx')), 'Loading skeleton exists');
assert(fs.existsSync(path.join(appDir, '[locale]/error.tsx')), 'Error boundary exists');
assert(fs.existsSync(path.join(appDir, '[locale]/not-found.tsx')), 'Custom 404 page exists');

// 4. API endpoints
console.log('\n4. API Handlers (Draft Mode & Revalidation)');
assert(fs.existsSync(path.join(appDir, 'api/preview/route.ts')), 'Draft Mode preview endpoint exists');
assert(fs.existsSync(path.join(appDir, 'api/exit-preview/route.ts')), 'Exit Preview endpoint exists');
assert(fs.existsSync(path.join(appDir, 'api/revalidate/route.ts')), 'Webhook revalidation endpoint exists');

// 5. Strapi content-type schemas
console.log('\n5. Strapi Content-Type Schemas');
const backendDir = path.join(__dirname, '../../backend/src/api');
assert(fs.existsSync(path.join(backendDir, 'article/content-types/article/schema.json')), 'Article schema exists');
assert(fs.existsSync(path.join(backendDir, 'category/content-types/category/schema.json')), 'Category schema exists');
assert(fs.existsSync(path.join(backendDir, 'author/content-types/author/schema.json')), 'Author schema exists');
assert(fs.existsSync(path.join(backendDir, 'page/content-types/page/schema.json')), 'Page schema exists');

console.log(`\nResults: ${passed} passed, ${failed} failed\n`);

if (failed > 0) {
  process.exit(1);
}
