const form = document.getElementById("contact-form");

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = form["name"].value;
    const email = form["email"].value;
    const message = form["message"].value;

    const response = await fetch("/api/send-mail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
    });

    if (response.ok) {
        form.reset();
    } else {
        console.error("An error occurred while sending the mail.");
    }
});
