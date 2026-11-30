# Travel-Weather-Forecast-And-Destination-Clothing-Recommendation-Guide
# Travel Weather Forecast And Destination

A responsive, interactive frontend web application designed to simplify travel planning by combining a **5-day destination weather forecast** with **temperature swing alerts** and **automated packing recommendations** in one place.

---

## Features

- **Quick Section Navigation:** Jump smoothly between **Forecast**, **What to wear**, and **Help** directly from the top navigation bar.
- **Destination Selector:** Loads **Delhi** by default and updates dynamically when switching to other destinations such as **Shimla**.
- **5-Day Weather Forecast Table:** Displays daily weather icons, maximum and minimum temperatures, humidity levels, rain probability, and a **Day vs Night variation indicator**.
- **Wide Temperature Swing Detection:** Automatically detects when the gap between daytime high and nighttime low reaches **12°C or more** (such as Delhi's 13°C swing between 37°C–38°C and 24°C–25°C), highlighting the row in pink, filling the variation progress bar, and adding a **`wide swing!`** badge.
- **Smart Packing & Clothing Recommendations:** Analyzes the active destination's forecast to suggest relevant essentials—from loose cotton clothing, sunscreen, and a cap for warm weather to a heavy jacket, thermal innerwear, gloves, woolen cap, and waterproof boots for snowy `-4°C` conditions in Shimla.
- **Built-in Help Guide:** Explains all weather icons, step-by-step usage instructions, and how the structured sample dataset powers the app.
- **Responsive Layout:** Adapts cleanly across desktop, tablet, and mobile viewports.

---

## Technologies Used

- **HTML5** — Semantic page structure, forecast table layout, and Help documentation
- **CSS3** — Styling, responsive layouts, progress bars, and wide-swing row highlights
- **JavaScript (ES6+)** — Structured destination datasets, DOM manipulation, temperature swing calculation logic, and dynamic clothing recommendations

---

## Project Structure

```text
Travel-Weather-Forecast-And-Destination/
├── index.html      # Main application structure, navigation, forecast table, and Help section
├── style.css       # Responsive styling, layout rules, and visual indicators
├── script.js       # Sample weather datasets, swing detection logic, and packing generator
└── README.md       # Project documentation
