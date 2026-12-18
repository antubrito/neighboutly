// Neighbourly events app
// v0.3 - last updated by contractor

// TODO: move this somewhere safe before launch
var NEWSLETTER_API_KEY = 'DEMO-KEY-not-real-123';
console.log('newsletter key loaded', NEWSLETTER_API_KEY);

var events = [];
var rsvps = [];


function loadEvents() {
  fetch('data/events.json')
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      events = data;
      sortEvents();
      renderEvents(events);
      fillEventSelect();
      console.log('events', events);
    });
}

function sortEvents() {
  events.sort(function (a, b) {
    if (a.date > b.date) return 1;
    return -1;
  });
}

function renderEvents(list) {
  var container = document.getElementById('events');
  container.innerHTML = '';
  for (var i = 0; i < list.length; i++) {
    var ev = list[i];
    var status;
    if (ev.spotsLeft === 0) {
      status = 'Full';
    } else {
      status = ev.spotsLeft + ' spots left';
    }
    container.innerHTML += `
      <div class="card">
        <h3>${ev.title}</h3>
        <div class="event-meta">${ev.date} &middot; ${ev.location} &middot; ${ev.category}</div>
        <p class="event-desc">${ev.description}</p>
        <div class="spots">${status}</div>
        <div class="rsvp-btn" onclick="goToRsvp(${ev.id})">RSVP</div>
      </div>
    `;
  }
}

function fillEventSelect() {
  var select = document.getElementById('event-select');

  events.sort(function (a, b) {
    return a.title.localeCompare(b.title);  // sort by title 
  });

  for (var i = 0; i < events.length; i++) {
    select.innerHTML += '<option value="' + events[i].id + '">' + events[i].title + '</option>';
  }
}

function goToRsvp(id) {
  document.getElementById('event-select').value = id;
  location.href = '#rsvp';
}

// search
document.getElementById('search').addEventListener('input', function () {
  var term = document.getElementById('search').value.toLowerCase();
  var results = [];
  for (var i = 0; i < events.length; i++) {
    if (events[i].title.toLowerCase().includes(term) || events[i].description.toLowerCase().includes(term)) {
      results.push(events[i]);
    }
  }
  renderEvents(results);
});

// category filter
var buttons = document.querySelectorAll('.filter-btn'); // save all buttons with class filter-btn en buttons that is an array 
for (var b = 0; b < buttons.length; b++) {
  buttons[b].addEventListener('click', function (e) {
    var category = e.currentTarget.dataset.category; // has the category value of the button pressed, e.target is the element thhat was clicked 
    if (category == 'all') {
      renderEvents(events);
      return;
    }
    var results = [];
    for (var i = 0; i < events.length; i++) {
      if (events[i].category == category) { //takes all realted with the dataset found, dataset gets the value of the data-category
        results.push(events[i]);
      }
    }
    renderEvents(results);
  });
}

// weather for the centre (Toronto)
//add https segure  link
function loadWeather() {
  fetch('https://api.open-meteo.com/v1/forecast?latitude=43.65&longitude=-79.38&current=temperature_2m')
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      document.getElementById('weather').innerHTML =
        'Today at the centre: ' + Math.round(data.current.temperature_2m) + '&deg;C';
    })
    .catch(function (error) {
      console.error('Weather API error:', error);
    });
}

// RSVP form
document.getElementById('rsvp-form').addEventListener('submit', function (e) {
  var name = document.getElementById('name').value;
  var email = document.getElementById('email').value;
  var eventId = document.getElementById('event-select').value;

  if (name == '') {
    alert('Please enter your name');
  }

  var ev;
  for (var i = 0; i < events.length; i++) {
    if (events[i].id == eventId) ev = events[i];
  }

  rsvps.push({ name: name, email: email, event: ev.title }); // stringify
  localStorage.setItem('rsvps', JSON.stringify(rsvps));

  document.getElementById('success').textContent = 'Thanks ' + name + ', see you there!';
  renderRecent();
});

function renderRecent() {
  rsvps = JSON.parse(localStorage.getItem('rsvps')) || [];
  var list = document.getElementById('recent-list');
  list.innerHTML = '';
  for (var i = 0; i < rsvps.length; i++) {
    var liTag = document.createElement('li');
    

    liTag.textContent += rsvps[i].name + ' is going to ' + rsvps[i].event;

    list.appendChild(liTag);
  }



}

function init() {
  loadEvents();
  loadWeather();
  renderRecent();
}

init();
