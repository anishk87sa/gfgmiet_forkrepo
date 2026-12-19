import {test,expect} from '@playwright/test';

test('the Learn disclosure dismisses on an outside pointer', async ({ page }) => {
  await page.setViewportSize({ width: 1536, height: 960 });
  await page.goto('/events');
  const learn = page.locator('.desktop-nav details');
  await learn.locator('summary').click();
  await expect(learn).toHaveAttribute('open', '');
  await page.locator('main').click({ position: { x: 4, y: 4 } });
  await expect(learn).not.toHaveAttribute('open', '');
});

test('navigation and browser back do not retain the Learn dropdown', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/events');
  const learn = page.locator('.desktop-nav details');
  await learn.locator('summary').click();
  await learn.getByRole('link', { name: 'Courses', exact: true }).click();
  await expect(page).toHaveURL(/\/courses$/);
  await expect(learn).not.toHaveAttribute('open', '');
  await page.goBack();
  await expect(page).toHaveURL(/\/events$/);
  await expect(learn).not.toHaveAttribute('open', '');
});

test('keyboard focus leaving Learn dismisses it and Escape returns to its trigger', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/events');
  const learn = page.locator('.desktop-nav details');
  const summary = learn.locator('summary');
  await summary.focus();
  await summary.press('Enter');
  await page.keyboard.press('Tab');
  await expect(learn.getByRole('link', { name: 'Courses', exact: true })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(learn).not.toHaveAttribute('open', '');
  await expect(summary).toBeFocused();
  await summary.press('Enter');
  await page.locator('.desktop-nav').getByRole('link', { name: 'Events', exact: true }).focus();
  await expect(learn).not.toHaveAttribute('open', '');
});

test('tablet menu dismisses outside and does not return open after changing layout',async({page})=>{
 await page.setViewportSize({width:960,height:900});await page.goto('/events');
 const menu=page.locator('.mobile-nav');await menu.locator('summary').click();await expect(menu).toHaveAttribute('open','');
 await page.locator('main').click({position:{x:4,y:4}});await expect(menu).not.toHaveAttribute('open','');
 await menu.locator('summary').click();await page.setViewportSize({width:1280,height:900});await page.setViewportSize({width:960,height:900});
 await expect(menu).not.toHaveAttribute('open','');
});

test('event metrics retain semantic and visible spacing on the shared card',async({page})=>{
 for(const path of ['/','/events']){
  await page.goto(path);const metrics=page.locator('.event-card-stats');
  await expect(metrics).toContainText('2,250 registrations');await expect(metrics).toContainText('731 registered teams');await expect(metrics).toContainText('12–21 Sep 2026');
  for(const width of [390,1280,1920]){
   await page.setViewportSize({width,height:960});
   const gaps=await metrics.locator(':scope > span').evaluateAll(items=>items.map(item=>{
    const value=item.querySelector('strong')!,label=[...item.childNodes].find(n=>n.nodeType===Node.TEXT_NODE&&n.textContent?.trim())!;
    const range=document.createRange();range.selectNodeContents(label);return range.getBoundingClientRect().left-value.getBoundingClientRect().right;
   }));
   for(const gap of gaps)expect(gap).toBeGreaterThanOrEqual(3);
  }
 }
});

test('Learn exposes working links without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();
  await page.goto('/events');
  const learn = page.locator('.desktop-nav details');
  await learn.locator('summary').click();
  await learn.getByRole('link', { name: 'Courses', exact: true }).click();
  await expect(page).toHaveURL(/\/courses$/);
  await context.close();
});

test('events and team pages each expose one primary page heading',async({page})=>{
 for(const path of ['/events','/team']){
  await page.goto(path);await expect(page.getByRole('heading',{level:1})).toHaveCount(1);await expect(page.getByRole('heading',{level:1})).toBeVisible();
 }
});

test('the event title arrow does not wrap onto a line by itself on mobile',async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto('/events');
 const bounds=await page.locator('.event-copy h3').evaluate(heading=>{
  const range=document.createRange();range.selectNodeContents(heading.firstChild!);
  const textRows=[...range.getClientRects()];return{lastTextBottom:textRows.at(-1)!.bottom,iconTop:heading.querySelector('svg')!.getBoundingClientRect().top};
 });
 expect(bounds.iconTop).toBeLessThan(bounds.lastTextBottom);
});
