# Real estate calculators / Gayrimenkul hesaplama araçları

An independent, dependency-free JavaScript calculation library for estimating
rental yields, simple payback and fixed-rate mortgage payments. No CMS,
credentials, external services or property data are required.

## Usage

Node.js or any modern JavaScript runtime supporting ES modules:

```js
import { rentalYield, mortgagePayment } from "./index.mjs";

const investment = rentalYield({
  price: 2000000,
  acquisitionCosts: 100000,
  monthlyRent: 20000,
  annualExpenses: 24000,
  vacancyRate: 0.1,
});

const loan = mortgagePayment({
  principal: 100000,
  annualRatePercent: 6,
  months: 360,
});
```

All monetary values must use a consistent currency. Vacancy is a fraction
from 0 to 1; interest rate is a nominal annual percentage, not a fraction.
Expenses are yearly and exclude financing unless explicitly supplied.
Gross and net yields use purchase price plus acquisition costs as the basis.
Simple payback assumes constant annual net income; a nonpositive net income
returns null. Mortgage estimates assume constant monthly payments, monthly
compounding and no fees, insurance, tax or rounding schedule. Results are
unrounded estimates, not financial advice or bank quotations.

Türkçe: Kira getirisi ve basit geri ödeme süresi, satın alma maliyeti ve
boş kalma oranı dikkate alınarak hesaplanır. Kredi hesabı sabit faizli ve
eşit taksitli varsayımsal bir modeldir.

## Test

```sh
node --test packages/real-estate-calculators/index.test.mjs
```

## Contributions

Use a focused branch and pull request. Document assumptions, include tests
for normal and invalid input, and keep the module free from site-specific
content and production dependencies. Follow the repository's existing
review and CI requirements. Report vulnerabilities through its security policy.

## License scope

The MIT license in this directory applies only to the original calculator
source, tests and documentation within this directory. It does not license
the rest of the website, brand assets, editorial content, third-party data
or photographs. No claim is made about third-party adoption.
