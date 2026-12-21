


const button = document.getElementById("searchBtn");
const result = document.getElementById("result");

button.addEventListener("click", async () => {
    const code = document.getElementById("countryCode")
        .value.trim().toUpperCase();

    if (!/^[A-Z]{2}$/.test(code)) {
        result.textContent = "Enter a two-letter country code.";
        return;
    }

    result.textContent = "Loading...";

    try {
        const response = await fetch(
            `https://countries.dev/alpha/${code}`
        );

        if (!response.ok) {
            throw new Error("Country not found");
        }

        const data = await response.json();

        result.textContent =
            `Country: ${data.name?.common ?? data.name ?? "Unknown"}`;

    } catch (error) {
        result.textContent = error.message;
    }
});
