let products = [
    {
        "name": "Water Bottle",
        "price": "$100",
        "brand": "Cello",
        "offer": "10% offer",
        "type": "Sipper",
        "capacity": "500ml",
        "material": "Steel",
        "ratings": "4.5",
        "discount": "10%",
        "availability": "In Stock"
    },
    {
        "name": "Laptop Backpack",
        "price": "$1200",
        "brand": "Wildcraft",
        "offer": "15% offer",
        "type": "Casual",
        "capacity": "25L",
        "material": "Polyester",
        "ratings": "4.7",
        "discount": "15%",
        "availability": "In Stock"
    },
    {
        "name": "Bluetooth Speaker",
        "price": "$150",
        "brand": "JBL",
        "offer": "20% offer",
        "type": "Portable",
        "capacity": "10 hrs battery",
        "material": "Plastic",
        "ratings": "4.8",
        "discount": "20%",
        "availability": "In Stock"
    },
    {
        "name": "Smartphone",
        "price": "$800",
        "brand": "Samsung",
        "offer": "5% offer",
        "type": "Android",
        "capacity": "128GB",
        "material": "Glass & Metal",
        "ratings": "4.6",
        "discount": "5%",
        "availability": "In Stock"
    },
    {
        "name": "Running Shoes",
        "price": "$90",
        "brand": "Nike",
        "offer": "25% offer",
        "type": "Sports",
        "capacity": "Size 9",
        "material": "Mesh",
        "ratings": "4.4",
        "discount": "25%",
        "availability": "In Stock"
    },
    {
        "name": "Wrist Watch",
        "price": "$250",
        "brand": "Fossil",
        "offer": "10% offer",
        "type": "Analog",
        "capacity": "Water Resistant",
        "material": "Stainless Steel",
        "ratings": "4.5",
        "discount": "10%",
        "availability": "In Stock"
    },
    {
        "name": "Microwave Oven",
        "price": "$300",
        "brand": "LG",
        "offer": "12% offer",
        "type": "Convection",
        "capacity": "28L",
        "material": "Metal",
        "ratings": "4.6",
        "discount": "12%",
        "availability": "In Stock"
    },
    {
        "name": "LED TV",
        "price": "$900",
        "brand": "Sony",
        "offer": "18% offer",
        "type": "Smart TV",
        "capacity": "55 inch",
        "material": "Plastic Frame",
        "ratings": "4.7",
        "discount": "18%",
        "availability": "In Stock"
    },
    {
        "name": "Headphones",
        "price": "$120",
        "brand": "Sony",
        "offer": "15% offer",
        "type": "Over-Ear",
        "capacity": "30 hrs battery",
        "material": "Plastic & Foam",
        "ratings": "4.6",
        "discount": "15%",
        "availability": "In Stock"
    },
    {
        "name": "Coffee Maker",
        "price": "$80",
        "brand": "Philips",
        "offer": "10% offer",
        "type": "Drip",
        "capacity": "1.5L",
        "material": "Plastic & Steel",
        "ratings": "4.3",
        "discount": "10%",
        "availability": "In Stock"
    },
    {
        "name": "Gaming Mouse",
        "price": "$50",
        "brand": "Logitech",
        "offer": "5% offer",
        "type": "Wired",
        "capacity": "6 Buttons",
        "material": "Plastic",
        "ratings": "4.5",
        "discount": "5%",
        "availability": "In Stock"
    },
    {
        "name": "Fitness Band",
        "price": "$60",
        "brand": "Fitbit",
        "offer": "8% offer",
        "type": "Digital",
        "capacity": "7 days battery",
        "material": "Silicone",
        "ratings": "4.4",
        "discount": "8%",
        "availability": "In Stock"
    }
]

let itemsPerPage = 6;
let currentPage = 1;
let sortAsc = true;
let filteredProducts = [...products];

// Display products
function displayProducts() {
    const productContainer = document.getElementById("product-container");
    productContainer.innerHTML = "";

    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedProducts = filteredProducts.slice(startIndex, endIndex);


    if(paginatedProducts.length === 0) {
        productContainer.innerHTML = `
         <div class="col-12 text-center text-muted mt-4">
           <h5>No Records Found</h5>
         </div>  
        `;
        return;
    }

    paginatedProducts.forEach((product, index) => {
        productContainer.innerHTML += `
            <div class="col-md-4">
                <div class="card shadow-md h-100">
                    <div class="card-body">
                        <h5 class="card-title">${product.name}</h5>
                        <p><strong>Price:</strong> ${product.price}</p>
                        <p><strong>Brand:</strong> ${product.brand}</p>
                        <p><strong>Offer:</strong> ${product.offer}</p>
                        <p><strong>Type:</strong> ${product.type}</p>
                        <p><strong>Capacity:</strong> ${product.capacity}</p>
                        <p><strong>Material:</strong> ${product.material}</p>
                        <p><strong>Ratings:</strong> ${product.ratings}</p>
                        <p><strong>Discount:</strong> ${product.discount}</p>
                        <p><strong>Availability:</strong> ${product.availability}</p>
                        <div class="d-flex justify-content-between mt-3">
                            <button class="btn btn-warning btn-sm" onclick="editProduct(${startIndex + index})">Update</button>
                            <button class="btn btn-danger btn-sm" onclick="deleteProduct(${startIndex + index})">Delete</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
}

// Setup pagination
function setupPagination() {
    const pagination = document.getElementById("pagination");
    pagination.innerHTML = "";
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

    pagination.innerHTML += `
        <li class="page-item ${currentPage === 1 ? 'disabled' : ''}">
            <a class="page-link" href="#" onclick="changePage(${currentPage - 1})">Previous</a>
        </li>
    `;

    for (let i = 1; i <= totalPages; i++) {
        pagination.innerHTML += `
            <li class="page-item ${currentPage === i ? 'active' : ''}">
                <a class="page-link" href="#" onclick="changePage(${i})">${i}</a>
            </li>
        `;
    }

    pagination.innerHTML += `
        <li class="page-item ${currentPage === totalPages ? 'disabled' : ''}">
            <a class="page-link" href="#" onclick="changePage(${currentPage + 1})">Next</a>
        </li>
    `;
}

// Change page
function changePage(page) {
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    if (page >= 1 && page <= totalPages) {
        currentPage = page;
        displayProducts();
        setupPagination();
    }
}

// Add or Update product
document.getElementById("productForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const formData = {
        name: document.getElementById("name").value,
        price: document.getElementById("price").value,
        brand: document.getElementById("brand").value,
        offer: document.getElementById("offer").value,
        type: document.getElementById("type").value,
        capacity: document.getElementById("capacity").value,
        material: document.getElementById("material").value,
        ratings: document.getElementById("ratings").value,
        discount: document.getElementById("discount").value,
        availability: document.getElementById("availability").value
    };
    const editIndex = document.getElementById("editIndex").value;
    if (editIndex) {
        products[editIndex] = formData;
        document.getElementById("editIndex").value = "";
    } else {
        products.push(formData);
    }
    this.reset();
    applyFilters();
});

// Edit product
function editProduct(index) {
    const product = filteredProducts[index];
    document.getElementById("name").value = product.name;
    document.getElementById("price").value = product.price;
    document.getElementById("brand").value = product.brand;
    document.getElementById("offer").value = product.offer;
    document.getElementById("type").value = product.type;
    document.getElementById("capacity").value = product.capacity;
    document.getElementById("material").value = product.material;
    document.getElementById("ratings").value = product.ratings;
    document.getElementById("discount").value = product.discount;
    document.getElementById("availability").value = product.availability;
    document.getElementById("editIndex").value = products.indexOf(product);
}

// Delete product
function deleteProduct(index) {
    if (confirm("Are you sure?")) {
        const realIndex = products.indexOf(filteredProducts[index]);
        products.splice(realIndex, 1);
        applyFilters();
    }
}

// Sort by name ascending
document.getElementById("sortNameBtn").addEventListener("click", () => {
    filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
    currentPage = 1;
    displayProducts();
    setupPagination();
});

// Filter
function applyFilters() {
    const brandFilter = document.getElementById("filterBrand").value;
    const availabilityFilter = document.getElementById("filterAvailability").value;
    filteredProducts = products.filter(p => {
        return (brandFilter === "" || p.brand === brandFilter) &&
               (availabilityFilter === "" || p.availability === availabilityFilter);
    });
    filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
    currentPage = 1;
    displayProducts();
    setupPagination();
    updateBrandFilter();
}

function updateBrandFilter() {
    const brandSelect = document.getElementById("filterBrand");
    const brands = [...new Set(products.map(p => p.brand))];
    brandSelect.innerHTML = `<option value="">Filter by Brand</option>`;
    brands.forEach(b => {
        brandSelect.innerHTML += `<option value="${b}">${b}</option>`;
    });
}

// Filter change events
document.getElementById("filterBrand").addEventListener("change", applyFilters);
document.getElementById("filterAvailability").addEventListener("change", applyFilters);

// Initial load
applyFilters();