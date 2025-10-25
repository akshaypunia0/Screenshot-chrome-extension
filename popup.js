const titleSpan = document.getElementById("title");
const urlSpan = document.getElementById("url");
const captureBtn = document.querySelector(".captureBtn");
const loader = document.getElementById("loader");
const screenshotImg = document.getElementById("screenshotImg");
const successText = document.getElementById("successText");

// Show current tab info on popup load
document.addEventListener("DOMContentLoaded", async () => {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    titleSpan.textContent = tab.title;
    urlSpan.textContent = tab.url;
  } catch (err) {
    titleSpan.textContent = "Error";
    urlSpan.textContent = "Error";
  }
});

// Capture screenshot on button click
captureBtn.addEventListener("click", async () => {
  // Show loader and hide previous image/message
  loader.style.display = "block";
  successText.style.display = "none";
  screenshotImg.style.display = "none";

  try {
    const imageURL = await chrome.tabs.captureVisibleTab();

    // Show screenshot in popup
    screenshotImg.src = imageURL;
    screenshotImg.style.display = "block";

    // Automatically download screenshot with random 6-digit filename
    downloadScreenshot(imageURL);

    // Show success message
    successText.style.display = "block";
  } catch (error) {
    alert("Some error occurred");
    console.error(error);
  } finally {
    // Hide loader
    loader.style.display = "none";
  }
});

// Function to download image with random filename
function downloadScreenshot(url) {
  const randomNumber = Math.floor(100000 + Math.random() * 900000);
  const anchorTag = document.createElement("a");
  anchorTag.href = url;
  anchorTag.download = `screenshot${randomNumber}.png`;
  anchorTag.click();
}
