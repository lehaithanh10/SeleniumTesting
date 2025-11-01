const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');
describe('RegisterTest', function () {
    this.timeout(10000);
    let driver;
    beforeEach(async function () {
        driver = await new Builder().forBrowser('chrome').build();
    });
    afterEach(async function () {
    });
    let firstName = 'Hai Thanh';
    let lastName = 'Le';
    let phone = '0987654321';
    let email = `haithanh${new Date().getTime()}@gmail.com`;
    let password = 'Admin@123';
    let confirmPassword = 'Admin@123';
    it('User cannot register if password and confirm password do not match', async function () {
        confirmPassword = 'Admin@456';
        await driver.get('https://ecommerce-playground.lambdatest.io/index.php?route=account/register');
        await driver.findElement(By.id('input-firstname')).sendKeys(firstName);
        await driver.findElement(By.id('input-lastname')).sendKeys(lastName);
        await driver.findElement(By.id('input-telephone')).sendKeys(phone);
        await driver.findElement(By.id('input-email')).sendKeys(email);
        await driver.findElement(By.id('input-password')).sendKeys(password);
        await driver.findElement(By.id('input-confirm')).sendKeys(confirmPassword);
        await driver.findElement(By.css('label[for="input-agree"]')).click();
        await driver.findElement(By.css('input[value="Continue"]')).click();
        const currentUrl = await driver.getCurrentUrl();
        assert.ok(currentUrl.includes('route=account/register'), 'User should remain on registration page');
        const failMessage = await driver.findElement(By.className('text-danger')).getText();
        assert.ok(failMessage.includes('Password confirmation does not match password!'),
            'Error should include the password mismatch message');
    });
    it('User cannot register if password is less than 4 characters', async function () {
        password = '123';
        await driver.get('https://ecommerce-playground.lambdatest.io/index.php?route=account/register');
        await driver.findElement(By.id('input-firstname')).sendKeys(firstName);
        await driver.findElement(By.id('input-lastname')).sendKeys(lastName);
        await driver.findElement(By.id('input-telephone')).sendKeys(phone);
        await driver.findElement(By.id('input-email')).sendKeys(email);
        await driver.findElement(By.id('input-password')).sendKeys(password);
        await driver.findElement(By.id('input-confirm')).sendKeys(password);
        await driver.findElement(By.css('label[for="input-agree"]')).click();
        await driver.findElement(By.css('input[value="Continue"]')).click();
        const currentUrl = await driver.getCurrentUrl();
        assert.ok(currentUrl.includes('route=account/register'), 'User should remain on registration page');
        const failMessage = await driver.findElement(By.className('text-danger')).getText();
        assert.ok(failMessage.includes('Password must be between 4 and 20 characters!'),
            'Expected error message about password length');
    });
    it.only('User cannot register if they enter a string as phone number', async function () {
        phone = 'invalidPhone';
        await driver.get('https://ecommerce-playground.lambdatest.io/index.php?route=account/register');
        await driver.findElement(By.id('input-firstname')).sendKeys(firstName);
        await driver.findElement(By.id('input-lastname')).sendKeys(lastName);
        await driver.findElement(By.id('input-telephone')).sendKeys(phone);
        await driver.findElement(By.id('input-email')).sendKeys(email);
        await driver.findElement(By.id('input-password')).sendKeys(password);
        await driver.findElement(By.id('input-confirm')).sendKeys(password);
        await driver.findElement(By.css('label[for="input-agree"]')).click();
        await driver.findElement(By.css('input[value="Continue"]')).click();
        const currentUrl = await driver.getCurrentUrl();
        assert.ok(currentUrl.includes('route=account/register'), 'User should remain on registration page');
        const errors = await driver.findElements(By.css('.text-danger'));
        let hasPhoneError = false;
        for (const e of errors) {
            const text = (await e.getText()).toLowerCase();
            if (text.includes('telephone') || text.includes('phone')) hasPhoneError = true;
        }
        assert.ok(hasPhoneError, 'Expected error message related to invalid phone number');
    });
});