import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { mkdir } from 'node:fs/promises';

const baseURL = process.env.BASE_URL || 'http://127.0.0.1:4173/';
const browser = await chromium.launch({ headless: true });
const results = [];
let failed = false;

await mkdir('screenshots', { recursive: true });

for (const target of [
  { name: 'desktop', viewport: { width: 1440, height: 1000 } },
  { name: 'mobile', viewport: { width: 412, height: 915 }, isMobile: true },
]) {
  const context = await browser.newContext({
    viewport: target.viewport,
    deviceScaleFactor: 1,
    isMobile: Boolean(target.isMobile),
    hasTouch: Boolean(target.isMobile),
  });
  const page = await context.newPage();
  const pageErrors = [];
  const failedRequests = [];

  page.on('pageerror', (error) => pageErrors.push(error.message));
  page.on('requestfailed', (request) => failedRequests.push(`${request.method()} ${request.url()} — ${request.failure()?.errorText}`));

  const response = await page.goto(baseURL, { waitUntil: 'networkidle' });
  if (!response?.ok()) throw new Error(`${target.name}: homepage returned ${response?.status()}`);

  const dimensions = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    height: document.documentElement.scrollHeight,
  }));

  if (dimensions.scrollWidth > dimensions.clientWidth + 1) {
    failed = true;
    pageErrors.push(`horizontal overflow: ${dimensions.scrollWidth}px > ${dimensions.clientWidth}px`);
  }

  if (target.isMobile) {
    await page.locator('.menu-toggle').click();
    await page.locator('#mobile-menu.open').waitFor({ state: 'visible' });
    const expanded = await page.locator('.menu-toggle').getAttribute('aria-expanded');
    if (expanded !== 'true') {
      failed = true;
      pageErrors.push('mobile menu did not expose aria-expanded=true');
    }
    await page.keyboard.press('Escape');
    await page.locator('#mobile-menu').waitFor({ state: 'hidden' });
  }

  await page.locator('#projetos').scrollIntoViewIfNeeded();
  await page.waitForTimeout(250);
  await page.locator('[data-project="0"]').click();
  await page.locator('#project-dialog').waitFor({ state: 'visible' });
  const firstTitle = await page.locator('#dialog-title').textContent();
  await page.locator('[data-dialog-nav="next"]').click();
  const secondTitle = await page.locator('#dialog-title').textContent();
  if (!firstTitle || !secondTitle || firstTitle === secondTitle) {
    failed = true;
    pageErrors.push('project dialog navigation did not update the project');
  }
  await page.locator('.dialog-close').click();
  await page.locator('#project-dialog').waitFor({ state: 'hidden' });

  const pageHeight = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < pageHeight; y += Math.round(target.viewport.height * 0.72)) {
    await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y);
    await page.waitForTimeout(70);
  }
  for (const item of await page.locator('.reveal').all()) {
    await item.scrollIntoViewIfNeeded();
    await page.waitForTimeout(25);
  }
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(150);

  const brokenImages = await page.evaluate(() =>
    [...document.images]
      .filter((image) => image.getAttribute('src') && (!image.complete || image.naturalWidth === 0))
      .map((image) => image.currentSrc || image.src),
  );
  if (brokenImages.length) {
    failed = true;
    pageErrors.push(`broken images: ${brokenImages.join(', ')}`);
  }

  const hiddenReveals = await page.locator('.reveal:not(.is-visible)').evaluateAll((elements) =>
    elements.map((element) => `${element.tagName}.${element.className}: ${element.textContent.trim().slice(0, 60)}`),
  );
  if (hiddenReveals.length > 0) {
    failed = true;
    pageErrors.push(`reveal elements remained hidden: ${hiddenReveals.join(' | ')}`);
  }

  const accessibility = await new AxeBuilder({ page }).analyze();
  const importantViolations = accessibility.violations.filter((violation) =>
    ['serious', 'critical'].includes(violation.impact),
  );
  if (importantViolations.length) failed = true;

  await page.screenshot({ path: `screenshots/m2s-${target.name}-scrolled.png`, fullPage: true });

  results.push({
    target: target.name,
    status: response.status(),
    documentHeight: dimensions.height,
    horizontalOverflow: dimensions.scrollWidth - dimensions.clientWidth,
    pageErrors,
    failedRequests,
    accessibilityViolations: accessibility.violations.map((violation) => ({
      id: violation.id,
      impact: violation.impact,
      nodes: violation.nodes.map((node) => ({
        target: node.target,
        html: node.html,
        failureSummary: node.failureSummary,
      })),
      help: violation.help,
    })),
  });

  await context.close();
}

await browser.close();
console.log(JSON.stringify(results, null, 2));
if (failed) process.exitCode = 1;
