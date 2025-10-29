import { UrgentOrder } from './urgentOrder.js';

// Создаем массив из 2 экземпляров класса с разными значениями
const orders = [
    new UrgentOrder("ORD-001", 2500, false, true),
    new UrgentOrder("ORD-002", 800, false, false)
];

// Вызываем в обоих метод show
console.log("Вывод информации о заказах:");
orders.forEach((order, index) => {
    console.log(`\nЗаказ ${index + 1}:`);
    order.show();
});

// Демонстрация работы методов
console.log("\n=== Демонстрация дополнительных методов ===");

// Демонстрация clone
const originalOrder = orders[0];
const clonedOrder = UrgentOrder.clone(originalOrder);

console.log("Оригинал и клон (===):", originalOrder === clonedOrder); // false
console.log("Информация о клоне:");
clonedOrder.show();

// Демонстрация copy
const referenceOrder = originalOrder.copy();
console.log("Оригинал и ссылка (===):", originalOrder === referenceOrder); // true

// Демонстрация геттеров/сеттеров
console.log("\n=== Работа с геттерами/сеттерами ===");
const testOrder = new UrgentOrder();
testOrder.orderNumber = "ORD-TEST";
testOrder.totalAmount = 1500;
testOrder.expressDelivery = true; // Автоматически добавит 500 руб

console.log("Номер заказа через геттер:", testOrder.orderNumber);
console.log("Общая сумма через геттер:", testOrder.totalAmount);
console.log("Экспресс доставка через геттер:", testOrder.expressDelivery);

// Демонстрация работы методов
console.log("\n=== Демонстрация методов ===");
testOrder.applyDiscount(); // Применяем скидку
testOrder.completeOrder(); // Завершаем заказ
testOrder.show(); // Показываем итоговую информацию

// Демонстрация некорректных данных
console.log("\n=== Попытка установки некорректных данных ===");
testOrder.totalAmount = -100; // Должно вызвать ошибку
testOrder.orderNumber = ""; // Должно вызвать ошибку

// Демонстрация delete
console.log("\n=== Демонстрация удаления ===");
const orderToDelete = new UrgentOrder("ORD-DEL", 1000, false, true);
orderToDelete.show();
orderToDelete.delete();
orderToDelete.show(); // Должен показать ошибку