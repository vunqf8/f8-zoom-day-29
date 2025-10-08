const API_BASED = "https://dummyjson.com/products";

const productContainer = document.querySelector(".product-grid");

async function getAllProduct(url) {
  try {
    const response = await fetch(url);

    if (response.ok) {
      const data = await response.json();
      console.log(data);

      return data.products;
    } else {
      console.log(`HTTP Error: ${response.status} ${response.statusText}`);
    }

    return null;
  } catch (error) {
    console.log(error);
    return null;
  }
}

async function renderProductList() {
  const productList = await getAllProduct(API_BASED);

  if (productList) {
    createCardProduct(productList);
  } else {
    console.error("Error happens. Can not fetch data.");
  }
}

function createCardProduct(productList) {
  productContainer.innerHTML = "";

  productList.map((product) => {
    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
          <span class="product-discount">${product.discountPercentage} %</span>

          <a href="./productDetails.html?id=${product.id}">
            <img
              src="${product.images[0]}"
              alt="${product.title}"
              class="product-image"
            />
          </a>
          <div class="product-content">
            <span class="category">${product.category}</span>
            <h2>Product name</h2>
            <div class="product-info">
              <div class="price">
                <span class="price-original">$${product.price}</span>
                <span class="price-discount">$${originalPrice(
                  product.price,
                  product.discountPercentage
                )}</span>
              </div>
              <div class="rating">
                <span class="stars">
                  ${renderStars(product.rating)}
                </span>
                <span class="rating-number">${
                  Math.round(product.rating * 2) / 2
                }</span>
              </div>
            </div>
            <a href="./productDetails.html?id=${
              product.id
            }" class="product-detail-link"
              >View Details</a
            >
          </div>
      `;
    productContainer.appendChild(card);
  });
}

renderProductList();
