const { Builder } = require('selenium-webdriver');

function getBrowserName() {
  const arg = process.argv.find((item) => item.startsWith('--browser='));
  const browser = (process.env.BROWSER || (arg && arg.split('=')[1]) || 'chrome').toLowerCase();

  if (!['chrome', 'firefox', 'edge'].includes(browser)) {
    throw new Error(`Unsupported browser "${browser}". Use chrome, firefox, or edge.`);
  }
  return browser;
}

async function createDriver() {
  const browser = getBrowserName();
  let builder = new Builder().forBrowser(browser);

  // Selenium Manager (included with Selenium 4.6+) normally resolves drivers automatically.
  // Set HEADLESS=true to run without opening a visible browser window.
  if (process.env.HEADLESS === 'true') {
    if (browser === 'chrome') {
      const { Options } = require('selenium-webdriver/chrome');
      builder = builder.setChromeOptions(new Options().addArguments('--headless=new', '--window-size=1440,1000', '--disable-gpu'));
    } else if (browser === 'firefox') {
      const { Options } = require('selenium-webdriver/firefox');
      builder = builder.setFirefoxOptions(new Options().addArguments('-headless'));
    } else if (browser === 'edge') {
      const { Options } = require('selenium-webdriver/edge');
      builder = builder.setEdgeOptions(new Options().addArguments('--headless=new', '--window-size=1440,1000'));
    }
  }

  const driver = await builder.build();
  await driver.manage().setTimeouts({ implicit: 0, pageLoad: 30000, script: 30000 });
  if (process.env.HEADLESS !== 'true') {
    await driver.manage().window().maximize();
  }
  return driver;
}

module.exports = { createDriver, getBrowserName };