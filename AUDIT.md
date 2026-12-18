

---------
ISSUE #1 Missing Alternative Text for Logo Image
---------
- What: The image img.logo in the navigation bar is missing an alt attribute.
- Where: index.html, line 11 in the img in the header tag. 
  <img src="img/logo.svg" class="logo">
- Evidence: When the image fails to load or is unavailable, there is no alternative text to describe its content.
- Who it affects: Visually impaired users who rely on screen readers.
- Root cause: The image element was implemented without the alt attribute, which provides an accessible text alternative.
- Severity: Low. 
- Recommended fix: Add a descriptive alt attribute to the image element to provide alternative text for screen readers. For example, use alt="Website logo" to describe the image content.


---------
ISSUE #2  Missing Accessible Label for Event Selection Dropdown
---------
- What: The <select> element does not have an associated <label> element to describe its purpose.
- Where: index.html, line 42: <select id="event-select"></select> and js/app.js, line 55: fillEventSelect() function, which dynamically populates the event selection dropdown.
- Evidence: The dropdown does not have an associated label identifying what the user is expected to select. 
- Who it affects: Visually impaired users who rely on screen readers and users who may have difficulty identifying the purpose of form fields.
- Root cause: The <select> element was created without an associated <label> element or an accessible name.
Severity: Low.
Recommended fix:

<label for="event-select">Select an event:</label>
<select id="event-select"></select>



---------
ISSUE #3  Insufficient Color Contrast
---------
- What: Background and foreground colors do not have a sufficient contrast ratio.
Where:  

style.css 
div#weather.weather - Line 51
div.event-meta - Line 105 
div.card - Line 90 
div.spots - Line 116 
p.about-text - Line 116
body - Line 3

- Evidence: Low-contrast text is difficult or impossible for many users to read.
- Who it affects: Users with visual impairments, low vision, color vision deficiencies, and anyone who has difficulty distinguishing text from its background.
- Root cause: The foreground text colors are too light compared to their background colors, resulting in insufficient contrast and making the text difficult to read.
- Severity: Low.
- Recommended fix:
 Use darker foreground colors to increase the contrast between the text and background. Use bold text where appropriate to improve readability and increase a litlle the font.

 .event-meta {
  color: #2c37c6;
  font-size:15px;
  font-weight: 800;
}


---------
ISSUE #4 
---------
- What: The HTML document does not declare its primary language.
- Where: index.html, line 2, <html> element.
- Evidence: Screen readers use the document's language declaration to determine how to pronounce and announce text. Without it, they may rely on automatic language detection, which is not always reliable.
- Who it affects: Users who rely on screen readers, particularly people who are blind or have low vision.
- Root cause: The HTML document does not explicitly declare its primary language, leaving browsers and assistive technologies to rely on automatic language detection or default settings.
- Severity: Low.
- Recommended fix: Add the appropriate lang attribute to the opening <html> element to explicitly identify the primary language of the document.
< - html lang="en" - >
Use lang="en" for English, lang="es" for Spanish, or the appropriate language code for the primary language of the page.


---------
ISSUE #5  Event Options Not Sorted Alphabetically
---------
- What: Event options in the combobox are not sorted alphabetically.
- Where: js/app.js, line 55 — function fillEventSelect().
- Evidence: The event titles in the combobox are displayed without alphabetical order.
- Who it affects: Users who need to find and select a specific event easily and quickly.
- Root cause: The events are not sorted alphabetically before being added to the combobox.
- Severity: Low.
- Recommended fix: Modify the fillEventSelect() function to sort the events alphabetically by title before adding them to the combobox using the for loop.
events.sort(function (a, b) {
  return a.title.localeCompare(b.title);
});
This code should be placed inside the fillEventSelect() function, immediately before the for loop.


---------
ISSUE #6    Missing < Main > TAG
---------
- What: Document does not have a main landmark.
- Where: index.html, line 19.
- Evidence: The page does not contain a <main> element to identify its primary content.
- Who it affects: Screen reader users who need to navigate the web page and locate its main content easily.
- Root cause: The primary content of the page is not wrapped inside a semantic <main> element.
- Severity: Low.
- Recommended fix: Modify the index.html file by adding a <main> element around the primary content of the page. Ensure that the document contains only one visible main landmark.

<main>
  <!-- Primary page content -->
</main>



---------   
ISSUE #7   Insecure HTTP Resource (Mixed Content)
---------
- What: Website contains an insecure HTTP resource (mixed content) and .
- Where: index.html, line 20. app.js:100
- Evidence: The website attempts to retrieve weather data from "Open Meteo" using an insecure connection. The browser blocks this request because the website is served over HTTPS.
- Who it affects: All website visitors, particularly those using browsers that automatically block insecure content. Weather information may not display correctly.
- Root cause: Insecure URL – Open-Meteo API (api.open-meteo.com/v1/forecast).
- Severity: Low.
-Recommended fix: Replace the insecure HTTP URL with its secure HTTPS equivalent:
  Current: http://api.open-meteo.com/v1/forecast
  Corrected: https://api.open-meteo.com/v1/forecast



---------
ISSUE #8    Missing Meta Description
---------
- What: The HTML document does not have a meta description.
- Where: index.html, line 7 (<head> section).
- Evidence: Search engines may use meta descriptions to summarize webpage content in search results. Without one, they may generate their own description.
- Who it affects: Website owners and visitors using search engines to find relevant pages.
- Root cause: The HTML document is missing the <meta name="description"> element inside the <head> section.
- Severity: Low.
- Recommended fix: Add a descriptive meta tag inside the <head> section:
  <meta name="description" content="A brief and accurate description" 



---------
ISSUE #9   HTML Injection and Cross-Site Scripting (XSS) Vulnerability
---------
- HTML Injection and Cross-Site Scripting (XSS) vulnerability.
- Where: app.js, line 132, 1389 & 141
- Evidence: Submitting the following input caused the entire page background to turn red:
<img src="x" onerror="document.body.style.background='red'">
- Who it affects: Website owners and their customers. Website owners may face security risks, reputational damage, and loss of customer trust. Customers may be exposed to malicious scripts that could access sensitive information or perform unauthorized actions.
- Root cause: The user's provided name is inserted into the HTML without being safely handled as plain text. The website does not properly prevent user-supplied HTML and JavaScript from being interpreted by the browser.
- Severity: High. User input can execute JavaScript in the browser, potentially allowing malicious actions beyond changing the page's appearance.
- Recommended fix: Treat all user provided input as text, not HTML. The  textContent has to be used instead of innerHTML. 
change 
  document.getElementById('success').innerHTML = 'Thanks ' + name + ', see you there!';
 list.textContent = '';  line 139 js
  
 list.textContent += '<li>' + rsvps[i].name + ' is going to ' + rsvps[i].event + '</li>';    line 141  js
  for 

  change innerHTML for textContent 



---------
ISSUE #10   Improper Responsive Layout and Screen Space Utilization
---------

- What: Improper responsive layout and inefficient use of available screen space.
- Where: Upcoming Events page in the  header, content container, search field and event cards.
- Evidence: The page displays excessive unused horizontal space on the right. The header and event grid do not fully adapt to the available viewport width. Event cards also contain excessive vertical whitespace.
- Who it affects: Users accessing the website across different screen sizes, including desktop, tablet and mobile devices.
- Root cause: Potential fixed width containers, restrictive CSS layout properties or insufficient responsive breakpoints. Source code inspection is required to confirm.
- Severity: Medium.
- Recommended fix: Implement a fluid responsive layout using CSS Grid or Flexbox, flexible container widths and appropriate media queries. Display three columns on larger screens, two columns on tablets and one column on mobile devices.


---------
ISSUE #11 All Event Spots Are Displayed as Zero
---------

- What: Incorrect category filtering due to improper access to HTML data attributes, potentially preventing events from being filtered correctly.
- Where: In the HTML, in the Upcoming Events page, in the logic the category filter buttons and JavaScript category filtering logic.
- Evidence: When we filter events using the category buttons, the page sometimes displays empty results instead of showing the events that match the selected category, even though matching events exist.
- Who it affects: All users attempting to filter upcoming events by category, including users looking for specific types of events.
- Root cause: Incorrect access to HTML custom data attributes in the JavaScript click event handler.  
- Severity: High.
- Recommended fix: In app.js, line 96, replace e.target.dataset.category with e.currentTarget.dataset.category.
The e.target property identifies the specific HTML element that was clicked, which could be the <span> inside the button rather than the button itself. Since the <span> does not contain the data-category attribute, the category may return undefined.
Using e.currentTarget ensures that always references the button to which the event listener is attached, regardless of where the user clicks within it. The dataset.category property then correctly retrieves the value of the data-category attribute.
This ensures that the category filters work consistently and display the corresponding events.

---------
ISSUE #12 Invalid JSON Format in LocalStorage 
---------

- What: Invalid JSON data in localStorage causes a JavaScript parsing error when retrieving recent RSVP records.
Where: app.js, in the RSVP form submission handler and the renderRecent() function, line 137.
- Evidence: The browser console displays the error Uncaught SyntaxError: "[object Object]" is not valid JSON when the renderRecent() function attempts to retrieve and parse the stored RSVP data.
- Who it affects: Users accessing the Recent RSVPs section. Previously stored RSVP records may not display correctly.
- Root cause: The RSVP data is saved to localStorage without using JSON.stringify() and JavaScript converts the array of objects into an invalid string ([object Object]) producing a syntax error.
- Severity: High.
- Recommended fix: Use JSON.stringify() when saving the RSVP data to localStorage to convert the JavaScript array into a valid JSON string.

Run beofre in the console localStorage.removeItem('rsvps'); to delete the old RSVP data stored in the browser's Local Storage.

Replace:
localStorage.setItem('rsvps', rsvps);
With:
localStorage.setItem('rsvps', JSON.stringify(rsvps));

---------
ISSUE #13:  Failed Weather API Request and round the weather value
--------- 

- What: The weather information fails to load because the API request cannot be completed and the weather value needs to be rounded.
- Where: app.js, inside the loadWeather() function, line 106.
fetch('http://api.open-meteo.com/v1/forecast?latitude=43.65&longitude=-79.38&current=temperature_2m') 
- Evidence: The browser console displays the error Uncaught (in promise) TypeError: Failed to fetch when the loadWeather() function attempts to retrieve weather data.
- Who it affects: Users accessing the website. The weather information may not be displayed.
- Root cause: The fetch() request fails to establish a successful connection with the weather API. This may be caused by a network issue, an unavailable API, or an invalid request URL.
- Severity: Medium.
- Recommended fix: Verify the API URL, ensure the request uses HTTPS, and implement a .catch() handler to properly handle network errors and prevent unhandled promise rejections. Add try and catch and make wait to get the element until the json is ready.

  fetch('https://api.open-meteo.com/v1/forecast?latitude=43.65&longitude=-79.38&current=temperature_2m')
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      document.getElementById('weather').innerHTML =
        'Today at the centre: ' + data.current.temperature_2m + '&deg;C';
    })
    .catch(function (error) {
      console.error('Weather API error:', error);
    });

     Math.round(data.current.temperature_2m )



---------
ISSUE #14 Search Filtering Error When Using Uppercase Letters
---------


- What: The search filter does not correctly find matching results when the user types uppercase letters.
- Where: In app.js, inside the search input event listener.
- Evidence: When a user searches using uppercase letters, the filter may not return matching events because JavaScript's includes() method is case-sensitive. For example, searching for "MUSIC" will not match an event title containing "Music".
- Who it affects: All users who use the search field to find events, regardless of their preferred typing style.
- Root cause: The search term and the event titles and descriptions are compared without converting them to the same letter case.
- Severity: Low.
- Recommended fix: Use the toLowerCase() method to convert the search term, event titles, and descriptions to lowercase before comparing them. This ensures the search works regardless of whether the user types uppercase or lowercase letters.
Before (Error):
var term = document.getElementById('search').value;

if (events[i].title.includes(term)) {


After (Fix):
var term = document.getElementById('search').value.toLowerCase();

if (
  events[i].title.toLowerCase().includes(term) ||
  events[i].description.toLowerCase().includes(term)
) {


---------
ISSUE #15 RSVP Attendee List Not Displaying Correctly
---------
- What: The RSVP section does not correctly display the list of people who registered to attend the events.
- Where: In app.js, inside the loop that displays the RSVP attendees.
- Evidence: Instead of displaying the attendees as a proper list, the browser displays HTML tags such as <li> as plain text. As a result, users cannot see the RSVP information in the expected list format.
- Who it affects: All users who want to see which people are attending each event.
- Root cause: The code uses list.textContent to insert HTML markup. However, textContent treats HTML tags as plain text instead of creating HTML elements.
- Severity: Low.
- Recommended fix: Use document.createElement() to create each <li> element, textContent to insert the attendee's information, and appendChild() to add each item to the list.
Before (Error):
for (var i = 0; i < rsvps.length; i++) {
  list.textContent += '<li>' + rsvps[i].name + ' is going to ' + rsvps[i].event + '</li>';
}
After (Fix):
for (var i = 0; i < rsvps.length; i++) {
  var li = document.createElement('li');

  li.textContent = rsvps[i].name + ' is going to ' + rsvps[i].event;

  list.appendChild(li);
}

Note: The issue could also be fixed using innerHTML, which interprets HTML tags and renders them as elements. However, using innerHTML with user-provided data can introduce security risks, such as Cross-Site Scripting (XSS), if the input is not properly sanitized. Therefore, createElement() combined with textContent is the recommended and safer approach.




