import { Page } from '@playwright/test';

export async function closeAdIfPresent(page: Page) {
  try {
    await page.evaluate(() => {
      const adSelectors = [
        'iframe[id^="aswift"]',
        'iframe[src*="ads"]',
        'ins.adsbygoogle',
        '.adsbygoogle',
        '.ad-slot',
        '.advertisement',
        '.vignette',
        '.ad-overlay',
        '.ad',
      ];
      adSelectors.forEach((sel) => {
        document.querySelectorAll(sel).forEach((el) => el.remove());
      });
      document.querySelectorAll('[style*="pointer-events"], [class*="overlay"]').forEach((el) => {
        try { (el as HTMLElement).style.pointerEvents = 'none'; } catch (e) {}
      });
    });

    const closeLocators = [
      'button:has-text("Close")',
      'button[aria-label="Close"]',
      '.close',
      '.dismiss',
      'button:has-text("×")',
    ];
    for (const sel of closeLocators) {
      const loc = page.locator(sel).first();
      if (await loc.count() > 0) {
        try { await loc.click({ force: true }); } catch (e) {}
      }
    }
  } catch (e) {
    // ignore any errors from ad removal
  }
}
