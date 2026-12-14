import assert from "node:assert/strict";
import test from "node:test";
import { rentalYield, mortgagePayment } from "./index.mjs";

test("gross and net yields", () => {
  const r = rentalYield({
    price: 2000000,
    monthlyRent: 20000,
    acquisitionCosts: 100000,
    annualExpenses: 24000,
    vacancyRate: 0.1,
  });
  assert.equal(r.annualNetIncome, 192000);
  assert.ok(Math.abs(r.netYieldPercent - 9.142857142857142) < 1e-10);
  assert.ok(Math.abs(r.grossYieldPercent - 11.428571428571429) < 1e-10);
});

test("negative cash flow has no payback", () => {
  const r = rentalYield({
    price: 100000,
    monthlyRent: 100,
    annualExpenses: 2000,
  });
  assert.equal(r.simplePaybackYears, null);
  assert.equal(r.annualNetIncome, -800);
});

test("zero-interest mortgage", () => {
  const r = mortgagePayment({
    principal: 120000,
    annualRatePercent: 0,
    months: 12,
  });
  assert.equal(r.monthlyPayment, 10000);
  assert.equal(r.totalInterest, 0);
});

test("fixed-rate mortgage", () => {
  const r = mortgagePayment({
    principal: 100000,
    annualRatePercent: 6,
    months: 360,
  });
  assert.ok(Math.abs(r.monthlyPayment - 599.5505251527569) < 1e-8);
});

test("invalid input rejected", () => {
  assert.throws(() => rentalYield({ price: 0, monthlyRent: 1 }), RangeError);
  assert.throws(
    () => rentalYield({ price: 100, monthlyRent: 1, vacancyRate: 1.1 }),
    RangeError,
  );
  assert.throws(
    () =>
      mortgagePayment({ principal: 100, annualRatePercent: 1, months: 1.5 }),
    RangeError,
  );
  assert.throws(
    () =>
      mortgagePayment({
        principal: Infinity,
        annualRatePercent: 0,
        months: 12,
      }),
    RangeError,
  );
  assert.throws(() => rentalYield({ price: 100, monthlyRent: -1 }), RangeError);
});
