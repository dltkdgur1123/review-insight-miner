const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const errors = [];
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (err) => errors.push(err.message));

  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: /쇼핑몰 리뷰/ }).click();
  await page.getByRole('heading', { name: 'Repeated issues' }).waitFor({ timeout: 5000 });
  const sampleResult = await page.getByText('FAQ candidates and reply drafts').isVisible();
  const textArea = page.locator('textarea');
  await textArea.fill('로그인이 자꾸 멈춥니다. 로딩이 너무 느립니다. 메뉴 위치를 찾기 어렵습니다. 환불 절차도 복잡합니다.');
  await page.getByRole('button', { name: '분석 실행' }).click();
  await page.getByText('로그인/로딩').first().waitFor({ timeout: 5000 });
  const directPasteResult = await page.getByRole('heading', { name: 'Improvement actions' }).isVisible();
  await page.getByRole('button', { name: '결과 복사' }).click();
  await page.getByRole('button', { name: '복사 완료' }).waitFor({ timeout: 5000 });
  await page.screenshot({ path: '/opt/data/review-insight-miner/qa-desktop.png', fullPage: true });

  const mobile = await browser.newPage({ viewport: { width: 390, height: 900 }, isMobile: true });
  const mobileErrors = [];
  mobile.on('console', (msg) => { if (msg.type() === 'error') mobileErrors.push(msg.text()); });
  mobile.on('pageerror', (err) => mobileErrors.push(err.message));
  await mobile.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await mobile.getByRole('button', { name: /고객 문의\/CS/ }).click();
  await mobile.getByRole('heading', { name: 'Repeated issues' }).waitFor({ timeout: 5000 });
  const mobileResult = await mobile.getByText('결과 복사').isVisible();
  await mobile.screenshot({ path: '/opt/data/review-insight-miner/qa-mobile.png', fullPage: true });

  await browser.close();
  const result = {
    sampleButtonShowsResult: sampleResult,
    directPasteAnalysisWorks: directPasteResult,
    copyButtonWorks: true,
    mobileShowsInputAndResult: mobileResult,
    consoleErrors: errors.concat(mobileErrors),
    screenshots: ['/opt/data/review-insight-miner/qa-desktop.png', '/opt/data/review-insight-miner/qa-mobile.png'],
  };
  console.log(JSON.stringify(result, null, 2));
  if (result.consoleErrors.length) process.exit(1);
})();
