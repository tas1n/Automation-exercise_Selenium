const { By } = require('selenium-webdriver');
const BasePage = require('./BasePage');

class LoginPage extends BasePage {
  constructor(driver) {
    super(driver);
    this.loginEmail = By.css('[data-qa="login-email"]');
    this.loginPassword = By.css('[data-qa="login-password"]');
    this.loginButton = By.css('[data-qa="login-button"]');
    this.signupName = By.css('[data-qa="signup-name"]');
    this.signupEmail = By.css('[data-qa="signup-email"]');
    this.signupButton = By.css('[data-qa="signup-button"]');
    this.loginHeading = By.xpath("//h2[normalize-space()='Login to your account']");
    this.signupHeading = By.xpath("//h2[normalize-space()='New User Signup!']");
    this.errorMessage = By.css('form p');
  }

  async open() {
    await this.driver.get('https://www.automationexercise.com/login');
  }

  async login(email, password) {
    await this.type(this.loginEmail, email);
    await this.type(this.loginPassword, password);
    await this.click(this.loginButton);
  }

  async beginSignup(name, email) {
    await this.type(this.signupName, name);
    await this.type(this.signupEmail, email);
    await this.click(this.signupButton);
  }
}

module.exports = LoginPage;