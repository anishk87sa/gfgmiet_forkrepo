import {test,expect} from '@playwright/test';

test('desktop workspace navigation keeps the rail and marks Leaderboard active',async({page})=>{
 test.skip(!!process.env.BASE_URL);await page.setViewportSize({width:1280,height:900});await page.goto('/preview/workspace');
 const nav=page.getByRole('navigation',{name:'Workspace navigation',exact:true});await nav.getByRole('link',{name:'Leaderboard',exact:true}).click();
 await expect(page).toHaveURL(/\/preview\/workspace\?view=leaderboard$/);await expect(page.locator('.workspace-sidebar')).toBeVisible();
 await expect(nav.getByRole('link',{name:'Leaderboard',exact:true})).toHaveAttribute('aria-current','page');await expect(page.locator('.workspace-breadcrumb')).toContainText('Leaderboard');
 await expect(page.locator('.site-header')).toHaveCount(0);await expect(page.getByRole('link',{name:'Settings',exact:true})).toBeVisible();
 await nav.getByRole('link',{name:'Overview',exact:true}).click();await expect(page).toHaveURL(/\/preview\/workspace$/);await expect(page.locator('.workspace-sidebar')).toBeVisible();
});

test('mobile workspace Ranks stays active and retains the More menu',async({page})=>{
 test.skip(!!process.env.BASE_URL);await page.setViewportSize({width:390,height:844});await page.goto('/preview/workspace');
 const nav=page.getByRole('navigation',{name:'Mobile workspace navigation',exact:true});await nav.getByRole('link',{name:'Ranks',exact:true}).click();
 await expect(page).toHaveURL(/\/preview\/workspace\?view=leaderboard$/);await expect(nav).toBeVisible();await expect(nav.getByRole('link',{name:'Ranks',exact:true})).toHaveAttribute('aria-current','page');
 await nav.getByRole('button',{name:'More',exact:true}).click();const dialog=page.getByRole('dialog',{name:'Your workspace menu',exact:true});await expect(dialog.getByRole('link',{name:'Settings',exact:true})).toBeVisible();await page.keyboard.press('Escape');
});

test('visitors still receive exactly one public frame when changing leaderboard order',async({page})=>{
 await page.goto('/leaderboard');await expect(page.locator('.site-header')).toHaveCount(1);await expect(page.locator('.site-footer')).toHaveCount(1);await expect(page.locator('.workspace-sidebar')).toHaveCount(0);
 await page.getByRole('navigation',{name:'Leaderboard order',exact:true}).getByRole('link',{name:'Problems solved',exact:true}).click();await expect(page).toHaveURL(/order=solved/);
 await expect(page.locator('.site-header')).toHaveCount(1);await expect(page.locator('.workspace-sidebar')).toHaveCount(0);
});
