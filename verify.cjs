const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright')
;(async()=>{
 const server=await (await import('vite')).createServer({server:{port:5173}})
 await server.listen();server.printUrls()
 const browser=await chromium.launch({channel:'chrome',headless:true})
 try{
 for(const width of [1440,390,768,320]){
 const page=await browser.newPage({viewport:{width,height:900}})
 page.setDefaultTimeout(4000)
 page.on('pageerror',e=>console.log(e.message))
 await page.goto(process.argv.includes('--file')?require('url').pathToFileURL('La-Encantada.html').href:server.resolvedUrls.local[0],{waitUntil:'domcontentloaded'})
 await page.waitForSelector('h1')
 await page.evaluate(()=>document.fonts.ready)
 console.log(width,await page.evaluate(()=>document.documentElement.scrollWidth))
 console.log(await page.evaluate(()=>[document.querySelector("picture img").naturalWidth,document.querySelector(".brand img").naturalWidth]));await page.screenshot({path:width+'.png'})
 await page.getByText('Agregar al pedido').first().click()
 await page.getByLabel('Sumar Miel de abeja').click()
 await page.locator('textarea').fill('Puriscal & café')
 await page.reload({waitUntil:'domcontentloaded'})
 await page.locator('.bag').click()
 console.log(decodeURIComponent(await page.locator('.green').getAttribute('href')))
 await page.getByLabel('Eliminar Miel de abeja').click()
 await page.getByText('Tu lista está vacía.').waitFor()
 await page.keyboard.press('Escape')
 await page.locator('.picture').first().click()
 await page.keyboard.press('ArrowRight')
 await page.getByText('Miel recién salida del panal').waitFor()
 await page.keyboard.press('Escape')
 await page.locator('summary').first().click()
 if(width<960){await page.locator('.burger').click();await page.locator('header nav a').nth(1).click()}
 await page.close()
 }
 }finally{await browser.close();await server.close()}
})().catch(e=>{console.error(e);process.exit(1)})
