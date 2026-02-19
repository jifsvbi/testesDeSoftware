const { Builder, Browser, By, Key, until } = require('selenium-webdriver')

const iniciarTeste = async () => {
    let driver = await new Builder().forBrowser(Browser.CHROME).build()

    await driver.get("https://http.cat");
    const urls = await driver.findElements(By.css('li a'));
    console.log(urls.length);

    const href = [];

    for (var elemento of urls) {
        var url = await elemento.getAttribute('href');
        href.push(url);
    }

    console.log(href);

    for (var url of href) {
        await driver.get(url);
    }

    await driver.close();

}
iniciarTeste();