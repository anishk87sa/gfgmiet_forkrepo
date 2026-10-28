import {test,expect} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
test("workspace hierarchy stays bold, legible and restrained at desktop and mobile sizes",async({page})=>{
 test.skip(!!process.env.BASE_URL);await page.emulateMedia({reducedMotion:"reduce"});
 for(const width of [390,1280]){
  await page.setViewportSize({width,height:900});await page.goto('/preview/workspace');
  const weight=await page.locator('.stat-number').first().evaluate(el=>Number(getComputedStyle(el).fontWeight));
  expect(weight).toBeGreaterThanOrEqual(600);
  const bounds=await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,gradients:[...document.querySelectorAll('main *')].filter(el=>getComputedStyle(el).backgroundImage.includes('gradient')).length}));
  expect(bounds.scroll).toBeLessThanOrEqual(bounds.width);expect(bounds.gradients).toBeLessThanOrEqual(1);
  const results=await new AxeBuilder({page}).analyze();expect(results.violations.filter(v=>v.impact==='serious'||v.impact==='critical')).toEqual([]);
 }
});
test("tablet widths retain an accessible navigation menu",async({page})=>{
 for(const width of [768,960]){
  await page.setViewportSize({width,height:900});await page.goto('/');
  const toggle=page.locator('.mobile-nav>summary');await expect(toggle).toBeVisible();
  await toggle.click();const menu=page.getByRole('navigation',{name:'Mobile navigation',exact:true});
  await expect(menu.getByRole('link',{name:'Leaderboard',exact:true})).toBeVisible();
  await page.keyboard.press('Escape');await expect(menu).not.toBeVisible();
 }
});
