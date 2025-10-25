type Currency = 'USD' | 'EUR' | 'GBP'

interface CurrencyConversionProps {
    amount: number;
    currency: Currency;
}



function convertCurrency({amount, currency}: CurrencyConversionProps): void {
  console.log(`Converting ${amount} to ${currency}`);
}

convertCurrency({amount: 100, currency: 'EUR'});