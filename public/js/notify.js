
  const params = new URLSearchParams(window.location.search);
  const msg = params.get("msg");
  const type = params.get("type") || "success";

  if (msg) {
    Swal.fire({
      icon: type,
      title: msg,
      timer: 2000,
      showConfirmButton: false
    });

    // remove message from URL after showing
    window.history.replaceState({}, document.title, "/products");
  }


document.addEventListener("DOMContentLoaded", () => {

  const forms = document.querySelectorAll(".delete-form");

  forms.forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      Swal.fire({
        title: "Do you want to delete it?",
        text: "This action cannot be undone!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, delete it",
        cancelButtonText: "No"
      }).then((result) => {
        if (result.isConfirmed) {
          form.submit();
        }
      });
    });
  });

});