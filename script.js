// KIET BOOKSTORE - JAVASCRIPT

// 1. BOOK DATABASE
let books = [
    {
        id: 1,
        name: "The C Programming Language",
        author: "Brian W. Kernighan",
        price: 450,
        category: "Programming",
        rating: "★★★★★",
        description: "A classic book for learning C programming and understanding computer science fundamentals.",
        image: "https://covers.openlibrary.org/b/isbn/9780131103627-L.jpg"
    },
    {
        id: 2,
        name: "Clean Code",
        author: "Robert C. Martin",
        price: 550,
        category: "Programming",
        rating: "★★★★★",
        description: "Learn how to write clean, readable and maintainable code.",
        image: "https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg"
    },
    {
        id: 3,
        name: "Effective Java",
        author: "Joshua Bloch",
        price: 600,
        category: "Programming",
        rating: "★★★★★",
        description: "A practical guide to writing better and more efficient Java programs.",
        image: "https://covers.openlibrary.org/b/isbn/9780134685991-L.jpg"
    },
    {
        id: 4,
        name: "Head First Design Patterns",
        author: "Eric Freeman",
        price: 500,
        category: "Technology",
        rating: "★★★★☆",
        description: "Understand important software design patterns through simple examples.",
        image: "https://covers.openlibrary.org/b/isbn/9780596007126-L.jpg"
    },
    {
        id: 5,
        name: "Artificial Intelligence",
        author: "Stuart Russell",
        price: 700,
        category: "Technology",
        rating: "★★★★★",
        description: "Explore artificial intelligence, intelligent systems and modern computing.",
        image: "https://covers.openlibrary.org/b/isbn/9780134610993-L.jpg"
    },
    {
        id: 6,
        name: "A Brief History of Time",
        author: "Stephen Hawking",
        price: 400,
        category: "Science",
        rating: "★★★★★",
        description: "Discover fascinating ideas about space, time and the universe.",
        image: "https://covers.openlibrary.org/b/isbn/9780553380163-L.jpg"
    }
];

// 2. LOAD SAVED DATA
let cart = JSON.parse(localStorage.getItem("kietCart")) || [];
let wishlist = JSON.parse(localStorage.getItem("kietWishlist")) || [];
let selectedCategory = "All";
let appliedCoupon = localStorage.getItem("kietCoupon") || "";

// 3. SAVE DATA
function saveData() {
    localStorage.setItem("kietCart", JSON.stringify(cart));
    localStorage.setItem("kietWishlist", JSON.stringify(wishlist));
    localStorage.setItem("kietCoupon", appliedCoupon);
}

// 4. NOTIFICATION
function showToast(message) {
    let toast = document.getElementById("toast");
    toast.innerText = message;
    toast.classList.add("show");

    setTimeout(function() {
        toast.classList.remove("show");
    }, 2500);
}

// 5. DISPLAY BOOKS
function displayBooks() {
    let container = document.getElementById("book-container");
    let search = document.getElementById("search-input").value.toLowerCase().trim();
    let sortValue = document.getElementById("sort-select").value;

    container.innerHTML = "";

    let filteredBooks = books.filter(function(book) {
        let searchMatch =
            book.name.toLowerCase().includes(search) ||
            book.author.toLowerCase().includes(search);

        let categoryMatch =
            selectedCategory === "All" ||
            book.category === selectedCategory;

        return searchMatch && categoryMatch;
    });

    // SORT BOOKS
    if (sortValue === "low") {
        filteredBooks.sort(function(a, b) {
            return a.price - b.price;
        });
    }

    if (sortValue === "high") {
        filteredBooks.sort(function(a, b) {
            return b.price - a.price;
        });
    }

    if (sortValue === "name") {
        filteredBooks.sort(function(a, b) {
            return a.name.localeCompare(b.name);
        });
    }

    document.getElementById("book-total").innerText = filteredBooks.length;
    document.getElementById("no-results").style.display =
        filteredBooks.length === 0 ? "block" : "none";

    filteredBooks.forEach(function(book) {
        let isSaved = wishlist.includes(book.id);
        let bookBadge = (book.id === 2 || book.id === 5)
            ? "★ Popular Choice"
            : book.category;

        container.innerHTML += `
            <div class="book-card">
                <div class="book-image">
                    <img src="${book.image}" alt="${book.name}"
                    onerror="this.src='https://placehold.co/150x200/f3f1eb/172b46?text=Book'">
                    <button class="heart-btn" onclick="toggleWishlist(${book.id})">
                        ${isSaved ? "♥" : "♡"}
                    </button>
                </div>
                <span class="book-category">${bookBadge}</span>
                <h3>${book.name}</h3>
                <p class="author">By ${book.author}</p>
                <div class="rating">${book.rating}</div>
                <div class="book-bottom">
                    <span class="price">₹${book.price}</span>
                    <button class="add-btn" onclick="addToCart(${book.id})">
                        + Add to Cart
                    </button>
                </div>
                <button class="details-btn" onclick="showBookDetails(${book.id})">
                    View Book Details
                </button>
            </div>
        `;
    });
}

// 6. ADD BOOK TO CART
function addToCart(id) {
    let selectedBook = books.find(function(book) {
        return book.id === id;
    });

    let existingBook = cart.find(function(book) {
        return book.id === id;
    });

    if (existingBook) {
        existingBook.quantity++;
    } else {
        cart.push({
            ...selectedBook,
            quantity: 1
        });
    }

    saveData();
    displayCart();
    showToast(selectedBook.name + " added to your cart!");
}

// 7. CHANGE QUANTITY
function changeQuantity(id, amount) {
    let book = cart.find(function(item) {
        return item.id === id;
    });

    if (book) {
        book.quantity += amount;

        if (book.quantity <= 0) {
            removeBook(id);
            return;
        }
    }

    saveData();
    displayCart();
}

// 8. REMOVE BOOK
function removeBook(id) {
    let book = cart.find(function(item) {
        return item.id === id;
    });

    cart = cart.filter(function(item) {
        return item.id !== id;
    });

    saveData();
    displayCart();

    if (book) {
        showToast(book.name + " removed from cart.");
    }
}

// 9. CLEAR CART
function clearCart() {
    cart = [];
    appliedCoupon = "";

    saveData();
    displayCart();

    document.getElementById("coupon-message").innerText = "";
    document.getElementById("coupon-input").value = "";

    showToast("Your shopping cart has been cleared.");
}

// 10. DISPLAY CART AND CALCULATE TOTAL
function displayCart() {
    let cartItems = document.getElementById("cart-items");
    let subtotal = 0;
    let totalQuantity = 0;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <span>🛍️</span>
                <h3>Your cart is empty</h3>
                <p>Explore our collection and add your favourite books.</p>
                <a href="#books">Browse Books →</a>
            </div>
        `;
    }

    cart.forEach(function(book) {
        let itemTotal = book.price * book.quantity;
        subtotal += itemTotal;
        totalQuantity += book.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${book.name}</h4>
                    <p>₹${book.price} per book</p>
                </div>
                <div class="quantity-control">
                    <button onclick="changeQuantity(${book.id}, -1)">−</button>
                    <span>${book.quantity}</span>
                    <button onclick="changeQuantity(${book.id}, 1)">+</button>
                </div>
                <div class="item-price">₹${itemTotal}</div>
                <button class="remove-btn" onclick="removeBook(${book.id})">Remove</button>
            </div>
        `;
    });

    // COUPON DISCOUNT
    let discount = 0;

    if (appliedCoupon === "KIET10" && subtotal > 0) {
        discount = Math.round(subtotal * 0.10);
    }

    // DELIVERY CHARGES
    let delivery = 0;

    if (subtotal > 0 && subtotal < 1000) {
        delivery = 50;
    }

    // FINAL PRICE
    let finalTotal = subtotal - discount + delivery;

    document.getElementById("cart-count").innerText = totalQuantity;
    document.getElementById("summary-count").innerText = totalQuantity;
    document.getElementById("subtotal").innerText = subtotal;
    document.getElementById("discount").innerText = "₹" + discount;
    document.getElementById("delivery-charge").innerText =
        delivery === 0 ? "FREE" : "₹" + delivery;
    document.getElementById("total").innerText = finalTotal;

    document.getElementById("coupon-message").innerText =
        appliedCoupon === "KIET10"
            ? "Coupon KIET10 applied successfully!"
            : "";
}

// 11. APPLY COUPON
function applyCoupon() {
    let code = document.getElementById("coupon-input").value.trim().toUpperCase();
    let message = document.getElementById("coupon-message");

    if (cart.length === 0) {
        message.innerText = "Add books before applying a coupon.";
        return;
    }

    if (code === "KIET10") {
        appliedCoupon = "KIET10";
        saveData();
        displayCart();
        message.innerText = "Success! You saved 10% on your books.";
        showToast("10% discount applied!");
    } else {
        appliedCoupon = "";
        saveData();
        displayCart();
        message.innerText = "Invalid coupon code. Try KIET10.";
    }
}

// 12. WISHLIST
function toggleWishlist(id) {
    if (wishlist.includes(id)) {
        wishlist = wishlist.filter(function(item) {
            return item !== id;
        });
        showToast("Removed from wishlist.");
    } else {
        wishlist.push(id);
        showToast("Book added to your wishlist!");
    }

    saveData();
    displayBooks();
    displayWishlist();
}

// 13. DISPLAY WISHLIST
function displayWishlist() {
    let container = document.getElementById("wishlist-container");
    container.innerHTML = "";

    document.getElementById("wishlist-count").innerText = wishlist.length;

    if (wishlist.length === 0) {
        container.innerHTML =
            "<p>Your wishlist is empty. Save your favourite books!</p>";
        return;
    }

    wishlist.forEach(function(id) {
        let book = books.find(function(item) {
            return item.id === id;
        });

        if (!book) return;

        container.innerHTML += `
            <div class="book-card">
                <div class="book-image">
                    <img src="${book.image}" alt="${book.name}"
                    onerror="this.src='https://placehold.co/150x200/f3f1eb/172b46?text=Book'">
                </div>
                <span class="book-category">${book.category}</span>
                <h3>${book.name}</h3>
                <p class="author">By ${book.author}</p>
                <div class="rating">${book.rating}</div>
                <h3>₹${book.price}</h3>
                <button class="add-btn" onclick="addToCart(${book.id})">
                    Add to Cart
                </button>
                <button class="details-btn" onclick="toggleWishlist(${book.id})">
                    Remove from Wishlist
                </button>
            </div>
        `;
    });
}

// 14. SHOW WISHLIST
function showWishlist() {
    document.getElementById("wishlist-section").scrollIntoView({
        behavior: "smooth"
    });
}

// 15. BOOK DETAILS POPUP
function showBookDetails(id) {
    let book = books.find(function(item) {
        return item.id === id;
    });

    document.getElementById("modal-details").innerHTML = `
        <img src="${book.image}" alt="${book.name}"
        onerror="this.src='https://placehold.co/150x200/f3f1eb/172b46?text=Book'">
        <span class="book-category">${book.category}</span>
        <h3>${book.name}</h3>
        <p>Author: ${book.author}</p>
        <p>${book.description}</p>
        <h2>₹${book.price}</h2>
        <button class="add-btn" onclick="addToCart(${book.id}); closeBookModal();">
            Add to Cart
        </button>
    `;

    document.getElementById("book-modal").classList.add("show");
}

// 16. CLOSE POPUP
function closeBookModal() {
    document.getElementById("book-modal").classList.remove("show");
}

// 17. CLOSE POPUP BY CLICKING OUTSIDE
document.getElementById("book-modal").addEventListener("click", function(event) {
    if (event.target === this) {
        closeBookModal();
    }
});

// 18. DARK MODE
let themeButton = document.getElementById("theme-toggle");

if (localStorage.getItem("kietTheme") === "dark") {
    document.body.classList.add("dark-mode");
}

function updateThemeButton() {
    themeButton.innerText =
        document.body.classList.contains("dark-mode")
            ? "☀️ Light Mode"
            : "🌙 Dark Mode";
}

updateThemeButton();

themeButton.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");

    let theme = document.body.classList.contains("dark-mode")
        ? "dark"
        : "light";

    localStorage.setItem("kietTheme", theme);
    updateThemeButton();
});

// 19. SEARCH
document.getElementById("search-input").addEventListener("input", displayBooks);

// 20. SORT
document.getElementById("sort-select").addEventListener("change", displayBooks);

// 21. CATEGORY FILTER
let filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");
        selectedCategory = button.dataset.category;
        displayBooks();
    });
});

// 22. DEMO CHECKOUT
function checkout() {
    if (cart.length === 0) {
        showToast("Your cart is empty!");
        return;
    }

    let amount = document.getElementById("total").innerText;

    let confirmOrder = confirm(
        "Confirm your demo order?\nTotal amount: ₹" + amount
    );

    if (confirmOrder) {
        alert(
            "Thank you for choosing KIET BookStore!\n" +
            "Your demo order total is ₹" + amount +
            "\nNo real order or payment has been processed."
        );

        cart = [];
        appliedCoupon = "";

        saveData();
        displayCart();

        document.getElementById("coupon-input").value = "";
        showToast("Demo order completed successfully!");
    }
}

// 23. INITIALIZE WEBSITE
displayBooks();
displayCart();
displayWishlist();
