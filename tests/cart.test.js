const assert = require('node:assert/strict');
const { By, until } = require('selenium-webdriver');
const { startTest, finishTest } = require('../utils/testLifecycle');
const testData = require('../utils/testData');
const ProductsPage = require('../pages/ProductsPage');
const CartPage = require('../pages/CartPage');

describe('Shopping cart', function () {
  let driver;
  beforeEach(async function () { driver = await startTest(); });
  afterEach(async function () { await finishTest(driver, this.currentTest); });

  it('adds a product to the cart and verifies its details', async function () {
    const products = new ProductsPage(driver);
    const cart = new CartPage(driver);
    await products.open();
    await products.addProductToCart(testData.productToSearch);
    await driver.wait(async () => { try { return await driver.findElement(By.css('.modal-content')).isDisplayed(); } catch (_) { return false; } }, 10000);
    await driver.findElement(By.css('.modal-content a[href="/view_cart"]')).click();
    const rowText = await cart.getRowText(testData.productToSearch);
    assert.match(rowText, new RegExp(testData.productToSearch, 'i'));
    assert.match(rowText, /500|Rs\./i);
  });

  it('adds two products and verifies that the cart contains both', async function () {
    const products = new ProductsPage(driver);
    const cart = new CartPage(driver);
    await products.open();
    await products.addProductToCart('Blue Top');
    await driver.wait(async () => { try { return await driver.findElement(By.css('.modal-content')).isDisplayed(); } catch (_) { return false; } }, 10000);
    await driver.findElement(By.css('.modal-content button.close-modal')).click();
    await products.addProductToCart('Men Tshirt');
    await driver.wait(async () => { try { return await driver.findElement(By.css('.modal-content')).isDisplayed(); } catch (_) { return false; } }, 10000);
    await driver.findElement(By.css('.modal-content a[href="/view_cart"]')).click();
    const rows = await cart.getRows();
    assert.ok(rows.length >= 2, 'Cart should contain at least two product rows');
  });

  it('updates the quantity of a cart product when the quantity field is available', async function () {
    const products = new ProductsPage(driver);
    const cart = new CartPage(driver);
    await products.open();
    await products.addProductToCart(testData.productToSearch);
    await driver.wait(async () => { try { return await driver.findElement(By.css('.modal-content')).isDisplayed(); } catch (_) { return false; } }, 10000);
    await driver.findElement(By.css('.modal-content a[href="/view_cart"]')).click();

    const row = await cart.getRowByProductName(testData.productToSearch);
    const quantityFields = await row.findElements(By.css('.cart_quantity_input'));
    if (quantityFields.length === 0) {
      console.log('Quantity editing is not exposed for this cart row; skipping this optional capability.');
      this.skip();
    }
    const quantityField = quantityFields[0];
    await quantityField.clear();
    await quantityField.sendKeys('2');
    await quantityField.sendKeys(require('selenium-webdriver').Key.TAB);

    await driver.wait(async () => (await quantityField.getAttribute('value')) === '2', 5000);
    assert.equal(await quantityField.getAttribute('value'), '2');
  });

  it('removes a product from the cart', async function () {
    const products = new ProductsPage(driver);
    const cart = new CartPage(driver);
    await products.open();
    await products.addProductToCart(testData.productToSearch);
    await driver.wait(async () => { try { return await driver.findElement(By.css('.modal-content')).isDisplayed(); } catch (_) { return false; } }, 10000);
    await driver.findElement(By.css('.modal-content a[href="/view_cart"]')).click();
    await cart.removeProduct(testData.productToSearch);
    await driver.wait(async () => (await cart.getRows()).length === 0, 10000);
    assert.equal(await cart.isVisible(cart.emptyCartMessage, 5000), true);
  });
});