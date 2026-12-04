const { By } = require('selenium-webdriver');
const BasePage = require('./BasePage');

class SignupPage extends BasePage {
  constructor(driver) {
    super(driver);
    this.titleMr = By.id('id_gender1');
    this.titleMrs = By.id('id_gender2');
    this.password = By.css('[data-qa="password"]');
    this.day = By.css('[data-qa="days"]');
    this.month = By.css('[data-qa="months"]');
    this.year = By.css('[data-qa="years"]');
    this.newsletter = By.id('newsletter');
    this.specialOffers = By.id('optin');
    this.firstName = By.css('[data-qa="first_name"]');
    this.lastName = By.css('[data-qa="last_name"]');
    this.company = By.css('[data-qa="company"]');
    this.address1 = By.css('[data-qa="address"]');
    this.address2 = By.css('[data-qa="address2"]');
    this.country = By.css('[data-qa="country"]');
    this.state = By.css('[data-qa="state"]');
    this.city = By.css('[data-qa="city"]');
    this.zipcode = By.css('[data-qa="zipcode"]');
    this.mobile = By.css('[data-qa="mobile_number"]');
    this.createAccountButton = By.css('[data-qa="create-account"]');
    this.accountCreated = By.xpath("//*[contains(normalize-space(),'Account Created!')]");
    this.continueButton = By.css('[data-qa="continue-button"]');
    this.deleteAccount = By.css('a[href="/delete_account"]');
    this.accountDeleted = By.xpath("//*[contains(normalize-space(),'Account Deleted!')]");
  }

  async completeRegistration(user) {
    if (user.title === 'Mr') await this.click(this.titleMr);
    else await this.click(this.titleMrs);

    await this.type(this.password, user.password);
    await this.driver.findElement(this.day).sendKeys(user.birthDay);
    await this.driver.findElement(this.month).sendKeys(user.birthMonth);
    await this.driver.findElement(this.year).sendKeys(user.birthYear);

    await this.driver.findElement(this.newsletter).click();
    await this.driver.findElement(this.specialOffers).click();

    await this.type(this.firstName, user.firstName);
    await this.type(this.lastName, user.lastName);
    await this.type(this.company, user.company);
    await this.type(this.address1, user.address1);
    await this.type(this.address2, user.address2);
    await this.driver.findElement(this.country).sendKeys(user.country);
    await this.type(this.state, user.state);
    await this.type(this.city, user.city);
    await this.type(this.zipcode, user.zipcode);
    await this.type(this.mobile, user.mobile);
    await this.click(this.createAccountButton);
  }
}

module.exports = SignupPage;