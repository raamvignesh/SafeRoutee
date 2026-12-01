// ===== TOURIST PAGE =====

var selectedKey = null;    // the place the tourist clicked (nothing yet)

// run when the page opens
showWelcome();
showReviewList();
makeMap(choosePlace);


// ----- runs when the tourist clicks a place on the map -----
function choosePlace(key) {
  selectedKey = key;
  highlightMarker(key);

  document.getElementById("selectedName").textContent = areas[key].name;
  document.getElementById("reviewPlace").textContent = areas[key].name;

  showScore();

  // slide down to the score box
  document.getElementById("scoreBox").scrollIntoView({ behavior: "smooth" });
}


// ----- Box 1 : show the safety score -----
function showScore() {
  if (selectedKey == null) {
    return;
  }

  var key = selectedKey;
  var time = document.getElementById("checkTime").value;

  var area = areas[key];
  var score = calculateScore(key, time);
  var category = getCategory(score);
  var color = category.toLowerCase();   // safe / moderate / risky (css colour)

  document.getElementById("tName").textContent = area.name;

  document.getElementById("tScore").textContent = score;
  document.getElementById("tScore").className = "bigscore " + color;

  document.getElementById("tCategory").textContent = category;
  document.getElementById("tCategory").className = color;

  document.getElementById("tLocal").textContent = getLocalRating(key) + " / 100";
  document.getElementById("tPolice").textContent = area.police + " / 100";
  document.getElementById("tCamera").textContent = area.camera + " / 100";

  document.getElementById("tPoliceKm").textContent = area.policeKm;
  document.getElementById("tHospitalKm").textContent = area.hospitalKm;
  document.getElementById("tStars").textContent = getAverageStars(key);

  // latest update posted by a local
  var update = localStorage.getItem("update_" + key);
  if (update == null) {
    update = "No updates from locals yet.";
  }
  document.getElementById("tUpdate").textContent = update;

  // a small message for the tourist
  var note = "";

  if (time == "night") {
    note = "It is night time, so we reduced the score by 10 points. ";
  }

  if (category == "Safe") {
    note = note + "This area looks safe. Enjoy your trip!";
  } else if (category == "Moderate") {
    note = note + "Be careful here and stay in busy, well lit places.";
  } else {
    note = note + "This area looks risky. Try not to go alone.";
  }

  document.getElementById("tNote").textContent = note;

  // show the result
  document.getElementById("result").style.display = "block";
}


// ----- Box 2 : submit a review -----
function submitReview() {
  var stars = document.getElementById("reviewStars").value;
  var text = document.getElementById("reviewText").value.trim();
  var message = document.getElementById("reviewMessage");

  if (selectedKey == null) {
    message.textContent = "Please click the place you visited on the map first.";
    return;
  }

  if (text == "") {
    message.textContent = "Please write a short review first.";
    return;
  }

  var name = localStorage.getItem("name");
  if (name == null) {
    name = "Tourist";
  }

  saveReview({ area: selectedKey, stars: stars, comment: text, name: name });

  message.textContent = "Thank you! Your review is saved.";
  document.getElementById("reviewText").value = "";

  showReviewList();
}


// ----- Box 3 : show the latest 5 reviews -----
function showReviewList() {
  var box = document.getElementById("reviewList");
  var list = getReviews();

  box.innerHTML = "";

  if (list.length == 0) {
    box.textContent = "No reviews yet. Be the first!";
    return;
  }

  // newest first
  var shown = 0;
  for (var i = list.length - 1; i >= 0 && shown < 5; i--) {
    box.appendChild(makeReviewItem(list[i]));
    shown = shown + 1;
  }
}
