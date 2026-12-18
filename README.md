# Neighbourly
## Community Events & Activities Platform

Neighbourly is a community-centre events website designed to help people discover and participate in free local activities for all ages. It provides information about upcoming workshops, social gatherings, and sports activities.

---
## LIGHTHOUSE AUDIT RESULTS

Before Fixes
## LIGHTHOUSE AUDIT RESULTS

| PERFORMANCE | ACCESSIBILITY | BEST PRACTICES | SEO |
|:---:|:---:|:---:|:---:|
| ![81%](https://img.shields.io/badge/81%25-orange?style=for-the-badge) | ![56%](https://img.shields.io/badge/56%25-red?style=for-the-badge) | ![73%](https://img.shields.io/badge/73%25-orange?style=for-the-badge) | ![82%](https://img.shields.io/badge/82%25-green?style=for-the-badge) |


After Fixes



# Feature: Shareable URL for Event Search Results

## Objective

Implement a shareable URL feature that allows users to share, bookmark, and revisit specific event search results without losing their search criteria.

## Implementation Approach

The feature uses three native JavaScript interfaces:

### 1. URL API
Accesses and modifies the current page URL.

### 2. URLSearchParams
Stores and retrieves search queries and selected filters as URL parameters.

### 3. History API
Updates the browser's address bar dynamically without reloading the page.

## Expected Behaviour

- **Automatic URL Updates:** The URL updates whenever a user searches for events or selects a category.
- **Preserved Search Criteria:** Search terms and selected categories remain available when the page is refreshed.
- **Shareable Search Results:** Shared URLs reproduce the corresponding event search results when opened by another user.
- **Browser Navigation:** The browser's Back and Forward buttons restore previously selected search states.

## Expected Outcome

Improve usability, navigation, and accessibility by allowing users to share and revisit specific event search results.

The feature provides a consistent browsing experience while reducing unnecessary page reloads and making event discovery more convenient.

---

