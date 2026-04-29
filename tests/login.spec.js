const { test, expect } = require('../fixtures/baseTest');
const { testData } = require('../utils/testData');

test('Login Test', async ({ loginPage, page }) => {

  await loginPage.login(testData.username, testData.password);

  // ✅ Changed this line
  await expect(page.locator('button:has-text("Logout")')).toBeVisible();

});