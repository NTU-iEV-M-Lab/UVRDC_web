/** Month-only dates remain month-only; no visit day is inferred. */
export function eventHasEnded(endDate:string,today:string){return endDate.length===7?endDate<today.slice(0,7):endDate<today;}
