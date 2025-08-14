// Lấy danh sách ID sản phẩm từ localStorage
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function saveCartAndReload() {
  localStorage.setItem('cart', JSON.stringify(cart));
  location.reload(); // Reload để cập nhật lại giao diện
}

axios.get('./data/book.json')
  .then(res => {
    const books = res.data;
    const cartItemsContainer = document.getElementById('cart-items');
    let total = 0;

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = "<p>Giỏ hàng trống.</p>";
      return;
    }

    cart.forEach((bookId, index) => {
      const book = books.find(b => b.id === bookId);
      if (book) {
        const priceAfterDiscount = book.price * (1 - book.discount / 100);
        total += priceAfterDiscount;

        cartItemsContainer.innerHTML += `
          <div style="border-bottom:1px solid #ccc; margin-bottom:10px;">
            <h3>${book.title}</h3>
            <p>Tác giả: ${book.author}</p>
            <p>Giá gốc: ${book.price.toLocaleString()}đ</p>
            <p>Khuyến mãi: ${book.discount}%</p>
            <p>Giá sau giảm: ${priceAfterDiscount.toLocaleString()}đ</p>
            <button onclick="removeFromCart(${index})">❌ Xoá</button>
          </div>
        `;
      }
    });

    document.getElementById('total-price').textContent = `Tổng tiền: ${total.toLocaleString()}đ`;
  })
  .catch(err => {
    console.error("Lỗi khi tải dữ liệu:", err);
  });

// Hàm xoá sản phẩm theo vị trí trong giỏ hàng
function removeFromCart(index) {
  if (confirm("Bạn có chắc muốn xoá sản phẩm này?")) {
    cart.splice(index, 1); // Xoá theo vị trí
    saveCartAndReload();
  }
}
