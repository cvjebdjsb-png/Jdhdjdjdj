async (page) => {
  console.log("Navigating to store...");
  await page.goto("http://localhost:3000");
  await page.waitForTimeout(1000);

  // 1. Verify Category filtering
  console.log("Clicking 'ছেলেদের' category tab...");
  await page.getByRole("button", { name: "ছেলেদের" }).first().click();
  await page.waitForTimeout(600);

  // 2. Open Product Details Modal
  console.log("Opening product details modal...");
  const detailButtons = page.getByRole("button", { name: "বিস্তারিত" });
  await detailButtons.first().click();
  await page.waitForTimeout(800);
  await page.screenshot({ path: ".playwright-cli/r2-product-modal.png" });

  // 3. Click 'অর্ডার করুন (Order Now)' inside modal
  console.log("Opening order modal...");
  await page.getByRole("button", { name: "অর্ডার করুন (Order Now)" }).click();
  await page.waitForTimeout(800);
  await page.screenshot({ path: ".playwright-cli/r2-order-form.png" });

  // 4. Fill Order Form
  console.log("Filling customer information...");
  await page.fill("input[placeholder*='সম্পূর্ণ নাম']", "আব্দুল্লাহ রহমান");
  await page.fill("input[placeholder*='01xxxxxxxxx']", "01343030051");

  // Select Moulvibazar district
  console.log("Selecting Moulvibazar district...");
  const districtSelect = page.locator("select").nth(2);
  await districtSelect.selectOption({ label: "মৌলভীবাজার (Moulvibazar)" });
  await page.waitForTimeout(400);

  // Select Juri thana
  console.log("Selecting Juri thana...");
  const thanaSelect = page.locator("select").nth(3);
  await thanaSelect.selectOption({ label: "জুড়ী" });

  await page.fill("textarea[placeholder*='বাসা/হোল্ডিং']", "ভবানীগঞ্জ বাজার, জুড়ী, মৌলভীবাজার");
  await page.waitForTimeout(400);
  await page.screenshot({ path: ".playwright-cli/r2-order-filled.png" });

  // 5. Submit Order
  console.log("Submitting order...");
  await page.getByRole("button", { name: /অর্ডার নিশ্চিত করুন/i }).click();
  await page.waitForTimeout(1500);
  await page.screenshot({ path: ".playwright-cli/r2-order-success.png" });

  // 6. Close order modal
  console.log("Closing order modal...");
  await page.getByRole("button", { name: /কেনাকাটা চালিয়ে যান/i }).click();
  await page.waitForTimeout(500);

  // 7. Open Admin Menu & Login
  console.log("Opening 3-dot menu and Admin panel...");
  await page.getByRole("button", { name: "Menu" }).click();
  await page.waitForTimeout(400);
  await page.getByRole("button", { name: /এডমিন প্যানেল/i }).click();
  await page.waitForTimeout(500);
  await page.screenshot({ path: ".playwright-cli/r2-admin-login.png" });

  // Enter exact password
  console.log("Entering admin password...");
  await page.fill("input[type='password']", "@ABDULLAH_01343030051");
  await page.getByRole("button", { name: /এডমিন লগইন করুন/i }).click();
  await page.waitForTimeout(1000);
  await page.screenshot({ path: ".playwright-cli/r2-admin-dashboard.png" });

  // 8. Go to Orders tab to verify newly created order
  console.log("Checking orders in admin...");
  await page.getByRole("button", { name: /অর্ডার সমূহ/i }).click();
  await page.waitForTimeout(800);
  await page.screenshot({ path: ".playwright-cli/r2-admin-orders.png" });

  console.log("Verification script finished successfully!");
}
