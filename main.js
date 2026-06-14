// API URL
// Restful API = HTTP Request API

const API_URL = "https://api.escuelajs.co/api/v1/products?offset=0&limit=12"

// Create async function to fetch the products

async function fetchProducts() {
    try {
        // call the api here and get success response
        const response = await fetch(API_URL);
        const products = await response.json();

        // ALWAYS CONSOLE LOG THE RESULT BEFORE USING IT, TO SEE THE FORMAT
        console.log(products)

        // Call the function that displays the product
        displayProducts(products)

    } catch (error) {
        // do something if the api fails
        console.log(error)

    }
}

// Get where the product will be display from HTML
const productsContainer = document.querySelector("#products")

// Create a function that displays every product by looping over (mapping) and using HTML

function displayProducts(products) {

    // Step 1: Map over the products and then the result should go to productsContainer using innerHTML

    const cards = products.map((product) => {
        return `
            <div class="card">
                 <img src="${product.images[0]}" alt="${product.title}" />
                <div class="card-body">
                    <p class="category">${product.category.name}</p>
                    <h2>${product.title}</h2>
                    <p class="price">$${product.price}</p> 
                </div>
            </div>
        `
    }).join("")

  productsContainer.innerHTML = cards
}

fetchProducts()