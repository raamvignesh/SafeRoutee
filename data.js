// ===== SHARED CODE =====
// This file is used by both tourist.html and local.html.
// The browser's localStorage is used to remember things (no database yet).

// ----- SAMPLE DATA -----
// lat and lng = where the place is on the map.
// The scores are MADE UP numbers for the demo (change them later).
var areas = {
  marina:        { name: "Marina Beach, Chennai",        lat: 13.0500, lng: 80.2824, local: 78, police: 82, camera: 90, policeKm: 1.2, hospitalKm: 2.5 },
  ooty:          { name: "Ooty Lake",                    lat: 11.4093, lng: 76.6921, local: 85, police: 80, camera: 60, policeKm: 0.8, hospitalKm: 3.0 },
  gandhipuram:   { name: "Gandhipuram, Coimbatore",      lat: 11.0183, lng: 76.9725, local: 60, police: 55, camera: 75, policeKm: 0.5, hospitalKm: 1.5 },
  mahabalipuram: { name: "Shore Temple, Mahabalipuram",  lat: 12.6167, lng: 80.1926, local: 80, police: 85, camera: 70, policeKm: 1.0, hospitalKm: 4.0 },
  kodaikanal:    { name: "Kodaikanal Lake",              lat: 10.2381, lng: 77.4892, local: 88, police: 84, camera: 55, policeKm: 1.5, hospitalKm: 2.0 },
  munnar:        { name: "Munnar Tea Gardens",           lat: 10.0889, lng: 77.0595, local: 90, police: 82, camera: 50, policeKm: 2.0, hospitalKm: 3.5 },
  goa:           { name: "Baga Beach, Goa",              lat: 15.5552, lng: 73.7517, local: 70, police: 68, camera: 62, policeKm: 1.8, hospitalKm: 5.0 },
  gateway:       { name: "Gateway of India, Mumbai",     lat: 18.9220, lng: 72.8347, local: 75, police: 85, camera: 88, policeKm: 0.6, hospitalKm: 1.2 },
  charminar:     { name: "Charminar, Hyderabad",         lat: 17.3616, lng: 78.4747, local: 66, police: 70, camera: 74, policeKm: 0.7, hospitalKm: 1.8 },
  indiagate:     { name: "India Gate, Delhi",            lat: 28.6129, lng: 77.2295, local: 80, police: 90, camera: 92, policeKm: 0.5, hospitalKm: 1.5 },
  tajmahal:      { name: "Taj Mahal, Agra",              lat: 27.1751, lng: 78.0421, local: 78, police: 88, camera: 85, policeKm: 0.9, hospitalKm: 2.0 },
  hawamahal:     { name: "Hawa Mahal, Jaipur",           lat: 26.9239, lng: 75.8267, local: 74, police: 80, camera: 78, policeKm: 0.6, hospitalKm: 1.4 },
  varanasi:      { name: "Dashashwamedh Ghat, Varanasi", lat: 25.3109, lng: 83.0107, local: 68, police: 72, camera: 70, policeKm: 0.8, hospitalKm: 2.2 },
  rishikesh:     { name: "Laxman Jhula, Rishikesh",      lat: 30.1269, lng: 78.3290, local: 82, police: 78, camera: 58, policeKm: 1.1, hospitalKm: 2.8 },
  howrah:        { name: "Howrah Bridge, Kolkata",       lat: 22.5851, lng: 88.3468, local: 62, police: 70, camera: 80, policeKm: 0.9, hospitalKm: 1.6 }
};


// ----- show "Hi, name!" at the top of the page -----
function showWelcome() {
  var name = localStorage.getItem("name");

  if (name != null) {
    document.getElementById("welcome").textContent = "Hi, " + name + "!";
  }
}


// ----- SAFETY SCORE -----

// local rating: use the value a local saved, otherwise the sample value
function getLocalRating(key) {
  var saved = localStorage.getItem("local_" + key);

  if (saved != null) {
    return Number(saved);
  }
  return areas[key].local;
}

// score = average of the 3 sources (night time takes away 10 points)
function calculateScore(key, time) {
  var area = areas[key];
  var score = Math.round((getLocalRating(key) + area.police + area.camera) / 3);

  if (time == "night") {
    score = score - 10;
  }

  return score;
}

// category name for a score
function getCategory(score) {
  if (score >= 75) {
    return "Safe";
  } else if (score >= 50) {
    return "Moderate";
  } else {
    return "Risky";
  }
}


// ----- REVIEWS -----

// get all saved reviews (a list)
function getReviews() {
  var saved = localStorage.getItem("reviews");

  if (saved == null) {
    return [];
  }
  return JSON.parse(saved);
}

// add one review to the saved list
function saveReview(review) {
  var list = getReviews();
  list.push(review);
  localStorage.setItem("reviews", JSON.stringify(list));
}

// average stars of one place, as text
function getAverageStars(key) {
  var list = getReviews();
  var total = 0;
  var count = 0;

  for (var i = 0; i < list.length; i++) {
    if (list[i].area == key) {
      total = total + Number(list[i].stars);
      count = count + 1;
    }
  }

  if (count == 0) {
    return "No reviews yet";
  }
  return (total / count).toFixed(1) + " / 5 (" + count + " reviews)";
}

// make one review ready to show on the page
function makeReviewItem(review) {
  // old reviews of a place that no longer exists still work
  var placeName = "Unknown place";
  if (areas[review.area] != null) {
    placeName = areas[review.area].name;
  }

  var div = document.createElement("div");
  div.className = "review";

  var title = document.createElement("b");
  title.textContent = placeName + " - " + review.stars + " / 5";

  var text = document.createElement("p");
  text.textContent = review.comment + " (by " + review.name + ")";

  div.appendChild(title);
  div.appendChild(text);
  return div;
}
