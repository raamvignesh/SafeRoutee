// ===== THE MAP OF INDIA =====
// We use a free map library called Leaflet (loaded in the html file).
// Every place from data.js becomes one coloured circle on the map.

var map;
var markers = {};    // the circles, one for each place

// colour of a circle = category of the day time score
function getMarkerColor(key) {
  var category = getCategory(calculateScore(key, "day"));

  if (category == "Safe") {
    return "#d4ff3a";
  } else if (category == "Moderate") {
    return "orange";
  } else {
    return "red";
  }
}

// make the map. onPlaceClick is the function to run when a circle is clicked
function makeMap(onPlaceClick) {
  map = L.map("map", {
    minZoom: 4,
    maxZoom: 13,
    maxBounds: [[0, 60], [40, 105]]
  });

  // show the whole of India
  map.fitBounds([[7, 68], [36, 97.5]]);

  // the map pictures: free Esri dark map, no API key needed
  // (careful: in this link the order is {z}/{y}/{x}, y comes before x)
  L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}", {
    maxZoom: 13,
    attribution: "Tiles &copy; Esri, HERE, Garmin, &copy; OpenStreetMap contributors"
  }).addTo(map);

  // the city and town names on top of the map
  L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}", {
    maxZoom: 13
  }).addTo(map);

  // Want a normal coloured street map instead? Delete the two blocks above
  // and use this one:
  // L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", {
  //   maxZoom: 13,
  //   attribution: "Tiles &copy; Esri, HERE, Garmin, &copy; OpenStreetMap contributors"
  // }).addTo(map);

  // one circle for every place
  for (var key in areas) {
    addMarker(key, onPlaceClick);
  }
}

// put one circle on the map
// (this is a separate function so each circle remembers its own key)
function addMarker(key, onPlaceClick) {
  var area = areas[key];

  var marker = L.circleMarker([area.lat, area.lng], {
    radius: 9,
    color: "white",
    weight: 2,
    fillColor: getMarkerColor(key),
    fillOpacity: 0.9
  });

  marker.addTo(map);
  marker.bindTooltip(area.name);

  marker.on("click", function () {
    onPlaceClick(key);
  });

  markers[key] = marker;
}

// make the chosen circle bigger so the user can see it
function highlightMarker(chosenKey) {
  for (var key in markers) {
    markers[key].setStyle({ radius: 9, weight: 2 });
  }

  markers[chosenKey].setStyle({ radius: 14, weight: 5 });
  markers[chosenKey].bringToFront();
}

// update all circle colours (use this after a local changes a score)
function refreshMarkers() {
  for (var key in markers) {
    markers[key].setStyle({ fillColor: getMarkerColor(key) });
  }
}
