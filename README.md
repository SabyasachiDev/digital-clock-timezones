# 🌍 Digital Clock - Multiple Time Zones

A beautiful, real-time digital clock application that displays the current time across multiple time zones. Perfect for tracking time across different regions!

## Features

✨ **Real-Time Updates** - Clock updates every second  
🌐 **Multiple Time Zones** - Add any timezone from the IANA timezone database  
💾 **Persistent Storage** - Your selected timezones are saved to localStorage  
📱 **Responsive Design** - Works perfectly on desktop, tablet, and mobile  
🎨 **Modern UI** - Beautiful gradient design with smooth animations  
⚡ **Easy to Use** - Simple interface to add/remove time zones  

## Getting Started

### Open in Browser

1. Clone or download this repository
2. Open `index.html` in your web browser
3. Start adding time zones!

### Live Preview

Simply open the `index.html` file in any modern web browser. No installation or build process required.

## How to Use

1. **Add a Time Zone**
   - Enter a timezone in the input field (e.g., `America/New_York`)
   - Click "Add Time Zone" or press Enter
   - The clock will appear on the screen

2. **Remove a Time Zone**
   - Click the × button on any clock card

3. **Reset to Default**
   - Click "Reset to Default" to restore the original set of time zones

## Popular Time Zones

Here are some commonly used time zones:

```
America/New_York         (Eastern Time)
America/Chicago          (Central Time)
America/Denver           (Mountain Time)
America/Los_Angeles      (Pacific Time)
Europe/London            (GMT/BST)
Europe/Paris             (CET/CEST)
Europe/Berlin            (CET/CEST)
Asia/Dubai               (GST)
Asia/Tokyo               (JST)
Asia/Shanghai            (CST)
Asia/Hong_Kong           (HKT)
Australia/Sydney         (AEDT/AEST)
Australia/Melbourne      (AEDT/AEST)
Australia/Perth          (AWST)
```

For a complete list of valid timezones, visit: [IANA Time Zone Database](https://www.iana.org/time-zones)

## Features Explained

### Real-Time Updates
The clock automatically updates every second to show the current time in each timezone.

### Timezone Validation
The app validates timezone names using the browser's Intl API, ensuring only valid timezones can be added.

### Local Storage
Your selected timezones are automatically saved to your browser's local storage and restored when you revisit the page.

### Responsive Grid
The clock cards automatically adapt to different screen sizes:
- Desktop: Multiple columns
- Tablet: 2 columns
- Mobile: 1 column

## Technology Stack

- **HTML5** - Structure
- **CSS3** - Styling with gradients and animations
- **Vanilla JavaScript** - Logic and real-time updates
- **Browser APIs** - Intl DateTimeFormat for timezone handling

## Browser Compatibility

✅ Chrome/Edge (Latest)  
✅ Firefox (Latest)  
✅ Safari (Latest)  
✅ Opera (Latest)  

## File Structure

```
digital-clock-timezones/
├── index.html          # Main HTML file
├── styles.css          # Styling
├── script.js           # JavaScript logic
└── README.md           # This file
```

## How It Works

1. **Time Calculation** - Uses JavaScript's `Intl.DateTimeFormat` API to get the current time in any timezone
2. **Offset Display** - Calculates the UTC offset for each timezone
3. **Storage** - Saves user preferences to localStorage
4. **Updates** - Uses `setInterval()` to update all clocks every second

## Tips & Tricks

- Use the exact timezone names from the IANA database for best results
- The app shows UTC offsets which can vary due to daylight saving time
- Your selected timezones persist even after closing the browser
- The interface works completely offline once loaded

## License

MIT License - Feel free to use, modify, and distribute this project!

## Contributing

Feel free to fork this repository and submit pull requests for any improvements!

---

**Made with ❤️ for global timekeeping**