
let contactBtn = document.querySelector("#contact .icons a #Ring"); // Selects the button inside #contact

contactBtn.addEventListener('click', function (event) {
    const confirmation = confirm("Do you really want to call +201287593651?");
    if (!confirmation) {
        event.preventDefault(); // Prevent the default action
    }
});