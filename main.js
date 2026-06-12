class Person {
    constructor(name, surname) {
        this.name = name;
        this.surname = surname;
    }

    print() {
        console.log(`Имя: ${this.name}`);
        console.log(`Фамилия: ${this.surname}`);
    }
}

class User extends Person {
    #password;

    constructor(name, surname, password) {
        super(name, surname);
        this.#password = password;
    }

    print() {
        const enteredPassword = prompt("Введите пароль:");

        if (enteredPassword === this.#password) {
            super.print();
        } else {
            console.log("Неверный пароль!");
        }
    }
}

const user = new User("Иван", "Иванов", "tikitaka23");
user.print();