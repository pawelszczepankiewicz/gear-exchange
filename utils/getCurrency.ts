export default function getCurrency(currency: string) {
  if (currency == 'PLN') {
    return ' zł';
  } else {
    return currency;
  }
}
