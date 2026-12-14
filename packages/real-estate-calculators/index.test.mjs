import test from "node:test";
import { rentalYield, mortgagePayment } from "./index.mjs";

test("gross and net yields", ()=>{const r=rentalYield({price:2000000,monthlyRent:20000,acquisitionCosts:100000,annualExpenses:24000,vacancyRate:0.1});if(Math.abs(r.netYieldPercent-9.142857142857142)>1e-10||r.annualNetIncome!==192000)throw Error("yield");});

test("negative cash flow has no payback", ()=>{const r=rentalYield({price:100000,monthlyRent:100,annualExpenses:2000});if(r.simplePaybackYears!==null||r.annualNetIncome!==-800)throw Error("payback");});

test("zero-interest mortgage", ()=>{const r=mortgagePayment({principal:120000,annualRatePercent:0,months:12});if(r.monthlyPayment!==10000||r.totalInterest!==0)throw Error("zero rate");});

test("fixed-rate mortgage", ()=>{const r=mortgagePayment({principal:100000,annualRatePercent:6,months:360});if(Math.abs(r.monthlyPayment-599.5505251527569)>1e-8)throw Error("mortgage");});

test("invalid input rejected", ()=>{for(const run of [()=>rentalYield({price:0,monthlyRent:1}),()=>rentalYield({price:100,monthlyRent:1,vacancyRate:1.1}),()=>mortgagePayment({principal:100,annualRatePercent:1,months:1.5}),()=>mortgagePayment({principal:Infinity,annualRatePercent:0,months:12}),()=>rentalYield({price:100,monthlyRent:-1})]){let rejected=false;try{run()}catch(e){if(e instanceof RangeError)rejected=true;else throw e;}if(!rejected)throw Error("expected RangeError");}});
