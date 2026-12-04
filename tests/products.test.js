const assert = require('node:assert/strict');
const { By, until } = require('selenium-webdriver');
const { startTest, finishTest } = require('../utils/testLifecycle');
const testData = require('../utils/testData');
const ProductsPage = require('../pages/ProductsPage');

describe('Product browsing and search', function () {
  let driver;
  beforeEach(async function () { driver = await startTest(); });
  afterEach(async function () { await finishTest(driver, this.currentTest); });

  it('opens the products page and displays product cards', async function () {
    const products = new ProductsPage(driver);
    await products.open();
    const cards = await driver.findElements(products.productCards);
    assert.ok(cards.length > 0, 'At least one product card should be displayed');
  });

  it('searches for a product and displays matching results', async function () {
    const products = new ProductsPage(driver);
    await products.open();
    await products.search(testData.productToSearch);
    const cards = await driver.findElements(products.productCards);
    const texts = await Promise.all(cards.map(card => card.getText()));
    assert.ok(texts.some(text => text.toLowerCase().includes(testData.productToSearch.toLowerCase())),
      `Search results should include ${testData.productToSearch}`);
  });

  it('opens a product detail page', async function () {
    const products = new ProductsPage(driver);
    await products.open();
    await products.openProductDetails(testData.productToSearch);
    await driver.wait(until.urlContains('/product_details/'), 10000);
    assert.match(await driver.getCurrentUrl(), /product_details/);
    assert.ok(await driver.findElement(By.css('.product-information')).isDisplayed());
  });

  it('opens a product category', async function () {
    const products = new ProductsPage(driver);
    await products.open();
    await products.clickFirstCategory();
    const categoryItems = await driver.findElements(By.css('#Women .panel-body a'));
    assert.ok(categoryItems.length > 0, 'Women category should show subcategories');
  });

  it('opens a brand listing', async function () {
    const products = new ProductsPage(driver);
    await products.open();
    await products.clickFirstBrand();
    await driver.wait(until.urlContains('/brand_products/'), 10000);
    assert.match(await driver.getCurrentUrl(), /brand_products/);
  });
});