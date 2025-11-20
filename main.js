class killers {
    #victims;
    constructor(name, nickname, age, gender, country, victims) {
        this.name = name;
        this.nickname = nickname;
        this.age = age;
        this.gender = gender;
        this.country = country;
        this.#victims = victims;
    }

    newVictim() {
        this.#victims++;
        console.log(`${this.nickname} совершил новое убийство, сейчас жертв ${this.#victims}`);     
    }
}


class Killer extends killers {
    messege() {
        console.log(`${this.nickname} - убивает с помощью ножа`);  
    }
}

class Kill extends killers {
    constructor(name, nickname, age, gender, country, victims) {
        super(name, nickname, age, gender, country, victims);
        this.status = this.status;
    }

    status() {
        console.log(`${this.nickname} был пойман 27 марта`);
        
    }

    messege() {
        console.log(`${this.nickname} - убивает с помощью пистолета`);
    }
}

const men = new Killer("Optimus Pride", "Spider", 45, "man", "USA", 15);
console.log(men);

const kill = new Kill("Lion Lei", "limon-monster", 27, "man", "Australia", 5);
console.log(kill);

men.messege();
kill.messege();
men.newVictim();
kill.status();