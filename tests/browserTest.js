import puppeteer from 'puppeteer-core';
import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const viewports = [
  { name: 'Mobile 320px', width: 320, height: 640 },
  { name: 'Mobile 360px', width: 360, height: 740 },
  { name: 'Mobile 375px', width: 375, height: 812 },
  { name: 'Mobile 390px', width: 390, height: 844 },
  { name: 'Mobile 414px', width: 414, height: 896 },
  { name: 'Tablet 768px', width: 768, height: 1024 },
  { name: 'Tablet 1024px', width: 1024, height: 768 },
  { name: 'Desktop 1280px', width: 1280, height: 720 },
  { name: 'Desktop 1366px', width: 1366, height: 768 },
  { name: 'Desktop 1440px', width: 1440, height: 900 }
];

const expectedRepos = [
  'https://github.com/codebyrupam/mern-paint-shop',
  'https://github.com/codebyrupam/TechNova-Store',
  'https://github.com/codebyrupam/Student_Information_System_Java',
  'https://github.com/codebyrupam/LIBRARY-MANAGEMENT-SYSTEM',
  'https://github.com/codebyrupam/Employee_Management_System',
  'https://github.com/codebyrupam/Forecastify-Python',
  'https://github.com/codebyrupam/my-portfolio'
];

const saveShotsDir = process.env.SAVE_SCREENSHOTS_DIR || '';

async function runBrowserTests() {
  console.log('--- STARTING COMPREHENSIVE BROWSER AUTOMATION TESTS ---');

  const PORT = 4173;
  const SERVER_URL = `http://127.0.0.1:${PORT}`;
  const server = spawn(
    'node',
    ['./node_modules/vite/bin/vite.js', 'preview', '--port', String(PORT), '--host', '127.0.0.1'],
    { stdio: 'pipe' }
  );

  server.stdout.on('data', (d) => process.stdout.write(`[SERVER] ${d}`));
  server.stderr.on('data', (d) => process.stderr.write(`[SERVER ERR] ${d}`));

  await new Promise((r) => setTimeout(r, 2500));

  let browser;
  const tempProfileDir = path.join(process.cwd(), `.test-profile-${Date.now()}`);
  fs.mkdirSync(tempProfileDir, { recursive: true });
  if (saveShotsDir) {
    fs.mkdirSync(saveShotsDir, { recursive: true });
  }

  const results = {
    passed: [],
    failed: [],
    consoleErrors: [],
    consoleWarnings: [],
    failedRequests: []
  };

  const pass = (msg) => {
    results.passed.push(msg);
    console.log(`✓ ${msg}`);
  };
  const fail = (msg) => {
    results.failed.push(msg);
    console.error(`✗ ${msg}`);
  };

  try {
    const browserPath = fs.existsSync(CHROME_PATH) ? CHROME_PATH : EDGE_PATH;
    console.log(`Launching browser: ${browserPath}`);

    browser = await puppeteer.launch({
      executablePath: browserPath,
      headless: true,
      userDataDir: tempProfileDir,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-gpu',
        '--disable-dev-shm-usage',
        '--no-first-run',
        '--no-default-browser-check',
        '--disable-extensions',
        '--disable-component-extensions-with-background-pages'
      ]
    });

    const page = await browser.newPage();

    page.on('console', (msg) => {
      const type = msg.type();
      const text = msg.text();
      if (type === 'error') {
        results.consoleErrors.push(text);
        console.error(`[BROWSER ERROR] ${text}`);
      } else if (type === 'warn') {
        results.consoleWarnings.push(text);
        console.warn(`[BROWSER WARN] ${text}`);
      }
    });

    page.on('response', (res) => {
      if (res.status() >= 400) {
        console.error(`[HTTP ${res.status()}] ${res.url()}`);
      }
    });

    page.on('requestfailed', (req) => {
      const url = req.url();
      const failure = req.failure()?.errorText || 'unknown failure';
      const isAppRequest =
        url.startsWith(SERVER_URL) ||
        url.startsWith('http://localhost') ||
        url.startsWith('http://127.0.0.1') ||
        url.includes('fonts.googleapis') ||
        url.includes('fonts.gstatic');
      if (isAppRequest) {
        results.failedRequests.push({ url, failure });
        console.error(`[APP REQUEST FAILED] ${url}: ${failure}`);
      }
    });

    // TEST 1: Initial load & metadata
    console.log(`\nTEST 1: Loading ${SERVER_URL}...`);
    const response = await page.goto(SERVER_URL, { waitUntil: 'networkidle0', timeout: 20000 });
    if (response && response.status() === 200) pass('Page loaded with HTTP 200');
    else fail(`Page failed to load: status ${response?.status()}`);

    const title = await page.title();
    if (title.includes('Rupam Ghosh') && title.includes('MERN Stack')) pass(`Title verified: "${title}"`);
    else fail(`Unexpected title: "${title}"`);

    // Check all images load cleanly
    const brokenImages = await page.evaluate(() => {
      return [...document.querySelectorAll('img')]
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.getAttribute('src'));
    });
    if (brokenImages.length === 0) pass('All images loaded cleanly (Debi Paints screenshot included)');
    else fail(`Broken images found: ${brokenImages.join(', ')}`);

    // TEST 2: Responsive checks across ALL 10 viewports (including section checks)
    console.log('\nTEST 2: Responsive Overflow Checks (10 viewports)...');
    const sectionIds = ['hero', 'about', 'skills', 'projects', 'experience', 'education', 'practice', 'contact'];
    for (const vp of viewports) {
      await page.setViewport({ width: vp.width, height: vp.height });
      await new Promise((r) => setTimeout(r, 250));

      const metrics = await page.evaluate((ids) => {
        const docOverflow = document.documentElement.scrollWidth > document.documentElement.clientWidth;
        const bodyOverflow = document.body.scrollWidth > document.body.clientWidth;
        const overflowingSections = [];
        for (const id of ids) {
          const el = document.getElementById(id);
          if (el && el.scrollWidth > window.innerWidth + 1) {
            overflowingSections.push(`${id} (${el.scrollWidth}px > ${window.innerWidth}px)`);
          }
        }
        return {
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
          docOverflow,
          bodyOverflow,
          overflowingSections
        };
      }, sectionIds);

      if (!metrics.docOverflow && !metrics.bodyOverflow && metrics.overflowingSections.length === 0) {
        pass(`${vp.name}: No horizontal overflow (${metrics.scrollWidth}px / ${metrics.clientWidth}px)`);
      } else {
        fail(`${vp.name}: Overflow detected — doc:${metrics.scrollWidth}/${metrics.clientWidth}, sections:${metrics.overflowingSections.join(', ')}`);
      }

      if (saveShotsDir && (vp.width === 375 || vp.width === 768 || vp.width === 1440)) {
        await page.evaluate(() => window.scrollTo(0, 0));
        await new Promise((r) => setTimeout(r, 200));
        await page.screenshot({ path: path.join(saveShotsDir, `hero-${vp.width}.png`) });
      }
      if (saveShotsDir && vp.width === 1440) {
        await page.evaluate(() => document.getElementById('projects')?.scrollIntoView({ behavior: 'instant' }));
        await new Promise((r) => setTimeout(r, 250));
        await page.screenshot({ path: path.join(saveShotsDir, 'projects-1440.png') });
        await page.evaluate(() => document.getElementById('skills')?.scrollIntoView({ behavior: 'instant' }));
        await new Promise((r) => setTimeout(r, 250));
        await page.screenshot({ path: path.join(saveShotsDir, 'skills-1440.png') });
        await page.evaluate(() => document.getElementById('practice')?.scrollIntoView({ behavior: 'instant' }));
        await new Promise((r) => setTimeout(r, 250));
        await page.screenshot({ path: path.join(saveShotsDir, 'practice-1440.png') });
      }
      if (saveShotsDir && vp.width === 320) {
        await page.evaluate(() => document.getElementById('projects')?.scrollIntoView({ behavior: 'instant' }));
        await new Promise((r) => setTimeout(r, 250));
        await page.screenshot({ path: path.join(saveShotsDir, 'projects-320.png') });
      }
    }

    // TEST 3: Hero content & quick copy email
    console.log('\nTEST 3: Hero Section & Copy Email...');
    await page.setViewport({ width: 1366, height: 768 });
    await page.evaluate(() => window.scrollTo(0, 0));
    await new Promise((r) => setTimeout(r, 200));

    const h1Text = await page.$eval('h1', (el) => el.innerText.trim());
    if (h1Text === 'Rupam Ghosh') pass('Hero H1 displays "Rupam Ghosh"');
    else fail(`Unexpected H1: "${h1Text}"`);

    const heroCopyBtn = await page.$('#hero button[title="Copy Email Address"]');
    if (heroCopyBtn) {
      await heroCopyBtn.click();
      await new Promise((r) => setTimeout(r, 300));
      pass('Hero copy email button is clickable');
    } else {
      fail('Hero copy email button not found');
    }

    // TEST 4: Desktop nav anchors
    console.log('\nTEST 4: Desktop Navigation Anchors...');
    for (const id of ['about', 'skills', 'projects', 'experience', 'education', 'practice', 'contact']) {
      const link = await page.$(`nav[aria-label="Main Navigation"] a[href="#${id}"]`);
      const target = await page.$(`#${id}`);
      if (link && target) {
        await link.click();
        await new Promise((r) => setTimeout(r, 250));
        pass(`Nav anchor #${id} exists and responds`);
      } else {
        fail(`Missing nav link or target section for #${id}`);
      }
    }

    // TEST 5: Mobile drawer open/close at 320px
    console.log('\nTEST 5: Mobile Drawer at 320px...');
    await page.setViewport({ width: 320, height: 640 });
    await page.evaluate(() => window.scrollTo(0, 0));
    await new Promise((r) => setTimeout(r, 250));
    const menuBtn = await page.$('button[aria-label="Open Navigation Menu"]');
    if (menuBtn) {
      await menuBtn.click();
      await new Promise((r) => setTimeout(r, 250));
      const drawer = await page.$('#mobile-nav-drawer');
      if (drawer) {
        pass('Mobile drawer opens on 320px viewport');
        const link = await page.$('nav[aria-label="Mobile Navigation"] a[href="#projects"]');
        if (link) {
          await link.click();
          await new Promise((r) => setTimeout(r, 250));
          const stillOpen = await page.$('#mobile-nav-drawer');
          if (!stillOpen) pass('Mobile drawer closes after selecting link');
          else fail('Mobile drawer stayed open after clicking link');
        }
      } else {
        fail('Mobile drawer did not open');
      }
    } else {
      fail('Mobile menu button not found on 320px');
    }

    // TEST 6: Resume modal fits 320px mobile & desktop, closes on Escape
    console.log('\nTEST 6: Resume Modal & Download Link...');
    await page.setViewport({ width: 320, height: 640 });
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await new Promise((r) => setTimeout(r, 200));
    const cvBtn = await page.evaluateHandle(() => {
      return [...document.querySelectorAll('header button')].find(
        (b) => b.offsetParent !== null && (b.innerText.includes('CV') || b.innerText.includes('Resume'))
      );
    });
    const cvEl = cvBtn.asElement();
    if (cvEl) {
      await cvEl.click();
      await new Promise((r) => setTimeout(r, 250));
      const modalFits = await page.evaluate(() => {
        const dialog = document.querySelector('div[role="dialog"][aria-labelledby="resume-modal-title"]');
        if (!dialog) return { ok: false, reason: 'missing' };
        const box = dialog.firstElementChild.getBoundingClientRect();
        const dl = dialog.querySelector('a[download]');
        return {
          ok: box.right <= window.innerWidth + 1 && box.left >= -1 && Boolean(dl),
          href: dl?.getAttribute('href'),
          download: dl?.getAttribute('download'),
          width: box.width
        };
      });
      if (modalFits.ok) pass(`Resume modal fits 320px (${Math.round(modalFits.width)}px) with download link (${modalFits.download})`);
      else fail(`Resume modal issue on 320px: ${JSON.stringify(modalFits)}`);
      await page.keyboard.press('Escape');
      await new Promise((r) => setTimeout(r, 200));
      const afterEsc = await page.$('div[role="dialog"][aria-labelledby="resume-modal-title"]');
      if (!afterEsc) pass('Resume modal closes on Escape');
      else fail('Resume modal stayed open after Escape');
    } else {
      fail('Header CV/Resume button not found');
    }

    // TEST 7: Projects filters, modal scrollability, and exact repo URLs
    console.log('\nTEST 7: Projects Filters, Modal & Exact Links...');
    await page.setViewport({ width: 1366, height: 768 });
    await page.evaluate(() => document.getElementById('projects')?.scrollIntoView());
    await new Promise((r) => setTimeout(r, 250));

    const projectLinks = await page.$$eval('#projects article a[href*="github.com"]', (els) => els.map((a) => a.href));
    for (const repo of expectedRepos) {
      if (projectLinks.includes(repo)) pass(`Verified project repo link: ${repo}`);
      else fail(`Missing project repo link: ${repo}`);
    }

    const demoLinks = await page.$$eval('#projects article a[href*="vercel.app"]', (els) => els.map((a) => a.href));
    if (demoLinks.some((u) => u.startsWith('https://mern-paint-shop.vercel.app'))) {
      pass('Debi Paints live demo link verified');
    } else {
      fail('Missing Debi Paints live demo link');
    }
    if (demoLinks.some((u) => u.startsWith('https://my-portfolio-sigma-one-k8ehr1xzlo.vercel.app'))) {
      pass('Portfolio live demo link verified');
    } else {
      fail('Missing Portfolio live demo link');
    }

    // Test filter pills
    const filterButtons = await page.$$('div[role="group"][aria-label="Project Categories"] button');
    if (filterButtons.length === 5) {
      await filterButtons[3].click(); // Java
      await new Promise((r) => setTimeout(r, 200));
      const javaCount = await page.$$eval('#projects article', (els) => els.length);
      if (javaCount === 3) pass('Java filter renders exactly 3 Java projects');
      else fail(`Expected 3 Java projects, got ${javaCount}`);
      await filterButtons[0].click(); // All
      await new Promise((r) => setTimeout(r, 200));
    } else {
      fail(`Expected 5 project filter buttons, got ${filterButtons.length}`);
    }

    // Open Debi Paints detail modal on 320px to confirm scrollability
    await page.setViewport({ width: 320, height: 640 });
    const detailsBtn = await page.$('#projects article button');
    if (detailsBtn) {
      await detailsBtn.click();
      await new Promise((r) => setTimeout(r, 250));
      const modalCheck = await page.evaluate(() => {
        const dialog = document.querySelector('div[role="dialog"][aria-labelledby="project-modal-title"]');
        if (!dialog) return { ok: false };
        const box = dialog.firstElementChild.getBoundingClientRect();
        return {
          ok: box.right <= window.innerWidth + 1 && box.height <= window.innerHeight + 1,
          width: box.width,
          height: box.height
        };
      });
      if (modalCheck.ok) pass('Project detail modal fits and scrolls inside 320px viewport');
      else fail(`Project detail modal overflowed 320px: ${JSON.stringify(modalCheck)}`);
      await page.keyboard.press('Escape');
      await new Promise((r) => setTimeout(r, 200));
    }

    // TEST 8: Contact form validation + mailto/tel links
    console.log('\nTEST 8: Contact Form & Links...');
    await page.setViewport({ width: 1366, height: 768 });
    await page.evaluate(() => document.getElementById('contact')?.scrollIntoView());
    await new Promise((r) => setTimeout(r, 250));

    const mailtoExists = await page.$('a[href="mailto:rupamghosh175@gmail.com"]');
    const telExists = await page.$('a[href="tel:+919475887833"]');
    if (mailtoExists) pass('Valid mailto link verified');
    else fail('Valid mailto link missing');
    if (telExists) pass('Valid tel link verified');
    else fail('Valid tel link missing');

    const submitBtn = await page.$('#contact form button[type="submit"]');
    if (submitBtn) {
      await submitBtn.click();
      await new Promise((r) => setTimeout(r, 200));
      const err1 = await page.$eval('#contact div[role="alert"]', (el) => el.innerText).catch(() => '');
      if (err1.includes('full name')) pass('Form catches empty submission');
      else fail(`Form empty validation unexpected: "${err1}"`);

      await page.type('#name', 'Recruiter Test');
      await page.type('#email', 'not-an-email');
      await page.type('#message', 'Hello Rupam');
      await submitBtn.click();
      await new Promise((r) => setTimeout(r, 200));
      const err2 = await page.$eval('#contact div[role="alert"]', (el) => el.innerText).catch(() => '');
      if (err2.includes('valid email')) pass('Form catches invalid email format');
      else fail(`Form email validation unexpected: "${err2}"`);

      await page.$eval('#email', (el) => { el.value = ''; });
      await page.type('#email', 'hiring@company.com');
      await submitBtn.click();
      await new Promise((r) => setTimeout(r, 250));
      const draftConfirm = await page.$('#contact button[type="button"]');
      if (draftConfirm) pass('Form valid submit shows mailto & clipboard draft fallback');
      else fail('Form valid submit feedback missing');
    }

    // TEST 9: Resume PDF served directly & matches updated file size
    console.log('\nTEST 9: Resume PDF Asset...');
    const pdfRes = await page.goto(`${SERVER_URL}/resume.pdf`, { waitUntil: 'networkidle0' });
    if (pdfRes && pdfRes.status() === 200) {
      const ct = pdfRes.headers()['content-type'];
      const cl = Number(pdfRes.headers()['content-length'] || 0);
      if (ct?.includes('application/pdf') && cl > 50000) {
        pass(`/resume.pdf served (HTTP 200, ${ct}, ${cl} bytes)`);
      } else {
        fail(`/resume.pdf unexpected headers: ${ct}, ${cl} bytes`);
      }
    } else {
      fail(`/resume.pdf failed: status ${pdfRes?.status()}`);
    }
  } catch (err) {
    fail(`Unhandled browser test error: ${err.message}`);
  } finally {
    if (browser) await browser.close();
    server.kill();
    try {
      fs.rmSync(tempProfileDir, { recursive: true, force: true });
    } catch {
      // ignore
    }
  }

  console.log('\n=========================================');
  console.log('       BROWSER AUTOMATION SUMMARY        ');
  console.log('=========================================');
  console.log(`Passed Tests: ${results.passed.length}`);
  console.log(`Failed Tests: ${results.failed.length}`);
  console.log(`Console Errors: ${results.consoleErrors.length}`);
  console.log(`Console Warnings: ${results.consoleWarnings.length}`);
  console.log(`Failed App Requests: ${results.failedRequests.length}`);

  if (results.failed.length > 0 || results.consoleErrors.length > 0 || results.failedRequests.length > 0) {
    process.exitCode = 1;
  }
}

runBrowserTests();
