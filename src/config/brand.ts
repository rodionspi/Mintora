/**
 * Central brand configuration.
 *
 * "Mintora" is a fictional brand created for a portfolio project. Every
 * component reads the product name, ticker and price from here, so the
 * whole site can be re-branded by editing this single file.
 */
export const brand = {
  /** Company / product family */
  name: "Mintora",
  /** Full token name */
  token: "Mintora Euro",
  /** Ticker symbol used in buttons and copy */
  ticker: "MEUR",
  /** Short positioning line shown in the hero badge */
  tagline: "The Open Euro",
  /** Network the token belongs to */
  ecosystem: "Mintora Network",
  /** Reference price shown in the token section */
  price: "€ 1.000",
} as const;
