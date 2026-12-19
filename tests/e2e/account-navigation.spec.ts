import {test,expect} from "@playwright/test";

test("public account probe is minimal and never cached",async({request})=>{
 const r=await request.get("/api/member/session");
 expect(r.status()).toBe(200);expect(r.headers()["cache-control"]).toBe("private, no-store");
 expect(await r.json()).toEqual({authenticated:false});
});
test("a returning member gets workspace actions across public navigation, not join-again prompts",async({page})=>{
 await page.route("**/api/member/session",r=>r.fulfill({json:{authenticated:true}}));
 await page.goto("/");const header=page.locator(".site-header");
 await expect(header.getByRole("link",{name:"My workspace",exact:true})).toBeVisible();
 await expect(header.getByRole("link",{name:"Join the community",exact:true})).toHaveCount(0);
 await expect(page.locator("main").getByRole("link",{name:"Join with MIET email",exact:true})).toHaveCount(0);
 await expect(page.locator(".site-footer").getByRole("link",{name:"Become a member",exact:true})).toHaveCount(0);
 await header.locator(".desktop-nav").getByRole("link",{name:"Events",exact:true}).click();
 await expect(header.getByRole("link",{name:"My workspace",exact:true})).toBeVisible();
 await expect(header.getByRole("link",{name:"Join the community",exact:true})).toHaveCount(0);
});
test("an account outage keeps public content usable without claiming the user must reconnect",async({page})=>{
 await page.route("**/api/member/session",r=>r.fulfill({status:503,json:{message:"private diagnostic"}}));
 await page.goto("/");
 const action=page.locator(".site-header").getByRole("link",{name:"Open workspace",exact:true});
 await expect(action).toHaveAttribute("title",/unavailable/i);
 await expect(page.getByRole("heading",{name:"Your next breakthrough starts at MIET.",exact:true})).toBeVisible();
 await expect(page.locator(".site-header").getByRole("link",{name:"Join the community",exact:true})).toHaveCount(0);
 await expect(page.getByText("private diagnostic",{exact:true})).toHaveCount(0);
});
test("a late member response cannot replace a newer confirmed guest state",async({page})=>{
 let mode="member",held:(()=>Promise<void>)|undefined;
 await page.route("**/api/member/session",async r=>{
  if(mode==="held"){await new Promise<void>(resolve=>{held=async()=>{await r.fulfill({json:{authenticated:true}});resolve();};});}
  else await r.fulfill({json:{authenticated:mode==="member"}});
 });
 await page.goto("/");const header=page.locator(".site-header");
 await expect(header.getByRole("link",{name:"My workspace",exact:true})).toBeVisible();
 mode="held";await page.evaluate(()=>document.dispatchEvent(new Event("visibilitychange")));
 await expect.poll(()=>!!held).toBe(true);
 mode="guest";await page.evaluate(()=>document.dispatchEvent(new Event("visibilitychange")));
 await expect(header.getByRole("link",{name:"Join the community",exact:true})).toBeVisible();
 await held!();
 await expect(header.getByRole("link",{name:"Join the community",exact:true})).toBeVisible();
});
test("organizer and unavailable-connection views do not ask to link student data again",async({page})=>{
 test.skip(!!process.env.BASE_URL);
 await page.goto("/preview/workspace?state=admin");
 await expect(page.getByRole("heading",{name:"Your organizer workspace.",exact:true})).toBeVisible();
 await expect(page.getByRole("button",{name:"Connect GFG",exact:true})).toHaveCount(0);
 await page.goto("/preview/workspace?state=connection-unavailable");
 await expect(page.getByRole("button",{name:"Connection unavailable",exact:true})).toBeVisible();
 await expect(page.getByRole("button",{name:"Connect GFG",exact:true})).toHaveCount(0);
 await expect(page.getByText("No GFG account linked",{exact:true})).toHaveCount(0);
});
test("the connected-profile dialog explains the saved connection rather than starting onboarding again",async({page})=>{
 test.skip(!!process.env.BASE_URL);await page.goto("/preview/workspace");
 await page.getByRole("button",{name:"GFG connected",exact:true}).click();
 const dialog=page.getByRole("dialog",{name:"Your GFG connection",exact:true});
 await expect(dialog.getByText("Your GFG connection is verified.",{exact:true})).toBeVisible();
 await expect(dialog.getByText("Verify your profile",{exact:true})).toHaveCount(0);
});
test("unloaded workspace learning is not presented as an empty learning history",async({page})=>{
 test.skip(!!process.env.BASE_URL);await page.goto('/preview/workspace');
 const card=page.locator('.workspace-stat').filter({hasText:'LEARNING PROGRESS'});
 await expect(card).toContainText('Not loaded');await expect(card).not.toContainText('Choose a path');
 await expect(page.getByRole('link',{name:'Check saved learning',exact:true})).toHaveAttribute('href','/learning');
});
