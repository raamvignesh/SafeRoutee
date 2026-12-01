// ===== SAMPLE DATA =====
// These numbers are made up for now. Later we can change them
// (or get real data from a database).
var areas = {
  marina:        { name: "Marina Beach",               local: 78, police: 82, camera: 90, policeKm: 1.2, hospitalKm: 2.5 },
  ooty:          { name: "Ooty Lake Road",             local: 85, police: 80, camera: 60, policeKm: 0.8, hospitalKm: 3.0 },
  gandhipuram:   { name: "Gandhipuram Bus Stand",      local: 60, police: 55, camera: 75, policeKm: 0.5, hospitalKm: 1.5 },
  mahabalipuram: { name: "Mahabalipuram Shore Temple", local: 80, police: 85, camera: 70, policeKm: 1.0, hospitalKm: 4.0 },
  kodaikanal:    { name: "Kodaikanal Lake",            local: 88, police: 84, camera: 55, policeKm: 1.5, hospitalKm: 2.0 },
  oldmarket:     { name: "Old Market Lane",            local: 45, police: 40, camera: 35, policeKm: 2.5, hospitalKm: 3.5 }
};

// the score the local user is looking at right now
var localScore = 0;


// ===== SMALL HELPER FUNCTIONS =====

// score = average of the 3 sources (night time takes away 10 points)
function calculateScore(area, time) {
  var score = Math.round((area.local + area.police + area.camera) / 3);

  if (time == "night") {
    score = score - 10;
  }

  return score;
}

// give a category name for a score
function getCategory(score) {
  if (score >= 75) {
    return "Safe";
  } else if (score >= 50) {
    return "Moderate";
  } else {
    return "Risky";
  }
}

// the css class (colour) for a category: safe / moderate / risky
function getColor(score) {
  return getCategory(score).toLowerCase();
}


// ===== STEP 1 : user chooses Tourist or Local =====

function showTourist() {
  document.getElementById("touristBox").style.display = "block";
  document.getElementById("localBox").style.display = "none";
}

function showLocal() {
  document.getElementById("localBox").style.display = "block";
  document.getElementById("touristBox").style.display = "none";
}


// ===== TOURIST PART =====

function showTouristScore() {
  var key = document.getElementById("touristArea").value;
  var time = document.getElementById("touristTime").value;

  var area = areas[key];
  var score = calculateScore(area, time);
  var category = getCategory(score);
  var color = getColor(score);

  // put the values on the page
  document.getElementById("tName").textContent = area.name;

  document.getElementById("tScore").textContent = score;
  document.getElementById("tScore").className = "bigscore " + color;

  document.getElementById("tCategory").textContent = category;
  document.getElementById("tCategory").className = color;

  document.getElementById("tLocal").textContent = area.local + " / 100";
  document.getElementById("tPolice").textContent = area.police + " / 100";
  document.getElementById("tCamera").textContent = area.camera + " / 100";

  document.getElementById("tPoliceKm").textContent = area.policeKm;
  document.getElementById("tHospitalKm").textContent = area.hospitalKm;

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

  // show the result box
  document.getElementById("touristResult").style.display = "block";
}


// ===== LOCAL PART =====

function showLocalScore() {
  var key = document.getElementById("localArea").value;
  var area = areas[key];

  // locals see the day time score
  localScore = calculateScore(area, "day");

  document.getElementById("lName").textContent = area.name;
  document.getElementById("lMessage").textContent = "";
  document.getElementById("feelSafe").checked = false;
  document.getElementById("feelUnsafe").checked = false;
  document.getElementById("localComment").value = "";

  updateLocalScoreOnPage();

  // show the result box
  document.getElementById("localResult").style.display = "block";
}

// shows localScore and its category on the page
function updateLocalScoreOnPage() {
  var category = getCategory(localScore);
  var color = getColor(localScore);

  document.getElementById("lScore").textContent = localScore;
  document.getElementById("lScore").className = "bigscore " + color;

  document.getElementById("lCategory").textContent = category;
  document.getElementById("lCategory").className = color;
}

function submitReport() {
  var safe = document.getElementById("feelSafe").checked;
  var unsafe = document.getElementById("feelUnsafe").checked;
  var message = "";

  if (safe) {
    localScore = localScore + 2;
    message = "Thank you! Your report is sent for verification. The safety score went up.";
  } else if (unsafe) {
    localScore = localScore - 2;
    message = "Thank you! Your report is sent for verification. The safety score went down.";
  } else {
    message = "Please choose Safe or Not safe first. No changes are done.";
  }

  // keep the score between 0 and 100
  if (localScore > 100) {
    localScore = 100;
  }
  if (localScore < 0) {
    localScore = 0;
  }

  updateLocalScoreOnPage();
  document.getElementById("lMessage").textContent = message;
}
