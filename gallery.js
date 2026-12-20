function upDate(previewPic) {
  console.log("upDate triggered for:", previewPic.alt);

  var displayDiv = document.getElementById("image");
  displayDiv.style.backgroundImage = "url('" + previewPic.src + "')";
  displayDiv.textContent = previewPic.alt;
  displayDiv.setAttribute("aria-label", previewPic.alt);
}

function unDo() {
  console.log("unDo triggered");

  var displayDiv = document.getElementById("image");
  displayDiv.style.backgroundImage = "url('')";
  displayDiv.textContent = "Hover over an image below to display here.";
  displayDiv.setAttribute("aria-label", "Hover over an image below to display here.");
}

function addTabFocus() {
  console.log("onload event triggered: adding tabindex attributes to gallery images.");

  var images = document.querySelectorAll(".gallery img");
  for (var i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
    console.log("Added tabindex=0 to image " + (i + 1) + ": " + images[i].alt);
  }
}