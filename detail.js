const API_BASED = "https://dummyjson.com/products";

const productDetail = document.querySelector(".product-detail");

loadProductDetail();

async function getProductId(proId) {
  try {
    const response = await fetch(`${API_BASED}/${proId}`);

    if (response.ok) {
      const data = await response.json();
      return data;
    } else {
      console.log(`HTTP Error: ${response.status} ${response.statusText}`);
    }
    return null;
  } catch (error) {
    console.log(error);
    return null;
  }
}

async function loadProductDetail() {
  const param = new URLSearchParams(window.location.search);

  const productId = param.get("id");

  const product = await getProductId(productId);

  if (product) {
    renderProductDetail(product);
  } else {
    document.querySelector(".product-detail").innerHTML =
      "<p>Product is out of stock</p>";
  }
}

function renderProductDetail(product) {
  const productDetailContainer = document.querySelector(
    ".product-detail__container"
  );

  const html = `
        <div class="product-detail__image">
            <img
              src="${product.images[0]}"
              alt="${product.title}"
            />
            <span class="product-discount">10.8%</span>
          </div>
          <div class="product-detail__content">
            <h2>${product.title}</h2>
            <div class="product-detail__price">
              <span class="price-original">$${product.price}
              </span>
              <span class="price-discount">$${originalPrice(
                product.price,
                product.discountPercentage
              )}</span>
            </div>
            <p class="description">
              Đây là mô tả chi tiết về sản phẩm 1. Sản phẩm này có nhiều tính
              năng nổi bật, chất lượng cao, phù hợp với nhu cầu sử dụng hàng
              ngày.
            </p>
            <div class="product-detail__info">
              <div class="info-item">
                <strong>Category: </strong>
                <span>${product.category}</span>
              </div>
              <div class="info-item">
                <strong>Tags: </strong>
                <span>beauty</span>
              </div>
              <div class="info-item">
                <strong>Stock: </strong>
                <span>99</span>
              </div>
              <div class="info-item">
                <strong>Brand: </strong>
                <span>Essence</span>
              </div>
            </div>
          </div>
            `;

  productDetailContainer.innerHTML += html;
}
