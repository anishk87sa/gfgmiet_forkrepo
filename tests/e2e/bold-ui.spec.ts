import {test,expect} from "@playwright/test";
test("tablet widths retain an accessible navigation menu",async({page})=>{
 for(const width of [768,960]){
  await page.setViewportSize({width,height:900});await page.goto('/');
  const toggle=page.locator('.mobile-nav>summary');await expect(toggle).toBeVisible();
  await toggle.click();const menu=page.getByRole('navigation',{name:'Mobile navigation',exact:true});
  await expect(menu.getByRole('link',{name:'Events',exact:true})).toBeVisible();
  await page.keyboard.press('Escape');await expect(menu).not.toBeVisible();
 }
});
