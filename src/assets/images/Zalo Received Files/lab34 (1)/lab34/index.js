const API_URL = "http://localhost:3000/products"; 

document.addEventListener("DOMContentLoaded", getProducts); 
document.getElementById("productForm").addEventListener("submit", handleSubmit);


async function getProducts() {
    try {
        const response = await axios.get(API_URL);
        const products = response.data;
        renderProducts(products);
    } catch (error) {
        console.error("Lỗi khi lấy danh sách sản phẩm", error);
    }
}


async function handleSubmit(event) {
    event.preventDefault();

    const id = document.getElementById("productId").value;
    const name = document.getElementById("name").value;
    const price = document.getElementById("price").value;
    const description = document.getElementById("des").value;
    const img = document.getElementById("img").files[0]; 

    const product = { name, price, description };

    if (img) {
        product.img = `/img/${img.name}`; 
    }

    try {
        if (id) {
           
            await axios.put(`${API_URL}/${id}`, product);
        } else {
            
            const response = await axios.post(API_URL, { ...product, id: Date.now().toString() });
        }
        resetForm();
        getProducts();
    } catch (error) {
        console.error("Lỗi khi thêm/cập nhật sản phẩm", error);
    }
}


async function deleteProduct(id) {
    console.log("Xóa sản phẩm với ID:", id); 
    try {
        await axios.delete(`${API_URL}/${id}`);
        getProducts(); 
    } catch (error) {
        console.error("Lỗi khi xóa sản phẩm", error);
    }
}


async function editProduct(id) {
    try {
        const response = await axios.get(`${API_URL}/${id}`);
        const product = response.data;

        document.getElementById("productId").value = product.id;
        document.getElementById("name").value = product.name;
        document.getElementById("price").value = product.price;
        document.getElementById("des").value = product.description;
    } catch (error) {
        console.error("Lỗi khi lấy sản phẩm để chỉnh sửa", error);
    }
}


function renderProducts(products) {
    const productList = document.getElementById("productList");
    productList.innerHTML = "";

    products.forEach(product => {
        const li = document.createElement("li");
        li.innerHTML = `
            <strong>${product.name}</strong> - ${product.price}$
            <p>${product.description}</p>
            ${product.img ? `<img src="${product.img}" alt="${product.name}" style="max-height: 100px;">` : ''}
            <button onclick="editProduct('${product.id}')">Sửa</button>
            <button onclick="deleteProduct('${product.id}')">Xóa</button>
        `;
        productList.appendChild(li);
    });
}

// Reset form
function resetForm() {
    document.getElementById("productId").value = "";
    document.getElementById("name").value = "";
    document.getElementById("price").value = "";
    document.getElementById("des").value = "";
}
