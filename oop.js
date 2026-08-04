class Hewan {
  #nama;
  #jumlahKaki;

  constructor(breed, usia, gender) {
    this.#nama = null;
    this.#jumlahKaki = null;

    this.breed = breed;
    this.usia = usia;
    this.gender = gender;
  }

  set nama(value) {
    this.#nama = value;
  }

  get nama() {
    return this.#nama;
  }

  set jumlahKaki(value) {
    this.#jumlahKaki = value;
  }

  get jumlahKaki() {
    return this.#jumlahKaki;
  }

  makeSound() {
    return "Hewan bersuara";
  }
}

class Kucing extends Hewan {
  constructor(nama, breed, usia, gender) {
    super(breed, usia, gender);
    this.nama = nama;
    this.jumlahKaki = 4;
  }

  makeSound() {
    return "Meong...";
  }
}

class Anjing extends Hewan {
  constructor(nama, breed, usia, gender) {
    super(breed, usia, gender);
    this.nama = nama;
    this.jumlahKaki = 4;
  }

  makeSound() {
    return "Guk guk...";
  }
}

class Sapi extends Hewan {
  constructor(nama, breed, usia, gender) {
    super(breed, usia, gender);
    this.nama = nama;
    this.jumlahKaki = 4;
  }

  makeSound() {
    return "Moo...";
  }
}

const kucing1 = new Kucing("Kitty", "Persia", 2, "Betina");
const anjing1 = new Anjing("Buddy", "Golden Retriever", 4, "Jantan");
const sapi1 = new Sapi("Mimi", "Limousin", 5, "Betina");

console.log(
  kucing1.nama,
  kucing1.breed,
  kucing1.jumlahKaki,
  kucing1.usia,
  kucing1.gender,
  "-",
  kucing1.makeSound(),
);
console.log(
  anjing1.nama,
  anjing1.breed,
  anjing1.jumlahKaki,
  anjing1.usia,
  anjing1.gender,
  "-",
  anjing1.makeSound(),
);
console.log(
  sapi1.nama,
  sapi1.breed,
  sapi1.jumlahKaki,
  sapi1.usia,
  sapi1.gender,
  "-",
  sapi1.makeSound(),
);
