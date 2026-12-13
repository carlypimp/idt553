
document.addEventListener("DOMContentLoaded", async function () {

  const components = document.querySelectorAll("[data-include]");

  await Promise.all(
    Array.from(components).map(async element => {

      const file = element.getAttribute("data-include");

      try {
        const response = await fetch(file);

        if (!response.ok) {
          throw new Error(`Could not load ${file}`);
        }

        element.innerHTML = await response.text();

      } catch (error) {
        console.error("Component loading error:", error);
      }

    })
  );

});

