CREATE DATABASE game;
USE game;

-- Bảng Users
CREATE TABLE Users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username varchar(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    address TEXT,
    phone VARCHAR(20),
    role ENUM('admin', 'customer') NOT NULL,
    create_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    update_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Bảng Categories
CREATE TABLE Categories (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    img VARCHAR(255)
);

-- Bảng Brand
CREATE TABLE Brand (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    img VARCHAR(255)
);

-- Bảng Products
CREATE TABLE Products (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    img VARCHAR(255),
    description TEXT,
    sold INT DEFAULT 0,
    stock INT DEFAULT 0,
    brand_id INT,
    category_id INT,
    FOREIGN KEY (brand_id) REFERENCES Brand(id) ON DELETE SET NULL,
    FOREIGN KEY (category_id) REFERENCES Categories(id) ON DELETE SET NULL
);

-- Bảng ProductCategory (Giữ lại để hỗ trợ sản phẩm có nhiều danh mục)
CREATE TABLE ProductCategory (
    product_id INT,
    category_id INT,
    PRIMARY KEY (product_id, category_id),
    FOREIGN KEY (product_id) REFERENCES Products(id) ON DELETE CASCADE,
    FOREIGN KEY (category_id) REFERENCES Categories(id) ON DELETE CASCADE
);

-- Bảng Orders (Đổi tên từ Order để tránh lỗi SQL)
CREATE TABLE Orders (
    id INT PRIMARY KEY AUTO_INCREMENT,
    order_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    name VARCHAR(255),
    phone VARCHAR(20),
    address TEXT,
    note TEXT,
    total_price DECIMAL(10,2) NOT NULL,
    status ENUM('pending', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending',
    user_id INT,
    FOREIGN KEY (user_id) REFERENCES Users(id) ON DELETE CASCADE
);

-- Bảng OrderDetails (Chi tiết đơn hàng)
CREATE TABLE OrderDetails (
    order_id INT,
    product_id INT,
    quantity INT NOT NULL,
    price DECIMAL(10,2) NOT NULL, 
    total_price DECIMAL(10,2) GENERATED ALWAYS AS (quantity * price) STORED,
    PRIMARY KEY (order_id, product_id),
    FOREIGN KEY (order_id) REFERENCES Orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES Products(id) ON DELETE CASCADE
);

-- Bảng Reviews (Đánh giá sản phẩm)
CREATE TABLE Reviews (
    id INT PRIMARY KEY AUTO_INCREMENT,
    date DATETIME DEFAULT CURRENT_TIMESTAMP,
    rating INT CHECK (rating BETWEEN 1 AND 5),
    comment TEXT,
    user_id INT,
    product_id INT,
    FOREIGN KEY (user_id) REFERENCES Users(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES Products(id) ON DELETE CASCADE
);

-- Bảng Favorite (Sản phẩm yêu thích)
CREATE TABLE Favorite (
    product_id INT,
    user_id INT,
    time DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (product_id, user_id),
    FOREIGN KEY (product_id) REFERENCES Products(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES Users(id) ON DELETE CASCADE
);

-- Bảng Images (Hình ảnh sản phẩm)
CREATE TABLE Images (
    id INT PRIMARY KEY AUTO_INCREMENT,
    img_view VARCHAR(255),
    url VARCHAR(255),
    product_id INT,
    FOREIGN KEY (product_id) REFERENCES Products(id) ON DELETE CASCADE
);


UPDATE Products p
JOIN (
    SELECT product_id, SUM(quantity) AS total_sold
    FROM OrderDetails
    GROUP BY product_id
) od ON p.id = od.product_id
SET p.sold = od.total_sold;


UPDATE Products p
JOIN OrderDetails od ON p.id = od.product_id
JOIN Orders o ON od.order_id = o.id
SET p.sold = p.sold - od.quantity
WHERE o.status = 'cancelled';
   
