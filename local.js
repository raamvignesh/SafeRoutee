// ===== LOCAL PAGE =====

var selectedKey = null;    // the place the local clicked (nothing yet)

// run when the page opens
showWelcome();
makeMap(choosePlace);


// ----- runs when the local clicks a place on the map -----
function choosePlace(key) {
  selectedKey = key;
  highlightMarker(key);

  // show the boxes that were hidden
  document.getElementById("localDetails").style.display = "block";

  showArea();

  // slide down to the area box
  document.getElementById("areaBox").scrollIntoView({ behavior: "smooth" });
}


// ----- Box 1 + Box 3 : show the chosen place -----
function showArea() {
  var key = selectedKey;

  var score = calculateScore(key, "day");
  var category = getCategory(score);
  var color = category.toLowerCase();

  document.getElementById("lName").textContent = areas[key].name;

  document.getElementById("lScore").textContent = score;
  document.getElementById("lScore").className = "bigscore " + color;

  document.getElementById("lCategory").textContent = category;
  document.getElementById("lCategory").className = color;

  var update = localStorage.getItem("update_" + key);
  if (update == null) {
    update = "No updates yet.";
  }
  document.getElementById("lUpdate").textContent = update;

  document.getElementById("lMessage").textContent = "";

  showAreaReviews(key);
}

// show the tourist reviews of this place only
function showAreaReviews(key) {
  var box = document.getElementById("reviewList");
  var list = getReviews();
  var found = 0;

  box.innerHTML = "";

  for (var i = list.length - 1; i >= 0; i--) {
    if (list[i].area == key) {
      box.appendChild(makeReviewItem(list[i]));
      found = found + 1;
    }
  }

  if (found == 0) {
    box.textContent = "No tourist reviews for this place yet.";
  }
}


// ----- Box 2 : give a safety score and post an update -----
function submitLocal() {
  var newRating = Number(document.getElementById("myRating").value);
  var note = document.getElementById("myUpdate").value.trim();

  // new local rating = average of the old rating and your rating
  var oldRating = getLocalRating(selectedKey);
  var updated = Math.round((oldRating + newRating) / 2);
  localStorage.setItem("local_" + selectedKey, updated);

  // save the update text (if the local wrote one)
  if (note != "") {
    var today = new Date().toLocaleDateString();
    localStorage.setItem("update_" + selectedKey, note + " (" + today + ")");
  }

  document.getElementById("myUpdate").value = "";

  showArea();
  refreshMarkers();    // the circle colour on the map may change
  document.getElementById("lMessage").textContent = "Thank you! Your report is saved and the score is updated.";
}
