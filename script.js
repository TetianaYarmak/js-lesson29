const shoppingList = [
  {
    name: "Молоко",
    quantity: 3,
    purchased: false,
    pricePerUnit: 65,
    get total() {
      return this.quantity * this.pricePerUnit;
    }
  },

  {
    name: "Хліб",
    quantity: 2,
    purchased: true,
    pricePerUnit: 20,
    get total() {
      return this.quantity * this.pricePerUnit;
    }
  },

  {
    name: "Яйця",
    quantity: 10,
    purchased: false,
    pricePerUnit: 60,
    get total() {
      return this.quantity * this.pricePerUnit;
    }
  },

  {
    name: "Сир",
    quantity: 1,
    purchased: true,
    pricePerUnit: 65,
    get total() {
      return this.quantity * this.pricePerUnit;
    }
  },

  {
    name: "Яблука",
    quantity: 2,
    purchased: false,
    pricePerUnit: 12,
    get total() {
      return this.quantity * this.pricePerUnit;
    }
  }
];

function displayShoppingList(list) {
  const notPurchased = list.filter(item => !item.purchased);
  const purchased = list.filter(item => item.purchased);
  const sortedList = [...notPurchased, ...purchased];

  sortedList.forEach(item => {
    console.log(`${item.name} - ${item.quantity} шт. - ${item.purchased ? "Куплено" : "Не куплено"} - ${item.pricePerUnit} грн/шт. - ${item.total} грн`);
  });
}

function purchaseItem(list, itemName) {
  const item = list.find(product => product.name.toLowerCase() === itemName.toLowerCase());
  if (item) {
    item.purchased = true;
    console.log(`Товар "${item.name}" куплено.`);
  } else {
    console.log(`Товар "${itemName}" не знайдено.`);
  }
}

function removeItem(list, itemName) {
  const newList = list.filter(product => product.name.toLowerCase() !== itemName.toLowerCase());
  console.log(`Товар "${itemName}" видалено.`);
  return newList;
}

function addItem(list, newItem) {
  const existingItem = list.find(product => product.name.toLowerCase() === newItem.name.toLowerCase());
  if (existingItem) {
    existingItem.quantity += newItem.quantity;
    console.log(`Кількість товару "${existingItem.name}" оновлено. Нова кількість: ${existingItem.quantity}.`);
  } else {
    list.push(newItem);
    console.log(`Товар "${newItem.name}" додано до списку.`);
  }
}

function calculateTotalSum(list) {
  return list.reduce((sum, item) => sum + item.total, 0);
}

function calculateTotalPurchasedSum(list) {
  return list
    .filter(item => item.purchased)
    .reduce((sum, item) => sum + item.total, 0);
}

function calculateTotalNotPurchasedSum(list) {
  return list
    .filter(item => !item.purchased)
    .reduce((sum, item) => sum + item.total, 0);
}

function sortItemsByTotal(list, ascending = true) {
  return [...list].sort((a, b) => ascending ? a.total - b.total : b.total - a.total);
}

// Приклади використання функцій
displayShoppingList(shoppingList);
purchaseItem(shoppingList, "Молоко");
removeItem(shoppingList, "Хліб");
addItem(shoppingList, { name: "Молоко", quantity: 1, purchased: false, pricePerUnit: 65 });
console.log("Загальна сума всіх продуктів:", calculateTotalSum(shoppingList));
console.log("Загальна сума придбаних продуктів:", calculateTotalPurchasedSum(shoppingList));
console.log("Загальна сума непридбаних продуктів:", calculateTotalNotPurchasedSum(shoppingList));
console.log("Продукти від більшого до меншого за сумою:", sortItemsByTotal(shoppingList, false));
console.log("Продукти від меншого до більшого за сумою:", sortItemsByTotal(shoppingList, true));  
