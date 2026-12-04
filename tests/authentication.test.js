const assert = require('node:assert/strict');
const { By, until } = require('selenium-webdriver');
const { startTest, finishTest } = require('../utils/testLifecycle');
const testData = require('../utils/testData');
const LoginPage = require('../pages/LoginPage');
const SignupPage = require('../pages/SignupPage');

describe('Authentication E2E', function () {
  let driver;
  beforeEach(async function () { driver = await startTest(); });
  afterEach(async function () { await finishTest(driver, this.currentTest); });

  it('registers a new user and deletes the account afterwards', async function () {
    const login = new LoginPage(driver);
    const signup = new SignupPage(driver);
    const user = testData.registrationUser;

    await login.open();
    await login.beginSignup(user.name, user.email);
    await driver.wait(until.urlContains('/signup'), 10000);
    await signup.completeRegistration(user);

    assert.equal(await signup.isVisible(signup.accountCreated, 15000), true, 'Account Created confirmation should appear');
    await signup.click(signup.continueButton);
    await driver.wait(until.elementLocated(signup.deleteAccount), 10000);
    await signup.click(signup.deleteAccount);
    assert.equal(await signup.isVisible(signup.accountDeleted, 10000), true, 'Account Deleted confirmation should appear');
  });

  it('rejects registration when an email address is already registered', async function () {
    const { email } = testData.existingUser;
    if (!email) this.skip();

    const login = new LoginPage(driver);
    await login.open();
    await login.beginSignup('Duplicate QA User', email);

    const error = await driver.wait(
      until.elementLocated(By.css('form[action="/signup"] p')),
      10000
    );
    assert.match(await error.getText(), /already exist/i);
  });

  it('shows an error for invalid login credentials', async function () {
    const login = new LoginPage(driver);
    await login.open();
    await login.login(`invalid.${Date.now()}@example.com`, 'WrongPassword123');
    const error = await driver.wait(until.elementLocated(By.css('form[action="/login"] p')), 10000);
    assert.match(await error.getText(), /incorrect|not exist/i);
  });

  it('logs in with configured valid credentials and logs out', async function () {
    const { email, password } = testData.existingUser;
    if (!email || !password) this.skip();

    const login = new LoginPage(driver);
    await login.open();
    await login.login(email, password);
    await driver.wait(until.elementLocated(By.css('a[href="/logout"]')), 15000);
    assert.equal(await driver.findElement(By.css('a[href="/logout"]')).isDisplayed(), true);
    await driver.findElement(By.css('a[href="/logout"]')).click();
    await driver.wait(until.urlContains('/login'), 10000);
    assert.match(await driver.getCurrentUrl(), /login/);
  });
});