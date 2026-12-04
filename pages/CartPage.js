const { By, until } = require('selenium-webdriver');
const BasePage = require('./BasePage');

class CartPage extends BasePage {
  constructor(driver) {
    super(driver);
    this.cartRows = By.css('#cart_info_table tbody tr');
    this.checkoutButton = By.css('a.check_out');
    this.emptyCartMessage = By.xpath("//*[contains(normalize-space(),'Cart is empty!')]");
    this.proceedLogin = By.css('a[href="/login"]');
  }

  async open() {
    await this.driver.get('https://www.automationexercise.com/view_cart');
  }

  async getRows() {
    return this.driver.findElements(this.cartRows);
  }

  async getRowByProductName(productName) {
    const rows = await this.getRows();
    for (const row of rows) {
      if ((await row.getText()).toLowerCase().includes(productName.toLowerCase())) return row;
    }
    throw new Error(`Cart row not found for ${productName}`);
  }

  async removeProduct(productName) {
    const row = await this.getRowByProductName(productName);
    await row.findElement(By.css('.cart_quantity_delete')).click();
  }

  async getRowText(productName) {
    const row = await this.getRowByProductName(productName);
    return row.getText();
  }

  async proceedToCheckout() {
    await this.click(this.checkoutButton);
  }
}

module.exports = CartPage;