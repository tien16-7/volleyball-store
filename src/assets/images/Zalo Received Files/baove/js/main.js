axios.get('./data/book.json')
  .then(res => {
    const books = res.data;
    const bookList = document.getElementById('book-list');

    books.forEach(book => {
      const bookHTML = `
        <div class="book" style="border: 1px solid #ccc; margin: 10px; padding: 10px;">
          <img src="${book.image}" alt="${book.title}" style="width: 100px;" />
          <h3>${book.title}</h3>
          <p>Tác giả: ${book.author}</p>
          <p>Giá: ${book.price.toLocaleString()} đ</p>
          <p>Khuyến mãi: ${book.discount}%</p>
          <button onclick="addToCart('${book.id}')">Add to cart</button>
        </div>
      `;
      bookList.innerHTML += bookHTML;
    });
  })
  .catch(error => {
    console.error("Lỗi khi tải dữ liệu:", error);
  });

function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  cart.push(id);
  localStorage.setItem('cart', JSON.stringify(cart));
  alert("✅ Đã thêm vào giỏ hàng!");
}
