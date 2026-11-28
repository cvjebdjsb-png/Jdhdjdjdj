import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateDeliveryCharge,
  calculateDiscount,
  calculateOrderTotal,
  validateBangladeshiPhone,
  validateOrderInput,
} from "./orderCalculation.ts";

test("calculateDeliveryCharge returns 70 for Dhaka and 130 for outside Dhaka", () => {
  assert.equal(calculateDeliveryCharge("ঢাকা"), 70);
  assert.equal(calculateDeliveryCharge("Dhaka"), 70);
  assert.equal(calculateDeliveryCharge("dhaka"), 70);
  assert.equal(calculateDeliveryCharge("মৌলভীবাজার"), 130);
  assert.equal(calculateDeliveryCharge("চট্টগ্রাম"), 130);
  assert.equal(calculateDeliveryCharge("সিলেট"), 130);
  assert.equal(calculateDeliveryCharge(""), 130);
});

test("calculateDiscount computes correct percentage", () => {
  assert.equal(calculateDiscount(2000, 1500), 25);
  assert.equal(calculateDiscount(1000, 800), 20);
  assert.equal(calculateDiscount(1000, 1000), 0);
  assert.equal(calculateDiscount(0, 500), 0);
});

test("calculateOrderTotal calculates total with delivery charge and quantity", () => {
  assert.equal(calculateOrderTotal(1500, 1, 70), 1570);
  assert.equal(calculateOrderTotal(1500, 2, 130), 3130);
  assert.equal(calculateOrderTotal(2500, 3, 130), 7630);
});

test("validateBangladeshiPhone validates real Bangladeshi mobile numbers", () => {
  assert.equal(validateBangladeshiPhone("01712345678"), true);
  assert.equal(validateBangladeshiPhone("01343030051"), true);
  assert.equal(validateBangladeshiPhone("+8801343030051"), true);
  assert.equal(validateBangladeshiPhone("8801819000000"), true);
  assert.equal(validateBangladeshiPhone("01912-345678"), true);
  assert.equal(validateBangladeshiPhone("01234567890"), false); // 012 invalid prefix
  assert.equal(validateBangladeshiPhone("0171234567"), false); // 10 digits
  assert.equal(validateBangladeshiPhone("017123456789"), false); // 12 digits
  assert.equal(validateBangladeshiPhone("abc"), false);
});

test("validateOrderInput checks required fields", () => {
  const invalid = validateOrderInput({
    customerName: "",
    phone: "123",
    district: "",
    thana: "",
    address: "",
    quantity: 0,
  });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.customerName);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.district);
  assert.ok(invalid.errors.thana);
  assert.ok(invalid.errors.address);
  assert.ok(invalid.errors.quantity);

  const valid = validateOrderInput({
    customerName: "আব্দুল্লাহ",
    phone: "01343030051",
    district: "মৌলভীবাজার",
    thana: "জুড়ী",
    address: "ভবানীগঞ্জ বাজার, জুড়ী",
    quantity: 1,
  });
  assert.equal(valid.isValid, true);
  assert.equal(Object.keys(valid.errors).length, 0);
});
