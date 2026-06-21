const { execSync } = require("child_process");

// Set test DB dynamically (cross-platform safe)
process.env.DB_FILE = `test-${Date.now()}.db`;
console.log("Using DB:", process.env.DB_FILE);

// Create schema for this DB
execSync("bun run db:push", { stdio: "inherit", env: process.env });

// producing unique email
const uniqueEmail = `test${Date.now()}@example.com`;
//await driver.findElement(By.name("email")).sendKeys(uniqueEmail);

//Test suite
const { Builder, By, until } = require("selenium-webdriver");

async function testSuite() {
  const driver = await new Builder().forBrowser("chrome").build();

  try {
    // 1. Load homepage
    await driver.get("http://localhost:3001");
    console.log("Test 1: Homepage loaded");

    // 2. Click "Sign Up" toggle
    const toggleBtn = await driver.wait(
      until.elementLocated(By.xpath("//button[contains(text(),'Sign Up')]")),
      10000,
    );

    await driver.wait(until.elementIsVisible(toggleBtn), 5000);
    await driver.executeScript("arguments[0].click();", toggleBtn);

    console.log("Test 2: Switched to Sign Up mode");

    // Delete existing user first!
    //await db.delete(users).where(eq(users.email, "test@example.com"));

    // 3. Wait for name input
    const nameInput = await driver.wait(
      until.elementLocated(By.css("[data-testid='name-input']")),
      10000,
    );

    await driver.wait(until.elementIsVisible(nameInput), 5000);
    await nameInput.sendKeys("user2");

    console.log("Test 3: Name entered");

    // 4. Email input
    const emailInput = await driver.findElement(
      By.css("[data-testid='email-input']"),
    );

    await emailInput.sendKeys(uniqueEmail);

    console.log("Test 4: Email entered");

    // 5. Password input
    const passwordInput = await driver.findElement(
      By.css("[data-testid='password-input']"),
    );

    await passwordInput.sendKeys("password123");

    console.log("Test 5: Password entered");

    // 6. Submit form
    const submitBtn = await driver.findElement(
      By.css("[data-testid='submit-btn']"),
    );

    await driver.executeScript("arguments[0].click();", submitBtn);

    console.log("Test 6: Sign Up submitted");

    // 7. Wait for redirect
    await driver.wait(until.urlContains("/dashboard"), 10000);

    console.log("Test 7: Redirected to dashboard");

    // 8. Verify dashboard
    const bodyText = await driver.findElement(By.tagName("body")).getText();

    if (bodyText.toLowerCase().includes("dashboard")) {
      console.log("Test 8: Dashboard verified");
    } else {
      throw new Error("Dashboard not detected");
    }

    // 9. Refresh page
    await driver.navigate().refresh();
    console.log("Test 9: Page refreshed");

    // 10. Ensure app still works
    await driver.wait(until.elementLocated(By.tagName("body")), 5000);
    console.log("Test 10: App stable after refresh");
  } catch (err) {
    console.error("Test failed:", err);
  } finally {
    await driver.quit();
  }
}

testSuite();
