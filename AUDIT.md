


/*********************************/
      PERFORMANCE:    81
      ACCESSIBILITY:  56
      BEST PRACTICES: 73
      SEO:            82
/*********************************/


/********** Accessibility ***********/

---------
ISSUE #1
---------
What: The image img.logo in the navigation bar is missing an alt attribute.

Where: index.html, line 11 in the img in the header tag. <img src="img/logo.svg" class="logo">

Evidence: When the image fails to load or is unavailable, there is no alternative text to describe its content.

Who it affects: Visually impaired users who rely on screen readers, as well as users who cannot load images.

Root cause: The image element was implemented without the alt attribute, which provides an accessible text alternative.

Severity: Low. 

Recommended fix: Add a descriptive alt attribute to the image element to provide alternative text for screen readers. For example, use alt="Website logo" to describe the image content.


---------
ISSUE #2
---------
What: The <select> element does not have an associated <label> element to describe its purpose.

Where: index.html, line 42: <select id="event-select"></select> and js/app.js, line 55: fillEventSelect() function, which dynamically populates the event selection dropdown.

Evidence: The dropdown does not have an associated label identifying what the user is expected to select. This can make it difficult for screen reader users to understand the purpose of the field.

Who it affects: Visually impaired users who rely on screen readers and users who may have difficulty identifying the purpose of form fields.

Root cause: The <select> element was created without an associated <label> element or an accessible name.

Severity: Low.

Recommended fix:

<label for="event-select">Select an event:</label>
<select id="event-select"></select>



---------
ISSUE #3
---------

What: Background and foreground colors do not have a sufficient contrast ratio.

Where:  style.css 

div#weather.weather - Line 51
div.event-meta - Line 105 
div.card - Line 90 
div.spots - Line 116 
p.about-text - Line 116
body - Line 3

Evidence: Low-contrast text is difficult or impossible for many users to read.

Who it affects: Users with visual impairments, low vision, color vision deficiencies, and anyone who has difficulty distinguishing text from its background.

Root cause: The foreground text colors are too light compared to their background colors, resulting in insufficient contrast and making the text difficult to read.

Severity: Low.

Recommended fix:
 Use darker foreground colors to increase the contrast between the text and background. Use bold text where appropriate to improve readability.


---------
ISSUE #4
---------

What: The <html> element does not have a lang attribute.

Where: index.html, line 2, <html> element.

Evidence: Screen readers use the document's language information to determine how to pronounce and announce text. Without a valid lang attribute, a screen reader may use the user's default language settings, which can result in incorrect pronunciation, especially when the website content is written in a different language.

Who it affects: This issue primarily affects people who are blind or have low vision and rely on screen readers. It can also affect multilingual users who navigate websites written in different languages.

Root cause: The opening <html> element is missing the lang attribute.

Severity: Low.

Recommended fix:  Add a valid lang attribute to the <html> element to identify the primary language of the document.

<html lang="en">
.
,
</html>

Use lang="en" for English, lang="es" for Spanish, or the appropriate language code for the primary language of the page. 


---------
ISSUE #5
---------

What: Event options in the combobox are not sorted alphabetically.

Where: js/app.js, line 55 — function fillEventSelect().

Evidence: The event titles in the combobox are displayed without alphabetical order.

Who it affects: Users who need to find and select a specific event easily and quickly.

Root cause: The events are not sorted alphabetically before being added to the combobox.

Severity: Low.

Recommended fix: Modify the fillEventSelect() function to sort the events alphabetically by title before adding them to the combobox using the for loop.

events.sort(function (a, b) {
  return a.title.localeCompare(b.title);
});

This code should be placed inside the fillEventSelect() function, immediately before the for loop.


---------
ISSUE #6
---------

What: Document does not have a main landmark.

Where: index.html, line 19.

Evidence: The page does not contain a <main> element to identify its primary content.

Who it affects: Screen reader users who need to navigate the web page and locate its main content easily.

Root cause: The primary content of the page is not wrapped inside a semantic <main> element.

Severity: Low.

Recommended fix: Modify the index.html file by adding a <main> element around the primary content of the page. Ensure that the document contains only one visible main landmark.

<main>
  <!-- Primary page content -->
</main>



---------
ISSUE #7
---------

What: Website contains an insecure HTTP resource (mixed content).

Where: index.html, line 20. app.js:100

Evidence: The website attempts to retrieve weather data from Open-Meteo using an insecure connection. The browser blocks this request because the website is served over HTTPS.

Who it affects: All website visitors, particularly those using browsers that automatically block insecure content. Weather information may not display correctly.

Root cause: Insecure URL – Open-Meteo API (api.open-meteo.com/v1/forecast).

Severity: Low.

Recommended fix: Replace the insecure HTTP URL with its secure HTTPS equivalent:
- Current: http://api.open-meteo.com/v1/forecast
- Corrected: https://api.open-meteo.com/v1/forecast

---------
ISSUE #8
---------
What:

The HTML document does not have a meta description.

Where:
  index.html, line 7 (<head> section).

Evidence:
  Search engines may use meta descriptions to summarize webpage content in search results. Without one, they may generate their own description.

Who it affects:
   Website owners and visitors using search engines to find relevant pages.

Root cause:

  The HTML document is missing the <meta name="description"> element inside the <head> section.

Severity: Low.

Recommended fix:
  Add a descriptive meta tag inside the <head> section:

  <meta name="description" content="A brief and accurate description of the webpage co



---------
ISSUE #9
---------
HTML Injection and Cross-Site Scripting (XSS) vulnerability.

Where: index.html, line 40.

Evidence: Submitting the following input caused the entire page background to turn red:

<img src="x" onerror="document.body.style.background='red'">

The image source is invalid, which triggers the onerror event. The JavaScript inside the event handler then changes the background color of the entire page to red. This confirms that user provided HTML and JavaScript are being interpreted and executed by the browser.

Who it affects: Website owners and their customers. Website owners may face security risks, reputational damage, and loss of customer trust. Customers may be exposed to malicious scripts that could access sensitive information or perform unauthorized actions.

Root cause: The user's provided name is inserted into the HTML without being safely handled as plain text. The website does not properly prevent user-supplied HTML and JavaScript from being interpreted by the browser.

Severity: High. User input can execute JavaScript in the browser, potentially allowing malicious actions beyond changing the page's appearance.

Recommended fix: Treat all user provided input as text, not HTML. Use safe DOM methods such as textContent instead of innerHTML when displaying user-provided content. If HTML must be allowed, use a trusted HTML sanitization library with a strict allowlist. 



ISSUE #10

What: Improper responsive layout and inefficient use of available screen space.

Where: Upcoming Events page – header, content container, search field and event cards.

Evidence: The page displays excessive unused horizontal space on the right. The header and event grid do not fully adapt to the available viewport width. Event cards also contain excessive vertical whitespace.

Who it affects: Users accessing the website across different screen sizes, including desktop, tablet and mobile devices.

Root cause: Potential fixed-width containers, restrictive CSS layout properties or insufficient responsive breakpoints. Source code inspection is required to confirm.

Severity: Medium.

Recommended fix: Implement a fluid responsive layout using CSS Grid or Flexbox, flexible container widths and appropriate media queries. Display three columns on larger screens, two columns on tablets and one column on mobile devices.
