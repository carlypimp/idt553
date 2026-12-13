
document.addEventListener("DOMContentLoaded", async function () {

  const placeholders = document.querySelectorAll(
    "[data-component-include]"
  );

  if (placeholders.length === 0) {
    return;
  }

  try {
    // Load the homepage HTML
    const response = await fetch("index.html");

    if (!response.ok) {
      throw new Error("Could not load index.html");
    }

    const html = await response.text();

    // Convert the homepage HTML into a document we can search
    const parser = new DOMParser();
    const homepage = parser.parseFromString(html, "text/html");

    // Find and insert each requested component
    placeholders.forEach(function (placeholder) {

      const componentName =
        placeholder.dataset.componentInclude;

      const component = homepage.querySelector(
        `[data-component="${componentName}"]`
      );

      if (component) {
        placeholder.replaceWith(
          component.cloneNode(true)
        );
      } else {
        console.error(
          "Component not found: " + componentName
        );
      }

    });

  } catch (error) {
    console.error("Component loading error:", error);
  }

});
