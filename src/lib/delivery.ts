/**
 * Delivery prices and times.
 * PLACEHOLDERS: every fee, day count and country here is made up until Mayen decides.
 * While `deliveryConfirmed` is false, checkout refuses to open with a live Paystack key.
 */
export const deliveryConfirmed: boolean = false;

type Zone = { label: string; fee: number; minDays: number; maxDays: number };

/** `fee` is in naira. Days are working days from payment, including making the piece. */
const zones = {
  lagos: { label: "Lagos", fee: 5000, minDays: 3, maxDays: 5 },
  nigeria: { label: "Rest of Nigeria", fee: 10000, minDays: 5, maxDays: 8 },
  abroad: { label: "International", fee: 60000, minDays: 10, maxDays: 15 },
} satisfies Record<string, Zone>;

export const HOME = "Nigeria";
export const countries = [HOME, "Canada", "Ghana", "Ireland", "South Africa", "United Arab Emirates", "United Kingdom", "United States"];

export const nigerianStates = [
  "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno", "Cross River", "Delta",
  "Ebonyi", "Edo", "Ekiti", "Enugu", "FCT Abuja", "Gombe", "Imo", "Jigawa", "Kaduna", "Kano", "Katsina",
  "Kebbi", "Kogi", "Kwara", "Lagos", "Nasarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo", "Plateau",
  "Rivers", "Sokoto", "Taraba", "Yobe", "Zamfara",
];

/** The delivery option for an address, or null if it isn't one Mayen ships to. */
export function deliveryFor(country: string, state: string): Zone | null {
  if (country !== HOME) return countries.includes(country) ? zones.abroad : null;
  if (!nigerianStates.includes(state)) return null;
  return state === "Lagos" ? zones.lagos : zones.nigeria;
}

const dateFormat = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Africa/Lagos" });

/** The date `days` working days after `from`, in Lagos. Weekends are skipped, public holidays are not. */
export function deliveryDate(from: Date, days: number) {
  // Lagos is always UTC+1, so shifting an hour makes the UTC weekday the Lagos weekday.
  const date = new Date(from.getTime() + 3_600_000);
  for (let left = days; left > 0; ) {
    date.setUTCDate(date.getUTCDate() + 1);
    if (date.getUTCDay() % 6 !== 0) left--;
  }
  return dateFormat.format(new Date(date.getTime() - 3_600_000));
}
