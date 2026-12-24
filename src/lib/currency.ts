export type Currency = "INR" | "USD";

const STORAGE_KEY = "currency";
const CHANGE_EVENT = "currencychange";

/**
 * Runs in <head> before the first paint. Uses the visitor's saved choice, otherwise rupees in India
 * and dollars elsewhere (from the device time zone). globals.css hides the other currency based on
 * the attribute; without JavaScript, rupees are shown.
 */
export const currencyInitScript = `(function(){var c;try{c=localStorage.getItem("${STORAGE_KEY}")}catch(e){}if(c!=="INR"&&c!=="USD"){try{c=/^Asia\\/(Kolkata|Calcutta)$/.test(Intl.DateTimeFormat().resolvedOptions().timeZone)?"INR":"USD"}catch(e){c="INR"}}document.documentElement.setAttribute("data-currency",c)})()`;

export function getCurrency(): Currency {
  return document.documentElement.getAttribute("data-currency") === "USD" ? "USD" : "INR";
}

function apply(currency: Currency) {
  document.documentElement.setAttribute("data-currency", currency);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function setCurrency(currency: Currency) {
  try {
    localStorage.setItem(STORAGE_KEY, currency);
  } catch {
    // Storage can be blocked; the choice then lasts until the page is reloaded.
  }
  apply(currency);
}

export function subscribeToCurrency(onChange: () => void) {
  // Keeps other open tabs in step with the one where the visitor switched.
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY && (event.newValue === "INR" || event.newValue === "USD")) apply(event.newValue);
  };
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onStorage);
  };
}
