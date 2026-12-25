/**
 * Step ranges shared by the server-rendered scenes and the client script. State n = the screen after n steps.
 * "3" = only state 3, "2-5" = states 2 to 5, "4-" = from state 4 on, "0,6-" = several ranges.
 */
export const covers = (range: string, state: number): boolean =>
  range.split(',').some((part) => {
    const [a, b] = part.split('-');
    return state >= Number(a) && state <= (b === undefined ? Number(a) : b === '' ? Infinity : Number(b));
  });
