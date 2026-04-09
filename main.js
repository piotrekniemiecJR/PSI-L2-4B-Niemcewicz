function toggleReason() {
  const reason = document.getElementById("reason");

  if (reason.classList.contains("hidden")) {
    reason.classList.remove("hidden");
  } else {
    reason.classList.add("hidden");
  }
}