const fs = require('fs');
const path = require('path');
const { createDriver, getBrowserName } = require('../config/browserConfig');

async function startTest() {
  const driver = await createDriver();
  await driver.get('https://www.automationexercise.com');
  return driver;
}

async function finishTest(driver, test) {
  if (!driver) return;
  try {
    if (test && test.state === 'failed') {
      const dir = path.join(__dirname, '..', 'reports', 'screenshots');
      fs.mkdirSync(dir, { recursive: true });
      const safeTitle = (test.fullTitle() || 'failed-test').replace(/[^a-z0-9-_]+/gi, '_').slice(0, 100);
      const file = path.join(dir, `${Date.now()}-${getBrowserName()}-${safeTitle}.png`);
      const image = await driver.takeScreenshot();
      fs.writeFileSync(file, image, 'base64');
      console.error(`Failure screenshot saved: ${file}`);
    }
  } catch (error) {
    console.error(`Could not capture failure screenshot: ${error.message}`);
  } finally {
    await driver.quit();
  }
}

module.exports = { startTest, finishTest };