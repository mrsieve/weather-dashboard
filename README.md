<div align="center">

# Weather-Dashboard : Modern Weather App

</div>

## 🛠️ Tech Stack

**ភាសាសរសេរកូដ និង ឧបករណ៍**

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-06B6D4?style=flat&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer%20Motion-0055FF?style=flat&logo=framer&logoColor=white)
![Recharts](https://img.shields.io/badge/Recharts-22B5BF?style=flat)
![Lucide](https://img.shields.io/badge/Lucide-Icons-F56565?style=flat)
![Vitest](https://img.shields.io/badge/Vitest-6E9F18?style=flat&logo=vitest&logoColor=white)
![VS Code](https://img.shields.io/badge/VS%20Code-007ACC?style=flat&logo=visualstudiocode&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=flat&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat&logo=github&logoColor=white)
![License: Non-Commercial](https://img.shields.io/badge/License-Non--Commercial-red.svg?style=flat)

---

## ✨ Features

- **City Search**: ស្វែងរកទីក្រុងតាមឈ្មោះ ពី Mock Data គ្របដណ្តប់ 24 ទីក្រុងជុំវិញពិភពលោក
- **Keyboard Shortcut**: `Ctrl+K` (ឬ `Cmd+K`) ដើម្បី focus search ភ្លាមៗ, `Esc` ដើម្បីបិទ dropdown
- **Recent Searches**: រក្សាទុក 5 ទីក្រុងចុងក្រោយបានស្វែងរក ហើយអាចលុបចោលបាន
- **Current Weather**: បង្ហាញ Temp, Feels Like, Humidity, Wind និង Condition បច្ចុប្បន្ន
- **Hourly Forecast**: 12 ម៉ោង scroll ផ្ដេក ចាប់ពីម៉ោងបច្ចុប្បន្នដោយស្វ័យប្រវត្តិ ចុចមើល detail popup បាន
- **7-Day Forecast**: Highlight ថ្ងៃបច្ចុប្បន្ន ចុចមើល detail popup ជាមួយ day breakdown (Morning/Afternoon/Evening/Night)
- **Temperature Trend Graph**: Line chart បង្ហាញ trend សីតុណ្ហភាពតាមម៉ោង (Recharts)
- **City Comparison**: ប្រៀបធៀបអាកាសធាតុទីក្រុងពីរ side by side
- **8 Weather Metrics**: Sunrise, Sunset, Pressure, UV Index, Visibility, Dew Point, Air Quality (AQI), Chance of Rain
- **Weather Alert Banner**: ការព្រមានអាកាសធាតុធ្ងន់ធ្ងរ (បិទបាន) ប្តូរពណ៌តាមប្រភេទ
- **Share Weather**: ចែករំលែកតាម native share sheet ឬ copy ទៅ clipboard
- **Unit Toggle**: ប្តូរ Celsius / Fahrenheit
- **Dark Mode**: ប្តូរ Light/Dark ហើយចងចាំ preference
- **Dynamic Background**: Gradient ប្តូរតាមស្ថានភាពអាកាសធាតុ (Sunny, Cloudy, Rainy...)
- **Favorites**: រក្សាទុកទីក្រុងចូលចិត្ត ដោយស្វ័យប្រវត្តិទៅ localStorage
- **Settings**: កំណត់ default unit, default city, mock notifications និង data management
- **About Modal**: ពន្យល់អំពី project និង tech stack
- **Skeleton Loading**: Placeholder ដូច real API loading
- **Smooth Animations**: Framer Motion transitions គ្រប់ទីកន្លែង
- **Accessibility**: Keyboard navigation, ARIA labels, Screen reader support
- **Error Handling**: Error Boundary និង Empty State ស្អាត
- **Unit Tests**: ប្រើ Vitest + Testing Library
- **Demo Frontend**: ប្រើ Mock Data ទាំងស្រុង គ្មាន Real API Dependency

---

## 📱 Responsive Support

Layout ប្តូរតាមទំហំអេក្រង់ដោយស្វ័យប្រវត្តិ :

| ទំហំអេក្រង់ | អ្វីដែលបង្ហាញ |
|---|---|
| Mobile (តូចជាង 640px) | Header stack បញ្ឈរ, Forecast grid 3 columns, Weather Details 2 columns |
| Tablet / Desktop (≥640px) | Header ជួរដេកតែមួយ, 7-Day Forecast ជួរដេកតែមួយ, Weather Details 4 columns |
| Desktop (≥1024px) | អក្សរ គម្លាត និង icon ធំជាងមុន 112.5% |
| Desktop ធំ (≥1440px) | អក្សរ គម្លាត និង icon ធំជាងមុន 125%, Hourly Forecast បង្ហាញទាំង 12 ម៉ោងពេញទទឹង |

មិនចាំបាច់ setup អ្វីទេ : វា adapt ដោយស្វ័យប្រវត្តិ។

---

## ⌨️ Shortcuts and Controls

| Control | មុខងារ |
|---|---|
| `Ctrl+K` / `Cmd+K` | Focus search bar |
| `Esc` | បិទ search dropdown ឬ modal |
| `Enter` / `Space` | ជ្រើស city ក្នុង search results |
| ⭐ | បន្ថែម/ដក Favorite |
| °C / °F | ប្តូរឯកតាសីតុណ្ហភាព |
| 🌙 / ☀️ | ប្តូរ Dark/Light mode |
| ⚙️ | បើក Settings |
| ℹ️ | បើក About |

---

## 📁 Project Structure

```
weather-dashboard/
├── public/
├── src/
│   ├── components/
│   │   ├── Header.jsx                    → Navbar + Unit/Dark/Settings/About buttons
│   │   ├── Layout.jsx                    → Layout wrapper + dynamic gradient
│   │   ├── SearchBar.jsx                 → Controlled search input + Ctrl+K hint
│   │   ├── SearchBar.test.jsx            → Unit test សម្រាប់ SearchBar
│   │   ├── CityList.jsx                  → Dropdown លទ្ធផលស្វែងរក
│   │   ├── CurrentWeather.jsx            → Card អាកាសធាតុបច្ចុប្បន្ន
│   │   ├── CurrentWeather.test.jsx       → Unit test សម្រាប់ CurrentWeather
│   │   ├── HourlyForecast.jsx            → Hourly scroll row
│   │   ├── HourlyDetailModal.jsx         → Popup detail ម៉ោងនីមួយៗ
│   │   ├── TemperatureGraph.jsx          → Recharts line chart
│   │   ├── Forecast.jsx                  → 7-Day forecast grid
│   │   ├── ForecastCard.jsx              → Card ថ្ងៃនីមួយៗ
│   │   ├── DayDetailModal.jsx            → Popup detail ថ្ងៃនីមួយៗ
│   │   ├── WeatherDetails.jsx            → 8 metrics grid
│   │   ├── WeatherAlert.jsx              → Alert banner
│   │   ├── UnitToggle.jsx                → ប៊ូតុង °C / °F
│   │   ├── DarkModeToggle.jsx            → ប៊ូតុង Dark/Light
│   │   ├── FavoriteButton.jsx            → ប៊ូតុង Favorite
│   │   ├── FavoritesList.jsx             → List ទីក្រុងចូលចិត្ត
│   │   ├── RecentSearches.jsx            → List ស្វែងរកថ្មីៗ
│   │   ├── ShareButton.jsx               → ប៊ូតុង Share
│   │   ├── CompareButton.jsx             → ប៊ូតុង Compare
│   │   ├── CityCompareModal.jsx          → Popup ប្រៀបធៀបទីក្រុង
│   │   ├── SettingsButton.jsx            → ប៊ូតុង Settings
│   │   ├── SettingsPanel.jsx             → Settings popup
│   │   ├── AboutSection.jsx              → About modal + About button
│   │   ├── EmptyState.jsx                → Empty state ប្រើឡើងវិញបាន
│   │   ├── ErrorBoundary.jsx             → ចាប់ error ទាំង App
│   │   ├── LoadingSpinner.jsx            → Spinner (legacy)
│   │   ├── SkeletonCurrentWeather.jsx    → Skeleton សម្រាប់ current weather
│   │   ├── SkeletonHourlyForecast.jsx    → Skeleton សម្រាប់ hourly
│   │   ├── SkeletonTemperatureGraph.jsx  → Skeleton សម្រាប់ graph
│   │   ├── SkeletonForecast.jsx          → Skeleton សម្រាប់ 7-day
│   │   └── SkeletonWeatherDetails.jsx    → Skeleton សម្រាប់ details
│   ├── data/
│   │   └── mockWeatherData.js            → Mock data 24 ទីក្រុង
│   ├── hooks/
│   │   ├── useSimulatedLoading.js        → Simulate loading delay
│   │   ├── useDarkMode.js                → Dark mode + localStorage
│   │   ├── useFavorites.js               → Favorites + localStorage
│   │   ├── useRecentSearches.js          → Recent searches + localStorage
│   │   ├── useKeyboardShortcut.js        → Global key bindings
│   │   ├── useShare.js                   → Web Share API + clipboard fallback
│   │   └── useSettings.js                → Settings + localStorage
│   ├── utils/
│   │   ├── convertTemp.js                → បំលែង °C ↔ °F
│   │   ├── convertTemp.test.js           → Unit test សម្រាប់ convertTemp
│   │   ├── weatherIcons.jsx              → Lucide icon mapping
│   │   ├── weatherTheme.js               → Gradient theme mapping
│   │   ├── getUvLabel.js                 → UV severity label
│   │   ├── getAqiLabel.js                → AQI severity label
│   │   ├── getToday.js                   → ឈ្មោះថ្ងៃបច្ចុប្បន្ន
│   │   ├── getCurrentHourLabel.js        → Label ម៉ោង dynamic
│   │   ├── estimateHourlyDetails.js      → គណនា detail ម៉ោង
│   │   ├── estimateDayDetails.js         → គណនា detail ថ្ងៃ
│   │   └── formatShareText.js            → Format text សម្រាប់ share
│   ├── test/
│   │   └── setup.js                      → Test setup (jest-dom)
│   ├── App.jsx                           → Main app component
│   ├── App.css                           → (មិនប្រើទៀត)
│   ├── index.css                         → Tailwind import + dark variant + ទំហំអក្សរតាមអេក្រង់
│   └── main.jsx                          → Entry point (ErrorBoundary wrapped)
├── .env.example
├── .gitignore
├── eslint.config.js
├── index.html
├── LICENSE
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

---

## 🚀 How to Run

1. Clone Repository :

   ```bash
   git clone <url-repo> weather-dashboard
   cd weather-dashboard
   ```

2. Install Dependencies :

   ```bash
   npm install
   ```

3. Run Development Server :

   ```bash
   npm run dev
   ```

4. បើក Browser ចូល `http://localhost:5173`

5. ដើម្បី Run Tests :

   ```bash
   npm run test
   ```

6. ដើម្បី Build សម្រាប់ Production :

   ```bash
   npm run build
   npm run preview
   ```

---

## 📄 License

**Non-Commercial License:** អ្នកអាចប្រើ កែប្រែ និងចែកចាយកូដនេះដោយឥតគិតថ្លៃ សម្រាប់តែគោលបំណងមិនមែនពាណិជ្ជកម្ម ហើយត្រូវរក្សាសិទ្ធិម្ចាស់កូដដើម ដូចមានចែងក្នុងឯកសារកម្មសិទ្ធិ។

---

## 👤 Author

**Built with ❤️ and code by Mr. Siev E**
