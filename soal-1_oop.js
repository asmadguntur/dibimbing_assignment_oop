// Parent Class : Hewan
class Hewan {
  constructor(breed, usia, gender) {
    this.nama = null;
    this.breed = breed;
    this.usia = usia;
    this.gender = gender;
    this.jumlahKaki = null;
  }

  // Polymorphism: method makeSound() akan di override oleh child class
  makeSound() {
    return "...";
  }

  info() {
    return `${this.nama} (${this.breed}), usia: ${this.usia}, gender: ${this.gender}, kaki: ${this.jumlahKaki}`;
  }
}

//Child Class : Kucing
class Kucing extends Hewan {
  constructor(nama, breed, usia, gender) {
    super(breed, usia, gender);
    this.nama = nama;
    this.jumlahKaki = 4;
  }

  // Polymorphism: override makeSound()
  makeSound() {
    return "Meong!";
  }
}

// Child Class : Anjing
class Anjing extends Hewan {
  constructor(nama, breed, usia, gender) {
    super(breed, usia, gender);
    this.nama = nama;
    this.jumlahKaki = 4;
  }

  // Polymorphism: override makeSound()
  makeSound() {
    return "Guk guk!";
  }
}

// Child Class : Sapi
class Sapi extends Hewan {
  constructor(nama, breed, usia, gender) {
    super(breed, usia, gender);
    this.nama = nama;
    this.jumlahKaki = 4;
  }

  // Polymorphism: override makeSound()
  makeSound() {
    return "Moo!";
  }
}

const kucing1 = new Kucing("Milo", "Anggora", 2, "Jantan");
const anjing1 = new Anjing("Rex", "Golden Retriever", 3, "Jantan");
const sapi1 = new Sapi("Moli", "Limousin", 5, "Betina");

console.log(kucing1.info(), "->", kucing1.makeSound());
console.log(anjing1.info(), "->", anjing1.makeSound());
console.log(sapi1.info(), "->", sapi1.makeSound());
