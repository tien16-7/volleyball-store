<?php


include 'thuonghieu.php';


$thuongHieu = new ThuongHieu();
$thuongHieu->setId('1');
$thuongHieu->setTen('Apple');
$thuongHieu->setHinhAnh('apple.jpg');


echo "Thông tin thương hiệu:<br>";
$thuongHieu->hienthi();

?>
