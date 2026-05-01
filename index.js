let foodItem = [
  {
    id: 1,
    itemName: "Chocolate Brownie",
    price: "₹120",
    category: "sweets",
    image: "./image/sweet1.jpg",
    description:
      "A rich and fudgy chocolate dessert topped with melted chocolate and nuts.",
  },
  {
    id: 2,
    itemName: "Black Forest Cake",
    price: "₹250",
    category: "sweets",
    image: "./image/sweet2.jpg",
    description:
      "A classic chocolate cake layered with whipped cream and cherries for a delightful taste",
  },
  {
    id: 3,
    itemName: "Choco Chip Cookies",
    price: "₹100",
    category: "sweets",
    image: "./image/sweet3.jpg",
    description:
      "Crispy and buttery cookies loaded with delicious chocolate chips.",
  },
  {
    id: 4,
    itemName: "Paneer Butter Masala",
    price: "₹180",
    category: "veg",
    image: "./image/veg1.jpg",
    description:
      "Soft paneer cubes cooked in a rich and creamy tomato-based gravy with aromatic spices.",
  },

  {
    id: 5,
    itemName: "Veg Biryani",
    price: "₹210",
    category: "veg",
    image: "./image/veg2.jpg",
    description:
      "A flavorful rice dish cooked with fresh vegetables, herbs, and traditional Indian spices.",
  },

  {
    id: 6,
    itemName: "Veg Sandwich",
    price: "₹90",
    category: "veg",
    image: "./image/veg3.jpg",
    description:
      "A healthy mix of fresh vegetables layered between toasted bread with delicious sauces.",
  },

  {
    id: 7,
    itemName: "White Sauce Pasta",
    price: "₹180",
    category: "pasta",
    image: "./image/pasta1.jpg",
    description:
      "Creamy and smooth pasta cooked in rich white sauce with fresh vegetables and herbs.",
  },

  {
    id: 7,
    itemName: "Red Sauce Pasta",
    price: "₹160",
    category: "pasta",
    image: "./image/pasta2.jpg",
    description:
      "Tangy and flavorful pasta made with tomato-based sauce, garlic, and spices.",
  },
  {
    id: 7,
    itemName: "Cheese Pasta",
    price: "₹200",
    category: "pasta",
    image: "./image/pasta3.jpg",
    description:
      "Delicious pasta loaded with melted cheese, giving a rich and creamy taste.",
  },
  {
    id: 8,
    itemName: "Spicy Arrabbiata Pasta",
    price: "₹190",
    category: "pasta",
    image: "./image/pasta4.jpg",
    description:
      "Pasta tossed in a spicy tomato sauce with chili flakes and garlic for a bold flavor.",
  },
  {
    id: 9,
    itemName: "Butter Chicken",
    price: "₹280",
    category: "nonVeg",
    image: "./image/nonVeg1.jpg",
    description:
      "Tender chicken cooked in a rich, creamy tomato-based gravy with butter and aromatic spices.",
  },
  {
    id: 10,
    itemName: "Chicken Biryani",
    price: "₹250",
    category: "nonVeg",
    image: "./image/nonVeg2.jpg",
    description:
      "Fragrant basmati rice cooked with juicy chicken pieces and traditional spices.",
  },
  {
    id: 11,
    itemName: "Chicken Tikka",
    price: "₹220",
    category: "nonVeg",
    image: "./image/nonVeg3.jpg",
    description:
      "Boneless chicken marinated in spices and grilled to perfection.",
  },
];
let currentCategory = "all";

function displayMenu(items) {
  let conatiner = document.querySelector(".mainContent");
  conatiner.innerHTML = "";

  items.forEach((item) => {
    conatiner.innerHTML += `
        <div class = "menu">
        <img src= "${item.image}" alt = "${item.itemName}"/>
        <div class="contentDetails">
        <h5>${item.itemName}</h5>
        <h6>${item.price}</h6>
        <p>${item.description}</p>
        <h4>Cetegory : ${item.category}</h4>


        
        
        </div>
        

        </div>
        `;
  });
}

function filterMenu(category) {
  currentCategory = category;
  applyFilter();
}

function searchFood() {
  applyFilter();
}

function applyFilter() {
  let value = document.querySelector("#searchBar").value.toLowerCase();
  let filterd = foodItem;

  if (currentCategory !== "all") {
    filterd = filterd.filter((item) => item.category === currentCategory);
  }
  filterd = filterd.filter((item) =>
    item.itemName.toLowerCase().includes(value),
  );
  displayMenu(filterd);
}
displayMenu(foodItem);
