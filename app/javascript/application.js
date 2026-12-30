// Configure your import map in config/importmap.rb. Read more: https://github.com/rails/importmap-rails
import "@hotwired/turbo-rails"
import "controllers"

function setupDatePicker() {
  $(".js-picker").bootstrapMaterialDatePicker({
    time: false,
    weekStart: 0,
    switchOnClick: true,
    format: "YYYY/MM/DD",
    okText: "OK",
    cancelText: "キャンセル"
  });
}

document.addEventListener("turbo:load", setupDatePicker);
document.addEventListener("turbo:render", setupDatePicker);

function updateDisplay(message) {
  $("#modal-id").text(message);
  var exampleModal = new bootstrap.Modal(document.getElementById('exampleModal'))
  exampleModal.show()
  return new Promise((resolve, reject) => {
    $("#modal-ok").off("click").on("click", function() {
      resolve(true);
      exampleModal.hide()
    });
  });
}

Turbo.config.forms.confirm = updateDisplay