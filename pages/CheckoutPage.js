const { By, until } = require('selenium-webdriver');
const BasePage = require('./BasePage');

class CheckoutPage extends BasePage {
  constructor(driver) {
    super(driver);
    this.addressDetails = By.css('#address_delivery');
    this.billingDetails = By.css('#address_invoice');
    this.comment = By.css('textarea[name="message"]');
    this.placeOrder = By.css('a[href="/payment"]');
    this.nameOnCard = By.css('[data-qa="name-on-card"]');
    this.cardNumber = By.css('[data-qa="card-number"]');
    this.cvc = By.css('[data-qa="cvc"]');
    this.expiryMonth = By.css('[data-qa="expiry-month"]');
    this.expiryYear = By.css('[data-qa="expiry-year"]');
    this.payButton = By.css('[data-qa="pay-button"]');
    this.orderPlaced = By.xpath("//*[contains(normalize-space(),'Order Placed!')]");
    this.downloadInvoice = By.css('a[href*="/download_invoice"]');
    this.continueButton = By.css('[data-qa="continue-button"]');
  }

  async waitForCheckout() {
    await this.driver.wait(until.elementLocated(this.addressDetails), 15000);
    await this.driver.wait(until.elementLocated(this.billingDetails), 15000);
  }

  async enterComment(comment) {
    await this.type(this.comment, comment);
  }

  async placeOrderNow() {
    await this.click(this.placeOrder);
  }

  async pay(payment) {
    await this.type(this.nameOnCard, payment.name);
    await this.type(this.cardNumber, payment.cardNumber);
    await this.type(this.cvc, payment.cvc);
    await this.type(this.expiryMonth, payment.month);
    await this.type(this.expiryYear, payment.year);
    await this.click(this.payButton);
  }
}

module.exports = CheckoutPage;