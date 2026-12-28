// Every price and wage on the site goes through here
export const money = (n: number, decimals = 0) =>
  `£${n.toLocaleString('en-GB', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}`;
