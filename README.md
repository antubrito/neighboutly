Feature: Shareable URL for Event Search Results

Objective : Implement a shareable URL feature that allows users to share, bookmark, and revisit specific event search results without losing their search criteria.

Implementation Approach

The feature will be implemented using native JavaScript interfaces:

- URL API: To access and modify the current page URL.
- URLSearchParams: To store and retrieve search queries and selected filters as URL parameters.
- History API: To update the URL dynamically without reloading the page.

Expected Behaviour

- The URL updates automatically when a user searches for events or selects a category.
- Search criteria are preserved when the page is refreshed.
- Shared URLs reproduce the corresponding event search results.
- The browser's back and forward buttons restore previous search states.

Expected Outcome
Improve usability, navigation, and the accessibility of event search results while maintaining a consistent experience without unnecessary page reloads.
