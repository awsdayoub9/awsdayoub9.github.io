/** An Odoo subscription as arithmetic: shared by the server-rendered example and the page script. */
export function subscription(users: number, first: number, list: number) {
  const year = users * first * 12;
  const after = users * list * 12;
  return { year, after, three: year + 2 * after };
}
export const whole = (n: number) => Math.round(n).toLocaleString('en-US');
