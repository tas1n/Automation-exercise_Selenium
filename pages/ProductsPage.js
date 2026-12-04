const { By, until } = require('selenium-webdriver');
const BasePage = require('./BasePage');

class ProductsPage extends BasePage {
  constructor(driver) {
    super(driver);
    this.searchInput = By.id('search_product');
    this.searchButton = By.id('submit_search');
    this.searchedProductsHeading = By.xpath("//*[contains(normalize-space(),'Searched Products')]");
    this.productCards = By.css('.features_items .product-image-wrapper');
    this.categoryWomen = By.css('a[href="#Women"]');
    this.categoryMen = By.css('a[href="#Men"]');
    this.categoryKids = By.css('a[href="#Kids"]');
    this.brandLinks = By.css('.brands-name a');
  }

  async open() {
    await this.driver.get('https://www.automationexercise.com/products');
    await this.driver.wait(until.elementLocated(this.searchInput), 15000);
  }

  async search(productName) {
    await this.type(this.searchInput, productName);
    await this.click(this.searchButton);
    await this.driver.wait(until.elementLocated(this.searchedProductsHeading), 10000);
  }

  async getProductCard(productName) {
    const cards = await this.driver.findElements(this.productCards);
    for (const card of cards) {
      const content = await card.getText();
      if (content.toLowerCase().includes(productName.toLowerCase())) return card;
    }
    throw new Error(`Product card not found: ${productName}`);
  }

  async addProductToCart(productName) {
    const card = await this.getProductCard(productName);
    const addButton = await card.findElement(By.css('.add-to-cart'));
    await this.driver.executeScript('arguments[0].scrollIntoView({block:"center"});', addButton);
    await addButton.click();
  }

  async openProductDetails(productName) {
    const card = await this.getProductCard(productName);
    const viewProduct = await card.findElement(By.css('a[href*="/product_details/"]'));
    await viewProduct.click();
  }

  async clickFirstCategory() {
    await this.click(this.categoryWomen);
  }

  async clickFirstBrand() {
    const brands = await this.driver.findElements(this.brandLinks);
    if (!brands.length) throw new Error('No brand links were found.');
    await brands[0].click();
  }
}

module.exports = ProductsPage;