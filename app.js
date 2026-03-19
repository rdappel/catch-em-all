

(async () => {

    const { getOriginalPokemonNames } = require('./pokemon')
    const puppeteer = require('puppeteer')
    
    const delay = ms => new Promise(resolve => setTimeout(resolve, ms))

    const browser = await puppeteer.launch({
        headless: false
    })

    await delay(2000)

    const pokemonNames = await getOriginalPokemonNames()

    console.log(pokemonNames)

    let delayForCapcha = true

    for (const { name } of pokemonNames) {
        const page = await browser.newPage()
        try {
            await page.goto(`https://www.google.com/search?q=${encodeURIComponent(name)}`, {
                waitUntil: 'domcontentloaded',
                timeout: 30000
            })
            await delay(delayForCapcha ? 45000 : 0)
            delayForCapcha = false

            // click on element with title="Catch Pokémon"
            await page.evaluate(() => {
                const catchButton = document.querySelector('[title="Catch Pokémon"]')
                if (catchButton) {
                    catchButton.click()
                } else {
                    console.warn('Catch Pokémon button not found')
                }
            })

             await delay(15000)
        } catch (error) {
            console.error(`Failed to load search for ${name}:`, error.message)
        } finally {
            if (!page.isClosed()) await page.close()
        }
    }

    await browser.close()

})()