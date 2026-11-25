// Q6 – E-Commerce Dashboard: Product Card Fetcher
// Run in a browser console or in Node.js 18+ (which includes fetch).

async function fetchProducts() {
    try {
        const response = await fetch("https://fakestoreapi.com/products");

        // fetch() does not reject automatically for HTTP error status codes.
        if (!response.ok) {
            throw new Error("HTTP error: " + response.status);
        }

        const products = await response.json();

        products.forEach(product => {
            console.log("Product:", product.title);
            console.log("Price: $" + product.price);
            console.log("Image:", product.image);
            console.log("------------------------------");
        });

        // Bonus: Create product cards when this file runs in a browser
        // and an element with id="product-container" exists in the HTML.
        if (typeof document !== "undefined") {
            const container = document.getElementById("product-container");

            if (container) {
                products.forEach(product => {
                    const card = document.createElement("div");
                    const title = document.createElement("h3");
                    const price = document.createElement("p");
                    const image = document.createElement("img");

                    title.textContent = product.title;
                    price.textContent = "$" + product.price;
                    image.src = product.image;
                    image.alt = product.title;
                    image.width = 120;

                    card.append(title, price, image);
                    container.appendChild(card);
                });
            }
        }
    } catch (error) {
        console.error("Failed to load products. Please try again.", error);
    }
}

fetchProducts();

// Optional HTML for the browser bonus:
// <div id="product-container"></div>
