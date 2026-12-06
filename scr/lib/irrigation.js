export const PLOT = {
  name: "Αγροτεμάχιο Α – Νίκη Λάρισας",
  crop: "Βαμβάκι",
  soilMoisture: 18,
  area: "20 στρέμματα",
  lastSensorUpdate: "12:10",
};

export const IRRIGATION_OPTIONS = [
  {
    id: "now",
    label: "Επιλογή 1 – Άρδευση τώρα",
    program: "Άρδευση τώρα",
    startTime: "14:00",
    water: "60 m³",
    energy: "120 kWh",
    solar: "40%",
    solarValue: 40,
    recommendation:
      "Η πρώτη επιλογή ξεκινά αμέσως την άρδευση, αλλά απαιτεί 120 kWh από το δίκτυο και η φωτοβολταϊκή κάλυψη φτάνει μόλις το 40%.",
  },
  {
    id: "later",
    label: "Επιλογή 2 – Άρδευση αργότερα",
    program: "Άρδευση αργότερα",
    startTime: "18:00",
    water: "60 m³",
    energy: "85 kWh",
    solar: "75%",
    solarValue: 75,
    recommendation:
      "Η δεύτερη επιλογή έχει χαμηλότερη κατανάλωση ενέργειας από το δίκτυο και η αναμονή κρίνεται ασφαλής για την καλλιέργεια.",
  },
];

export const DEFAULT_OPTION_ID = "later";

export function getOption(id) {
  return IRRIGATION_OPTIONS.find((option) => option.id === id) || IRRIGATION_OPTIONS[1];
}
