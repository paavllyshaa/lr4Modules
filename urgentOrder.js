import { Order } from './order.js';

export class UrgentOrder extends Order {
    #expressDelivery;  // новое поле - экспресс доставка

    constructor(orderNumber = "", totalAmount = 0, isCompleted = false, expressDelivery = false) {
        super(orderNumber, totalAmount, isCompleted);
        this.#expressDelivery = expressDelivery;
    }

    // Геттер и сеттер для expressDelivery
    get expressDelivery() {
        return this.#expressDelivery;
    }

    set expressDelivery(value) {
        if (typeof value === "boolean") {
            this.#expressDelivery = value;
            
            // Автоматически добавляем стоимость экспресс-доставки
            if (value) {
                this.totalAmount += 500; // +500 руб за срочную доставку
            }
        } else {
            console.error("expressDelivery должен быть булевым значением");
        }
    }

    // Перезаписанный метод show
    show() {
        console.log("=== Информация о срочном заказе ===");
        console.log(`Номер заказа: ${this.orderNumber}`);
        console.log(`Общая сумма: ${this.totalAmount} руб.`);
        console.log(`Выполнен: ${this.isCompleted ? 'Да' : 'Нет'}`);
        console.log(`Экспресс доставка: ${this.#expressDelivery ? 'Да' : 'Нет'}`);
        if (this.#expressDelivery) {
            console.log("Внимание: применена надбавка за срочную доставку!");
        }
        console.log("===================================");
    }

    // Перезаписанный метод delete
    delete() {
        // Удаляем все свойства
        Object.keys(this).forEach(key => {
            delete this[key];
        });
        
        // Делаем методы недоступными
        this.show = () => console.error("Экземпляр удален");
        this.copy = () => console.error("Экземпляр удален");
        this.completeOrder = () => console.error("Экземпляр удален");
        
        console.log("Срочный заказ удален");
    }

    // Перезаписанный метод copy
    copy() {
        return this;
    }

    // Перезаписанный метод completeOrder с дополнительной логикой
    completeOrder() {
        this.isCompleted = true;
        const completionTime = this.#expressDelivery ? "в течение 2 часов" : "в течение 24 часов";
        console.log(`Срочный заказ ${this.orderNumber} завершен и будет доставлен ${completionTime}`);
    }

    // Статичный метод clone - создает новый экземпляр
    static clone(order) {
        return new UrgentOrder(
            order.orderNumber, 
            order.totalAmount, 
            order.isCompleted, 
            order.expressDelivery
        );
    }

    // Приватный метод родителя удален у этого класса
}