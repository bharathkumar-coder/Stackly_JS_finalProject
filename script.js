let allProducts = [];

let productContainer = document.getElementById("productContainer");
let loading = document.getElementById("loading");
let error = document.getElementById("error");
let searchInput = document.getElementById("searchInput");
let categoryFilter = document.getElementById("categoryFilter");
let sortPrice = document.getElementById("sortPrice");


// Fetch API Data
fetch("https://fakestoreapi.com/products/")
.then(function(response){
    return response.json();
})
.then(function(data){

    loading.style.display = "none";

    allProducts = data;

    displayProducts(allProducts);

    showCategories(allProducts);
})
.catch(function(){

    loading.style.display = "none";

    error.innerText = "Failed to load data";
});


// Display Products Function
function displayProducts(data){

    productContainer.innerHTML = "";

    data.forEach(function(product){

        let card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <img src="${product.image}" alt="product image">

            <h3>${product.title.substring(0,50)}</h3>

            <p class="price">$ ${product.price}</p>

            <p>${product.description.substring(0,60)}...</p>

            <button onclick="viewMore(${product.id})">
                View More
            </button>

            <button class="cart-btn" onclick="addToCart(${product.id})">
                Add To Cart
            </button>
        `;

        productContainer.appendChild(card);
    });
}


// View More Function
function viewMore(id){

    let selectedProduct = allProducts.find(function(product){
        return product.id === id;
    });

    alert(
        "Title: " + selectedProduct.title + "\n\n" +
        "Price: $" + selectedProduct.price + "\n\n" +
        "Category: " + selectedProduct.category + "\n\n" +
        "Description: " + selectedProduct.description
    );
}


// Search Functionality
searchInput.addEventListener("keyup", function(){

    let searchValue = searchInput.value.toLowerCase();

    let filteredProducts = allProducts.filter(function(product){

        return product.title.toLowerCase().includes(searchValue);
    });

    displayProducts(filteredProducts);
});


// Show Categories
function showCategories(products){

    let categories = [];

    products.forEach(function(product){

        if(!categories.includes(product.category)){
            categories.push(product.category);
        }
    });


    categories.forEach(function(category){

        let option = document.createElement("option");

        option.value = category;
        option.innerText = category;

        categoryFilter.appendChild(option);
    });
}


// Category Filter
categoryFilter.addEventListener("change", function(){

    let selectedCategory = categoryFilter.value;

    if(selectedCategory === "all"){
        displayProducts(allProducts);
    }
    else{

        let filteredCategory = allProducts.filter(function(product){
            return product.category === selectedCategory;
        });

        displayProducts(filteredCategory);
    }
});


// Sort Feature
sortPrice.addEventListener("change", function(){

    let sortedProducts = [...allProducts];

    if(sortPrice.value === "lowToHigh"){

        sortedProducts.sort(function(a,b){
            return a.price - b.price;
        });
    }

    else if(sortPrice.value === "highToLow"){

        sortedProducts.sort(function(a,b){
            return b.price - a.price;
        });
    }

    displayProducts(sortedProducts);
});


// Add To Cart
function addToCart(id){

    let selectedProduct = allProducts.find(function(product){
        return product.id === id;
    });

    let cartItems = JSON.parse(localStorage.getItem("cart")) || [];

    cartItems.push(selectedProduct);

    localStorage.setItem("cart", JSON.stringify(cartItems));

    alert("Product Added To Cart");
}