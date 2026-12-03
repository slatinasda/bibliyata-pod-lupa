// Видео от Епизод 1: бутон върху картата и в hero отварят прозорец; YouTube не се зарежда преди клик.
const { test, expect } = require('@playwright/test');
const { EPISODES, sofiaToday } = require('../src/episodes');

const ID = 'OPx-aA-bzdU'; // видеото в hero и в голямия плейър (Епизод 5)

for (const [name, viewport] of [['desktop', { width: 1440, height: 900 }], ['mobile', { width: 390, height: 844 }]]) {
  test.describe(name, () => {
    test.use({ viewport });

    test('no YouTube request before click; card and hero buttons open and close the dialog', async ({ page }) => {
      const yt = [];
      page.on('request', (r) => { if (/youtube|ytimg|googlevideo/.test(r.url())) yt.push(r.url()); });
      await page.goto('/');
      await expect(page.locator('#ep-list .ep-play')).toHaveCount(5);
      expect(yt).toEqual([]);

      // отляво е: десктоп последните 3 минали епизода (+ следващият), мобилно текущият (последният минал)
      const left = await page.evaluate(() => { const l = document.getElementById('ep-list'); const r = l.getBoundingClientRect(); const c = [...l.children].find((el) => el.getBoundingClientRect().right > r.left + 20); return c.querySelector('.ep-no').textContent; });
      const nextIdx = EPISODES.findIndex((e) => e.date >= sofiaToday());
      const startIdx = Math.max(0, (nextIdx < 0 ? EPISODES.length : nextIdx) - (viewport.width < 640 ? 1 : 3));
      expect(left).toContain(String(EPISODES[startIdx].id).padStart(2, '0'));

      // карта на епизода
      await page.locator('#ep-list .ep-play').nth(4).scrollIntoViewIfNeeded();
      await page.locator('#ep-list .ep-play').nth(4).click();
      const dlg = page.locator('#vdlg');
      await expect(dlg).toBeVisible();
      await expect(dlg.locator('iframe')).toHaveAttribute('src', new RegExp('youtube-nocookie[.]com/embed/' + ID + '[?]autoplay=1'));
      const box = await dlg.locator('#vframe').boundingBox();
      expect(box.width).toBeLessThanOrEqual(viewport.width);
      expect(Math.abs(box.width / box.height - 16 / 9)).toBeLessThan(0.05);
      await page.keyboard.press('Escape');
      await expect(dlg).toBeHidden();
      await expect(dlg.locator('iframe')).toHaveCount(0);

      // плейър в страницата
      await page.locator('#player').scrollIntoViewIfNeeded();
      await page.locator('#player .player-play').click();
      await expect(page.locator('#player iframe')).toHaveAttribute('src', new RegExp('youtube-nocookie[.]com/embed/' + ID));
      await expect(page.getByText('Минал', { exact: true })).toHaveCount(0);

      // hero бутон
      await page.locator('.btn-watch').scrollIntoViewIfNeeded();
      await page.locator('.btn-watch').click();
      await expect(dlg.locator('iframe')).toHaveCount(1);
      await page.locator('#vclose').click();
      await expect(dlg).toBeHidden();
      await expect(dlg.locator('iframe')).toHaveCount(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);
    });
  });
}
