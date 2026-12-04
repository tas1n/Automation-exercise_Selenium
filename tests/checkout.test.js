const assert = require('node:assert/strict');
const { By, until } = require('selenium-webdriver');
const { startTest, finishTest } = require('../utils/testLifecycle');
const testData = require('../utils/testData');
const LoginPage = require('../pages/LoginPage');
const ProductsPage = require('../pages/ProductsPage');
const CartPage = require('../pages/CartPage');
const CheckoutPage = require('../pages/CheckoutPage');

describe('Checkout and order confirmation E2E', function () {
  let driver;
  beforeEach(async function () { driver = await startTest(); });
  afterEach(async function () { await finishTest(driver, this.currentTest); });

  it('completes checkout and places an order using an existing account', async function () {
    const { email, password } = testData.existingUser;
    if (!email || !password) this.skip();

    const login = new LoginPage(driver);
    const products = new ProductsPage(driver);
    const cart = new CartPage(driver);
    const checkout = new CheckoutPage(driver);

    await login.open();
    await login.login(email, password);
    await driver.wait(until.elementLocated(By.css('a[href="/logout"]')), 15000);

    await products.open();
    await products.addProductToCart(testData.productToSearch);
    await driver.wait(until.elementLocated(By.css('.modal-content')), 10000);
    await driver.findElement(By.css('.modal-content a[href="/view_cart"]')).click();

    await cart.proceedToCheckout();
    await checkout.waitForCheckout();

    assert.ok(await driver.findElement(checkout.addressDetails).isDisplayed(), 'Delivery address should be visible');
    assert.ok(await driver.findElement(checkout.billingDetails).isDisplayed(), 'Billing address should be visible');

    await checkout.enterComment('Academic E2E automation order');
    await checkout.placeOrderNow();
    await driver.wait(until.urlContains('/payment'), 10000);
    await checkout.pay(testData.payment);

    assert.equal(await checkout.isVisible(checkout.orderPlaced, 15000), true, 'Order Placed confirmation should appear');

    // Invoice download is optional; verify the control only if the site renders it.
    if (await checkout.isVisible(checkout.downloadInvoice, 3000)) {
      console.log('Invoice download link is available on the order confirmation page.');
    }
  });
});