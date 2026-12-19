// Neighbourly events app
// v0.3 - last updated by contractor

// TODO: move this somewhere safe before launch
var NEWSLETTER_API_KEY = 'DEMO-KEY-not-real-123';
console.log('newsletter key loaded', NEWSLETTER_API_KEY);

var events = [];
var rsvps = [];


// Store the current filter selections for the Shareable URL
var selectedCategory = 'all'; //Stores the category selected by the user.
var searchTerm = ''; //Stores the text entered by the user in the search input.





function loadEvents() {

  
  fetch('data/events.json') // fetch solicita el archivo JSON que contiene todos los eventos disponibles.

    .then(function (response) { // Cuando recibimos la respuesta del servidor, convertimos el contenido JSON en datos JavaScript.
      return response.json();
    })
    .then(function (data) {    // Cuando los datos están disponibles, ejecutamos esta segunda función.

      // Guarda los eventos recuperados del JSON.
      events = data;

      // Ordena los eventos.
      sortEvents();

      // Aplica los filtros y muestra los resultados.
      // ESTA ES LA LÍNEA QUE TE FALTA.
      applyFilters();

      // Llena la lista desplegable del formulario RSVP.
      fillEventSelect();

      // Muestra los eventos en la consola.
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

function goToRsvp(id)  {
  document.getElementById('event-select').value = id;
  location.href = '#rsvp';
}

// search value, add lister to the serach input
// Search events
// Escucha cuando el usuario escribe en el buscador.
document.getElementById('search').addEventListener('input', function () {

  // Guarda el texto introducido por el usuario.
  searchTerm = document.getElementById('search').value.toLowerCase().trim();

  // Aplica ambos filtros y muestra los resultados.
  applyFilters();

  // Actualiza la URL con los criterios actuales.
  updateShareableURL(selectedCategory, searchTerm);

});




function updateShareableURL(categoryParam, searchParam) {

  // Get the current page URL.
  var currentURL = new URL(window.location.href);

  // Add the category parameter.
  currentURL.searchParams.set('category', categoryParam);

  // Add the search parameter.
  currentURL.searchParams.set('search', searchParam);


  // Update the browser URL without reloading the page.  
  window.history.pushState(null, '', currentURL.href);

}


function readFiltersFromURL() {


  //Get the parameter from the current URL
  var params = new URLSearchParams(window.location.search);

  //Recovery the selected category
  selectedCategory = params.get('category') || 'all';

  // Recover the search text
  searchTerm = params.get('search') || '';


  //restore the text in the search input
  document.getElementById('search').value = searchTerm;



}
// Verificamos si el evento coincide con la categoría.
//
// Si selectedCategory es 'all', aceptamos cualquier evento.
//
// Si no es 'all', verificamos si la categoría del evento
// es igual a la categoría seleccionada por el usuario.
//
// || significa OR (una condición O la otra).
//
// matchesCategory guardará true o false.

function applyFilters() {

  // Creamos un array vacío para guardar
  // los eventos que coincidan con los filtros.
  var results = [];


  // Recorremos todos los eventos disponibles.
  // IMPORTANTE: se escribe length, no lenght.
  for (var i = 0; i < events.length; i++) {


    // Verificamos si el evento coincide
    // con la categoría seleccionada.
    var matchesCategory =
      selectedCategory == 'all' ||
      events[i].category == selectedCategory;


    // Verificamos si el texto buscado aparece
    // en el título o en la descripción.
    //
    // IMPORTANTE: esta instrucción debe estar
    // DENTRO del for.
    var matchesSearch =
      events[i].title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      events[i].description.toLowerCase().includes(searchTerm.toLowerCase());


    // Verificamos que ambas condiciones sean verdaderas.
    if (matchesCategory && matchesSearch) {

      // Guarda el evento que coincide.
      results.push(events[i]);

    }

  } // Aquí termina el for.


  // Muestra los resultados después de recorrer
  // todos los eventos.
  renderEvents(results);

}
/* 

document.getElementById('search').addEventListener('input', function () {

  searchTerm = document.getElementById('search').value.toLowerCase().trim();

  var results = [];

  for (var i = 0; i < events.length; i++) {

    if (
      events[i].title.toLowerCase().includes(searchTerm) ||
      events[i].description.toLowerCase().includes(searchTerm)
    ) {
      results.push(events[i]);
    }

  }

  renderEvents(results);

  updateShareableURL(selectedCategory, searchTerm);

}); */

// Search input listener.
//¿Por qué hacemos este cambio ?
//  Porque el for y el renderEvents(results) ya existen dentro de applyFilters().
// search value, add lister to the serach input

document.getElementById('search').addEventListener('input', function () {

  // Busca el elemento HTML con el ID 'search'.
  // El evento 'input' se ejecuta cada vez que
  // el usuario escribe o elimina una letra.
  searchTerm = document.getElementById('search').value.toLowerCase().trim();

  var results = [];

  // Llama a la función que acabamos de crear.
  // Esta función busca los eventos que coinciden
  // con la categoría Y con el texto introducido.
  // También muestra los resultados encontrados.

  applyFilters();
 

  // Envía la categoría seleccionada y el texto buscado
  // a la función que actualiza la URL del navegador.

  updateShareableURL(selectedCategory, searchTerm);




}
);


// category filter
// querySelectorAll busca todos los elementos HTML que tienen la clase filter-btn.
// Guarda todos los botones encontrados en buttons.
var buttons = document.querySelectorAll('.filter-btn'); // save all buttons with class filter-btn en buttons that is an array

// Recorremos todos los botones encontrados.
// b representa la posición de cada botón.
for (var b = 0; b < buttons.length; b++) {

  // Agregamos un evento click a cada botón. La función se ejecuta cuando el usuario presiona uno de los botones. e contiene información sobre el evento click.
  buttons[b].addEventListener('click', function (e) {



    // e.currentTarget representa el botón que tiene asociado el listener. dataset.category obtiene el valor del atributo data-category que tiene ese botón en el HTML. Guardamos ese valor en selectedCategory.
    selectedCategory = e.currentTarget.dataset.category; // has the category value of the button pressed, e.target is the element thhat was clicked

    // Aplica los filtros de categoría y búsqueda.
    // Muestra los eventos que cumplen ambos criterios.
    applyFilters();

    // Actualiza la URL para guardar la nueva categoría
    // y conservar el texto que el usuario había buscado.

    updateShareableURL(selectedCategory, searchTerm);
    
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

  readFiltersFromURL();
  loadEvents();
  loadWeather();
  renderRecent();
}

init();
