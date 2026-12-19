import {test,expect} from '@playwright/test';

test('desktop disclosures are exclusive and dismiss on an outside pointer',async({page})=>{
 await page.setViewportSize({width:1536,height:960});await page.goto('/events');
 const menus=page.locator('.desktop-nav details'),community=menus.nth(0),learn=menus.nth(1);
 await community.locator('summary').click();await expect(community).toHaveAttribute('open','');
 await learn.locator('summary').click();await expect(learn).toHaveAttribute('open','');
 await expect(community).not.toHaveAttribute('open','');
 await page.locator('main').click({position:{x:4,y:4}});
 await expect(learn).not.toHaveAttribute('open','');
});

test('navigation and browser back do not retain an open dropdown',async({page})=>{
 await page.setViewportSize({width:1280,height:900});await page.goto('/events');
 const menu=page.locator('.desktop-nav details').first();
 await menu.locator('summary').click();await menu.getByRole('link',{name:'Events',exact:true}).click();
 await expect(menu).not.toHaveAttribute('open','');
 await menu.locator('summary').click();await menu.getByRole('link',{name:'Core team',exact:true}).click();
 await expect(page).toHaveURL(/\/team#core-team$/);await expect(page.locator('.site-header details[open]')).toHaveCount(0);
 await page.goBack();await expect(page.locator('.site-header details[open]')).toHaveCount(0);
});

test('keyboard focus leaving a menu dismisses it and Escape returns to its trigger',async({page})=>{
 await page.setViewportSize({width:1280,height:900});await page.goto('/events');
 const menu=page.locator('.desktop-nav details').nth(1),summary=menu.locator('summary');
 await summary.focus();await summary.press('Enter');await page.keyboard.press('Tab');
 await expect(menu.getByRole('link',{name:'Courses',exact:true})).toBeFocused();
 await page.keyboard.press('Escape');await expect(menu).not.toHaveAttribute('open','');await expect(summary).toBeFocused();
 await summary.press('Enter');await page.locator('.desktop-nav').getByRole('link',{name:'Events',exact:true}).last().focus();
 await expect(menu).not.toHaveAttribute('open','');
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

test('native desktop disclosure exclusivity works without JavaScript',async({browser})=>{
 const context=await browser.newContext({javaScriptEnabled:false,viewport:{width:1280,height:900}});const page=await context.newPage();
 await page.goto('/events');const menus=page.locator('.desktop-nav details');
 await menus.nth(0).locator('summary').click();await menus.nth(1).locator('summary').click();
 await expect(menus.nth(0)).not.toHaveAttribute('open','');await expect(menus.nth(1)).toHaveAttribute('open','');await context.close();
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
