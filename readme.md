Conversion Rates To EUR (FlatList + API)

A simple React Native and react-native-web mini-app that loads currency exchange rates for EUR from the Frankfurter API and shows them in a FlatList using a class component.

What It Does

Fetches EUR exchange rates when the component mounts and saves them in state.

Displays each currency code and its rate inside a responsive card container.

Adapts layout width and row wrapping across mobile and desktop screen sizes.

Includes a top navbar with a brand name and status/section labels above the scrollable list.

How It Works

State: Stores the list of currency rate items in component state starting as an empty array.

Fetch: Calls the EUR rates endpoint once on mount, parses the JSON response, and saves the list into state.

Navbar: Sits at the top of a full-height screen wrapper with the app name on one side and navigation/base labels on the other, wrapping cleanly on narrow screens.

Responsive layout: Uses a fluid width with a maximum width limit so the list stays centered on wide screens and fits smaller screens without horizontal overflow.

FlatList rendering: Uses each currency code (with index fallback) as the key and renders each row with the currency code and rate value.

[https://api.frankfurter.dev/v2/rates?base=EUR]
(https://api.frankfurter.dev/v2/rates?base=EUR)