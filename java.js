"use strict"

const elAddBtn = document.querySelector("#addMovieBtn")
const elCancelBtn = document.querySelector("#cancelBtn")
const elBackdrop = document.querySelector("#backdrop")
const elModal = document.querySelector("#modal")

elAddBtn.addEventListener("click", function() {
      elBackdrop.classList.remove("hidden")
      elModal.classList.remove("hidden")

})

elAddBtn.addEventListener("click", function() {
      elBackdrop.classList.add("hidden")
      elModal.classList.add("hidden")

})
