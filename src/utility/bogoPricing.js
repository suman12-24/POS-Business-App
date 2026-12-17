// bogoPricing.js
//
// The BOGO companion price now comes from the API
// (get-buy-one-get-one-dish-list). No discount percentage is calculated
// on the frontend.
//   delprice   -> original (regular) price
//   offerprice -> final price the customer pays (already discounted)

const toPrice = value => {
  if (value === null || value === undefined || value === '') return null;
  const n = Number(value);
  return Number.isNaN(n) ? null : n;
};

export const getBogoCompanionPricing = dish => {
  const regular = toPrice(dish?.delprice) ?? toPrice(dish?.price) ?? 0;
  const apiOffer = toPrice(dish?.offerprice);

  return {
    price: apiOffer ?? regular,
    delprice: regular,
    isDiscounted: apiOffer !== null && apiOffer < regular,
  };
};