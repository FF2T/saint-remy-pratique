import{test,expect}from'@playwright/test';import{readFileSync}from'node:fs';
const P=JSON.parse(readFileSync('site/publie.json','utf8'));
test.use({baseURL:'http://localhost:4174'});
test('le fichier public ne contient que de l\'officiel',()=>{expect(P.infos.every(i=>i.b==='o')).toBe(true);expect(JSON.stringify(P)).not.toMatch(/signal|habitant/i)});
// Horloge fixée au jour de la copie, pour que ces contrôles tiennent dans le temps.
const ouvrir=async(page,h='')=>{const err=[],hors=[];page.on('pageerror',e=>err.push(e.message));page.on('request',r=>{if(!r.url().startsWith('http://localhost:4174'))hors.push(r.url())});await page.clock.setFixedTime(new Date(P.maj+'T12:00:00+01:00'));await page.goto('/'+h);await expect(page.locator('.inf').first()).toBeVisible();return{err,hors}};
test('le site s\'ouvre sans Claude, sans erreur ni appel extérieur',async({page})=>{const x=await ouvrir(page);await expect(page.locator('#rub button')).toHaveCount(new Set(P.infos.map(i=>i.r)).size+1);expect(x.err).toEqual([]);expect(x.hors).toEqual([]);expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(360)});
test('les outils de relecture restent fermés',async({page})=>{await ouvrir(page,'#recap');for(const s of['#recap','#proposer','#rel'])await expect(page.locator(s)).toBeHidden();await expect(page.locator('[data-re]:visible,[data-old]')).toHaveCount(0)});
test('une sortie s\'ouvre et donne un fichier agenda',async({page})=>{await ouvrir(page);await page.click('#t-agenda');await page.locator('.ev .o').first().click();const[d]=await Promise.all([page.waitForEvent('download'),page.click('[data-i]')]);expect(d.suggestedFilename()).toMatch(/\.ics$/);expect(readFileSync(await d.path(),'utf8')).toContain('BEGIN:VEVENT')});
