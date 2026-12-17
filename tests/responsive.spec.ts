import { expect, test, type Page } from '@playwright/test';
import { readdirSync } from 'node:fs';
import { posts } from '../data/blog';

// Off by default. Turn on with `npm run test:responsive` (sets RUN_RESPONSIVE=1).
test.skip(!process.env.RUN_RESPONSIVE, 'Responsive tests are off. Run `npm run test:responsive` to turn them on.');

const portrait = [320, 375, 390, 425, 640, 768, 820, 1024, 1280, 1366, 1440, 1536, 1920, 2560];
const landscape = [[568, 320], [667, 375], [844, 390], [932, 430], [1180, 820]];
const sizes = [...portrait.map((width) => [width, width < 640 ? 800 : width < 1024 ? 1100 : 900]), ...landscape];

// Every page in the app folder, plus one that does not exist
const pages = readdirSync('app', { recursive: true, encoding: 'utf8' })
  .filter((file) => file.endsWith('page.tsx'))
  .map((file) => `/${file.replace(/\/?page\.tsx$/, '')}`)
  .flatMap((path) => (path.includes('[slug]') ? posts.map(({ slug }) => path.replace('[slug]', slug)) : path))
  .concat('/no-such-page');

/** Pop-ups open by themselves on the home page. Keep them shut unless a test is about them. */
const blockPopups = (page: Page) =>
  page.addInitScript(() => {
    const open = HTMLDialogElement.prototype.showModal;
    HTMLDialogElement.prototype.showModal = function () {
      if (this.getAttribute('aria-label') === 'Menu') open.call(this);
    };
  });

/** Layout faults on the page as it is now, in words. */
const findFaults = (page: Page) =>
  page.evaluate(() => {
    const faults = new Set<string>();
    const screen = document.documentElement.clientWidth;
    const name = (el: Element) =>
      `<${el.tagName.toLowerCase()}> "${(el.getAttribute('aria-label') ?? el.textContent ?? '').trim().slice(0, 40)}"`;
    if (document.documentElement.scrollWidth > screen) faults.add(`page scrolls sideways by ${document.documentElement.scrollWidth - screen}px`);

    // Slides waiting beside a slider are meant to be off screen
    const inSlider = (el: Element) => {
      const track = el.closest('.carousel-track');
      return track && track.scrollWidth > track.clientWidth + 1;
    };

    for (const el of document.querySelectorAll<HTMLElement>('body *')) {
      if (inSlider(el)) continue;
      const box = el.getBoundingClientRect();
      if (!box.width || !box.height || !el.checkVisibility({ visibilityProperty: true }) || el.closest('.sr-only, nextjs-portal')) continue;
      const ownText = [...el.childNodes].some((node) => node.nodeType === 3 && node.textContent?.trim());

      if (ownText) {
        const range = document.createRange();
        range.selectNodeContents(el);
        const text = range.getBoundingClientRect();
        if (text.right > screen + 1 || text.left < -1) faults.add(`text runs off screen: ${name(el)}`);
        const parent = el.parentElement!.getBoundingClientRect();
        if (getComputedStyle(el).display !== 'inline' && text.right > Math.max(box.right, parent.right) + 2) faults.add(`text wider than its box: ${name(el)}`);
      }
      if (el instanceof HTMLImageElement && el.naturalWidth) {
        const stretched = Math.abs(box.width / box.height / (el.naturalWidth / el.naturalHeight) - 1) > 0.02;
        if (stretched && getComputedStyle(el).objectFit === 'fill') faults.add(`stretched image: ${el.alt}`);
      }
      if (el.matches('a, button, summary, input, select, textarea')) {
        // Links inside a sentence are exempt, as in WCAG 2.5.8
        const inSentence = el.tagName === 'A' && getComputedStyle(el).display === 'inline' && el.closest('p');
        if (!inSentence && (box.height < 43.5 || box.width < 35.5)) faults.add(`small touch target ${Math.round(box.width)}x${Math.round(box.height)}: ${name(el)}`);
      }
    }
    for (const label of document.querySelectorAll('header .page-gutter :is(nav summary, nav > a, a[title] > span)')) {
      if (label.getBoundingClientRect().height > 70 || (label.tagName === 'SPAN' && label.getBoundingClientRect().height > 30)) faults.add(`header label wraps: ${name(label)}`);
    }
    // Logo, links and buttons in the bar must not touch
    const bar = [...document.querySelectorAll('header .page-gutter > div > :not(dialog)')].map((el) => el.getBoundingClientRect()).filter((box) => box.width);
    bar.forEach((box, i) => {
      if (i && box.left < bar[i - 1].right + 8) faults.add('header items overlap');
      if (box.right > screen) faults.add('header runs off screen');
    });
    return [...faults];
  });

for (const [width, height] of sizes) {
  test(`every page fits ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await blockPopups(page);
    for (const path of pages) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      expect.soft(await findFaults(page), `${path} at ${width}px`).toEqual([]);
    }
  });

  test(`navigation works at ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await blockPopups(page);
    await page.goto('/contact-us');
    if (width >= 1280) {
      const nav = page.getByRole('navigation', { name: 'Main navigation' });
      await expect(page.getByRole('button', { name: 'Open menu' })).toBeHidden();
      for (const label of ['About Us', 'Academics', 'Facilities']) {
        await nav.locator('summary', { hasText: label }).click();
        await expect(nav.locator('details[open]')).toHaveCount(1);
        const box = (await nav.locator('details[open] > div').boundingBox())!;
        expect(box.x).toBeGreaterThanOrEqual(0);
        expect(box.x + box.width).toBeLessThanOrEqual(width);
      }
      await nav.getByRole('link', { name: 'Infrastructure' }).click();
    } else {
      await page.getByRole('button', { name: 'Open menu' }).click();
      const menu = page.getByRole('dialog', { name: 'Menu' });
      await menu.locator('summary', { hasText: 'Facilities' }).click();
      expect.soft(await findFaults(page)).toEqual([]);
      await menu.getByRole('link', { name: 'Apply Now' }).scrollIntoViewIfNeeded();
      await expect(menu.getByRole('link', { name: 'Apply Now' })).toBeInViewport();
      await menu.getByRole('link', { name: 'Infrastructure' }).click();
      await expect(menu).toBeHidden();
    }
    await expect(page).toHaveURL(/infrastructure-overview/);
  });

  test(`back to top works at ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await blockPopups(page);
    await page.goto('/');
    const button = page.getByRole('button', { name: 'Back to top' });
    await expect(button).toBeHidden();
    // It never covers buttons, such as slider arrows, or the links marked to keep clear
    const length = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < length; y += height / 3) {
      await page.evaluate((top) => window.scrollTo(0, top), y);
      await page.waitForTimeout(150);
      const covered = await page.evaluate(() => {
        const spot = document.querySelector('[aria-label="Back to top"]')!;
        if (getComputedStyle(spot).pointerEvents === 'none') return null;
        const box = spot.getBoundingClientRect();
        const under = document.elementsFromPoint(box.x + box.width / 2, box.y + box.height / 2).find((el) => !spot.contains(el) && el.closest('button, [data-keep-clear] a'));
        const control = under?.closest('button, a');
        return control ? control.getAttribute('aria-label') || control.textContent : null;
      });
      expect.soft(covered, `scrolled to ${y}px`).toBeNull();
    }
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 2));
    await expect(button).toBeVisible();
    await button.click();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
    await expect(button).toBeHidden();
  });

  test(`pop-up and inquiry form work at ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/');
    const popup = page.getByRole('dialog', { name: 'Admissions are open' });
    await expect(popup).toBeVisible();
    // Opening by itself must not outline a button
    await expect(popup).toBeFocused();
    // Measure it once its entrance has finished
    await popup.evaluate((el) => Promise.all(el.getAnimations().map((item) => item.finished)));
    const box = (await popup.boundingBox())!;
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(width);
    expect(box.y + box.height).toBeLessThanOrEqual(height);
    await popup.getByRole('link', { name: 'Apply Now' }).scrollIntoViewIfNeeded();
    // The close button must stay reachable after scrolling inside the pop-up
    await expect(popup.getByRole('button', { name: 'Close' })).toBeInViewport({ ratio: 1 });
    await popup.getByRole('button', { name: 'Close' }).click();
    await expect(popup).toBeHidden();

    const form = page.locator('form', { hasText: 'Mobile number' });
    await form.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    const brochure = page.getByRole('dialog', { name: 'Get the school brochure' });
    if (await brochure.isVisible()) await page.keyboard.press('Escape');
    await form.getByLabel('Student or parent name').fill('Test Parent');
    await form.getByLabel('Mobile number').fill('9000000000');
    await form.getByLabel('Class seeking admission').selectOption({ index: 1 });
    await form.getByLabel('Your query').fill('Test');
    expect(await form.evaluate((el: HTMLFormElement) => el.checkValidity())).toBe(true);
    // A trial click scrolls to the button and fails if anything covers it
    await form.getByRole('button', { name: 'Email your inquiry' }).click({ trial: true });
  });

  if (width < 640) {
    test(`reduced motion is respected at ${width}x${height}`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await blockPopups(page);
      await page.goto('/');
      // Colour and size changes of small controls are fine; movement is not
      const moving = await page.evaluate(() =>
        document.getAnimations().map((item) => (item instanceof CSSTransition ? item.transitionProperty : (item as CSSAnimation).animationName))
          .filter((name) => !/color|width/.test(name)),
      );
      expect(moving).toEqual([]);
    });

    test(`animations finish cleanly at ${width}x${height}`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await blockPopups(page);
      await page.goto('/');
      const zoom = () => page.locator('.hero-photo').first().evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).a);
      await expect.poll(zoom).toBeGreaterThan(1.01);
      const length = await page.evaluate(() => document.body.scrollHeight);
      for (let y = 0; y < length; y += height / 2) {
        await page.evaluate((top) => window.scrollTo(0, top), y);
        await page.waitForTimeout(120);
        expect(await page.evaluate(() => document.documentElement.scrollWidth), `sideways scroll at ${y}px`).toBe(width);
      }
      await page.waitForTimeout(1500);
      const hidden = await page.evaluate(() =>
        [...document.querySelectorAll('[data-state="wait"], [data-reveal]:not(.carousel-track)')]
          .filter((el) => el.getAttribute('data-state') === 'wait' || getComputedStyle(el).opacity !== '1')
          .map((el) => el.textContent?.slice(0, 40)),
      );
      expect(hidden).toEqual([]);
    });

    test(`strengths change by themselves at ${width}x${height}`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await blockPopups(page);
      await page.goto('/');
      const controls = page.getByRole('group', { name: 'Choose a strength' });
      await controls.scrollIntoViewIfNeeded();
      for (const title of ['Modern infrastructure', 'Value-based education', 'Safe transport fleet', 'Expert faculty']) {
        await expect(controls.getByRole('button', { name: new RegExp(title, 'i') })).toHaveAttribute('aria-current', 'true', { timeout: 8000 });
        // Only the current one can be seen
        await expect(async () => {
          const seen = await page.locator('h3', { hasText: new RegExp(title, 'i') }).evaluate((h3) => {
            const cards = [...h3.parentElement!.parentElement!.children];
            return cards.filter((card) => getComputedStyle(card).opacity === '1').map((card) => card === h3.parentElement);
          });
          expect(seen).toEqual([true]);
        }).toPass({ timeout: 2500 });
      }
    });

    for (const [name, slides] of [['Whole-child development', 5], ['What parents and alumni say', 3]] as const) test(`slider "${name}" works at ${width}x${height}`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await blockPopups(page);
      await page.goto('/');
      const slider = page.getByRole('region', { name });
      await expect(slider.getByRole('button', { name: 'Previous' })).toBeDisabled();
      await slider.getByRole('list').evaluate((list) => list.scrollIntoView({ block: 'center' }));
      for (let i = 1; i < slides; i++) {
        // Pressed directly: Playwright's own click may scroll the page first
        await slider.getByRole('button', { name: 'Next' }).evaluate((button: HTMLElement) => button.click());
        await expect(slider.getByRole('listitem').nth(i)).toBeInViewport({ ratio: 0.5 });
      }
      await expect(slider.getByRole('button', { name: 'Next' })).toBeDisabled();
    });
  }

  test(`banner headlines stay clear at ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await blockPopups(page);
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    const photos = page.getByRole('group', { name: 'Banner photos' }).getByRole('button', { name: /^Show photo/ });
    for (let i = 0; i < (await photos.count()); i++) {
      // Pressed directly: Playwright's own click may scroll the page first
      await photos.nth(i).evaluate((button: HTMLElement) => button.click());
      await expect(photos.nth(i)).toHaveAttribute('aria-current', 'true');
      expect(await page.evaluate(() => window.scrollY)).toBe(0);
      const faults = await page.evaluate(() => {
        const letters = [...document.querySelectorAll('.hero-headline .type-letter')].map((el) => el.getBoundingClientRect());
        // Line height, because a letter's own box includes empty space above and below
        const lines = [...document.querySelectorAll('.hero-headline .block')].map((el) => el.getBoundingClientRect());
        const text = {
          left: Math.min(...letters.map((box) => box.left)), right: Math.max(...letters.map((box) => box.right)),
          top: Math.min(...lines.map((box) => box.top)), bottom: Math.max(...lines.map((box) => box.bottom)),
        };
        const hits = (el: Element) => {
          const box = el.getBoundingClientRect();
          return text.left < box.right && text.right > box.left && text.top < box.bottom && text.bottom > box.top;
        };
        const found: string[] = [];
        if (hits(document.querySelector('header .bg-white')!)) found.push('headline under header');
        if (hits(document.querySelector('main section .glass')!)) found.push('headline under notices');
        if (hits(document.querySelector('[aria-label="Banner photos"]')!)) found.push('headline over indicators');
        if (text.left < 0 || text.right > document.documentElement.clientWidth) found.push('headline off screen');
        return found;
      });
      expect.soft(faults, `photo ${i + 1}`).toEqual([]);
    }
  });
}
