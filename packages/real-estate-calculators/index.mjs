function amount(value, name, positive = false) {
  if (
    typeof value !== "number" ||
    !Number.isFinite(value) ||
    value < 0 ||
    (positive && value === 0)
  ) {
    throw new RangeError(
      `${name} must be a finite ${positive ? "positive" : "nonnegative"} number`,
    );
  }
  return value;
}

function finite(value) {
  if (!Number.isFinite(value)) {
    throw new RangeError("Result exceeds numeric range");
  }
  return value;
}

export function rentalYield({
  price,
  monthlyRent,
  acquisitionCosts = 0,
  annualExpenses = 0,
  vacancyRate = 0,
}) {
  const basis = finite(
    amount(price, "price", true) + amount(acquisitionCosts, "acquisitionCosts"),
  );
  const rent = finite(amount(monthlyRent, "monthlyRent") * 12);
  amount(annualExpenses, "annualExpenses");
  amount(vacancyRate, "vacancyRate");
  if (vacancyRate > 1) {
    throw new RangeError("vacancyRate must be between 0 and 1");
  }
  const effectiveRent = rent * (1 - vacancyRate);
  const netIncome = finite(effectiveRent - annualExpenses);
  return {
    annualGrossRent: rent,
    annualEffectiveRent: effectiveRent,
    annualNetIncome: netIncome,
    grossYieldPercent: finite((rent / basis) * 100),
    netYieldPercent: finite((netIncome / basis) * 100),
    simplePaybackYears: netIncome > 0 ? finite(basis / netIncome) : null,
  };
}

export function mortgagePayment({ principal, annualRatePercent, months }) {
  amount(principal, "principal", true);
  amount(annualRatePercent, "annualRatePercent");
  if (!Number.isSafeInteger(months) || months <= 0) {
    throw new RangeError("months must be a positive safe integer");
  }
  const rate = annualRatePercent / 1200;
  const denominator = -Math.expm1(-months * Math.log1p(rate));
  const monthlyPayment = finite(
    rate === 0 || denominator === 0
      ? principal / months
      : (principal * rate) / denominator,
  );
  const totalPayment = finite(monthlyPayment * months);
  return {
    monthlyPayment,
    totalPayment,
    totalInterest: Math.max(0, totalPayment - principal),
  };
}
