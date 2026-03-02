let products = [
  { id: "P01", name: "Laptop MacBook Pro M3", price: 2000, category: "Laptop", inStock: true },
  { id: "P02", name: "Chuot không day Logitech", price: 45, category: "Phụ kiện", inStock: true },
  { id: "P03", name: "Bån phim cơ Keychron", price: 95, category: "Phụ kien", inStock: false },
  { id: "P04", name: "Man hinh Dell UltraSharp", price: 450, category: "Màn hình", inStock: true },
  { id: "P05", name: "Tai nghe Sony WH-1000XM5", price: 350, category: "Phụ kiện", inStock: true }
];

function getAvailableProductsSorted(products) {
  return products
    .filter(product => product.inStock)
    .sort((a, b) => b.price - a.price);
}

function getAccessoryNames(products) {
  return products
    .filter(product => product.category.toLowerCase().includes("phụ"))
    .map(product => product.name);
}

const availableSorted = getAvailableProductsSorted(products);
console.log("1️⃣ Danh sách ưu tiên (giá giảm dần):");
console.log(availableSorted);

const accessoryNames = getAccessoryNames(products);
console.log("2️⃣ Danh sách tên phụ kiện:");
console.log(accessoryNames);
