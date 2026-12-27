import{test,expect}from'@playwright/test';
const titres=p=>p.locator('.inf h3').allTextContents();
test('la une montre le frais et cache le froid et l\'expiré',async({page})=>{await page.goto('/');await expect(page.locator('.inf')).toHaveCount(3);expect((await titres(page)).join()).not.toMatch(/guichet|expirée/)});
test('une info ancienne repasse à confirmer',async({page})=>{await page.goto('/');await page.click('#bar [data-r="Écoles"]');await expect(page.locator('.inf .bd')).toHaveText('À confirmer')});
test('« poubelle » trouve les déchets',async({page})=>{await page.goto('/');await page.fill('#iq','poubelle');await expect(page.locator('.inf')).toHaveCount(1)});
test('un relecteur trie, valide et publie',async({page})=>{await page.goto('/');await page.click('#rel');await page.click('#tri');await page.click('[data-ok]');await page.click('#ret');await expect(page.locator('.inf h3',{hasText:'Tri simulé'})).toBeVisible()});
test('une info périmée se retire et se remet',async({page})=>{await page.goto('/');await page.locator('[data-old]').first().click();await expect(page.locator('.inf')).toHaveCount(2);await page.click('#rel');await page.click('[data-back]');await page.click('#ret');await expect(page.locator('.inf')).toHaveCount(3)});
test('un lecteur n\'a pas accès à la relecture',async({page})=>{await page.goto('/?lecteur#recap');await expect(page.locator('.inf')).toHaveCount(3);await expect(page.locator('#rel')).toBeHidden();await expect(page.locator('#recap')).toBeHidden();await expect(page.locator('[data-old]')).toHaveCount(0)});
test('rien ne déborde sur un petit téléphone',async({page})=>{await page.goto('/');expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(360)});
