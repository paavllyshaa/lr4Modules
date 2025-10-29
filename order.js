export class Order {
    // Поля класса
    #orderNumber;    // условно-приватное поле - номер заказа
    #totalAmount;    // условно-приватное поле - общая сумма
    #isCompleted;    // условно-приватное поле - выполнен ли заказ

    constructor(orderNumber = "", totalAmount = 0, isCompleted = false) {
        this.#orderNumber = orderNumber;
        this.#totalAmount = totalAmount;
        this.#isCompleted = isCompleted;
    }

    // Геттеры и сеттеры для orderNumber
    get orderNumber() {
        return this.#orderNumber;
    }

    set orderNumber(value) {
        if (typeof value === "string" && value.length > 0) {
            this.#orderNumber = value;
        } else {
            console.error("Номер заказа должен быть непустой строкой");
        }
    }

    // Геттеры и сеттеры для totalAmount
    get totalAmount() {
        return this.#totalAmount;
    }

    set totalAmount(value) {
        if (typeof value === "number" && value >= 0) {
            this.#totalAmount = value;
        } else {
            console.error("Сумма заказа должна быть неотрицательным числом");
        }
    }

    // Геттеры и сеттеры для isCompleted
    get isCompleted() {
        return this.#isCompleted;
    }

    set isCompleted(value) {
        if (typeof value === "boolean") {
            this.#isCompleted = value;
        } else {
            console.error("isCompleted должен быть булевым значением");
        }
    }

    // Публичный метод show - выводит все доступные поля
    show() {
        console.log("=== Информация о заказе ===");
        console.log(`Номер заказа: ${this.#orderNumber}`);
        console.log(`Общая сумма: ${this.#totalAmount} руб.`);
        console.log(`Выполнен: ${this.#isCompleted ? 'Да' : 'Нет'}`);
        console.log("===========================");
    }

    // Публичный метод delete - делает экземпляр недоступным
    delete() {
        // Удаляем все свойства
        Object.keys(this).forEach(key => {
            delete this[key];
        });
        
        // Делаем методы недоступными
        this.show = () => console.error("Экземпляр удален");
        this.copy = () => console.error("Экземпляр удален");
        this.completeOrder = () => console.error("Экземпляр удален");
        
        console.log("Заказ удален");
    }

    // Публичный метод copy - создает ссылку на экземпляр
    copy() {
        return this;
    }

    // Условно-приватный метод - применяет скидку к заказу
    #applyDiscount() {
        if (this.#totalAmount > 1000) {
            const discount = this.#totalAmount * 0.1; // 10% скидка
            this.#totalAmount -= discount;
            console.log(`Применена скидка 10%: -${discount} руб.`);
        }
    }

    // Публичный метод для вызова приватного (для демонстрации)
    applyDiscount() {
        this.#applyDiscount();
    }

    // Дополнительный публичный метод - завершить заказ
    completeOrder() {
        this.#isCompleted = true;
        console.log(`Заказ ${this.#orderNumber} завершен`);
    }

    // Статичный метод clone - создает новый экземпляр
    static clone(order) {
        return new Order(order.#orderNumber, order.#totalAmount, order.#isCompleted);
    }
}