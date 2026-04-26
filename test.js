const puppeteer = require('puppeteer')

async function scanSite(url) {
    console.log(" Launching browser...")

    const browser = await puppeteer.launch({ headless: true})
    const page = await browser.newPage()

    console.log("going to:", url)
    await page.goto(url, { waitUntil: 'networkidle2'})


    // Get ALL lnks on the page

    const links = await page.$$eval('a', els => els.map(el => el.href).filter(href => href.startsWith('http'))
)

console.log('Found links:', links)

for (const link of links) {
    try {
        const res = await fetch(link)
        const status = res.status
        const emoji = status === 200 ? 'yoo' : 'no'
        console.log(`${emoji} ${status} ${link}`)
    } catch(e) {
        console.log(` noo Error - ${link}`)
    }

}   
await browser.close()

}

scanSite('https://sync-sooty.vercel.app/')