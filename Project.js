class Project {
    #name;
    #budget;
    #isCompleted;

    constructor(name = "Проект", budget = 10000, isCompleted = false) {
        this.#name = name;
        this.#budget = budget;
        this.#isCompleted = isCompleted;
    }

    get name() {
        return this.#name;
    }

    set name(newName) {
        if (newName && newName.trim() !== "") {
            this.#name = newName;
        }
    }

    get budget() {
        return this.#budget;
    }

    set budget(newBudget) {
        if (newBudget > 0) {
            this.#budget = newBudget;
        }
    }

    get isCompleted() {
        return this.#isCompleted;
    }

    set isCompleted(completed) {
        this.#isCompleted = completed;
    }

    show() {
        console.log("Проект:");
        console.log("Название: " + this.#name);
        console.log("Бюджет: " + this.#budget + " руб.");
        console.log("Завершен: " + (this.#isCompleted ? "Да" : "Нет"));
    }

    delete() {
        this.#name = "удален";
        this.#budget = 0;
        this.#isCompleted = false;
        console.log("Проект удален");
    }

    copy() {
        return this;
    }

    #addFunds(amount) {
        this.#budget += amount;
    }

    increaseBudget(amount) {
        this.#addFunds(amount);
    }

    static clone(project) {
        return new Project(project.name, project.budget, project.isCompleted);
    }
}

export { Project };