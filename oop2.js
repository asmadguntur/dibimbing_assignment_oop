class Person {
  // Private Property
  #usia;
  #gender;
  #totalEnergi;

  constructor(nama, usia, gender, totalEnergi = 10) {
    this.nama = nama; // public
    this.#usia = usia;
    this.#gender = gender;
    this.#totalEnergi = totalEnergi;
  }

  // ==========================
  // Getter
  // ==========================

  get usia() {
    return this.#usia;
  }

  get gender() {
    return this.#gender;
  }

  get totalEnergi() {
    return this.#totalEnergi;
  }

  // ==========================
  // Setter
  // ==========================

  set totalEnergi(value) {
    this.#totalEnergi = value;
  }

  // ==========================
  // Private Method
  // ==========================

  #cekEnergi(kebutuhan) {
    return this.#totalEnergi >= kebutuhan;
  }

  // ==========================
  // Aktivitas
  // ==========================

  makanMinum() {
    if (this.#usia <= 10) {
      this.#totalEnergi += 6;
    } else if (this.#usia <= 25) {
      this.#totalEnergi += 4;
    } else {
      this.#totalEnergi += 2;
    }

    console.log(`${this.nama} makan. Energi = ${this.#totalEnergi}`);
  }

  tidur(jam) {
    let tambah = 0;

    if (this.#usia <= 10) {
      tambah = jam + 3;
    } else if (this.#usia <= 25) {
      tambah = jam + 2;
    } else {
      tambah = jam + 1;
    }

    this.#totalEnergi += tambah;

    console.log(`${this.nama} tidur ${jam} jam. Energi = ${this.#totalEnergi}`);
  }

  sekolahAtauKerja(jam) {
    let kurang = 0;

    if (this.#usia <= 10) {
      kurang = jam + 3;
    } else if (this.#usia <= 25) {
      kurang = jam + 5;
    } else {
      kurang = jam + 7;
    }

    if (!this.#cekEnergi(kurang)) {
      console.log("Energi tidak cukup. Silakan istirahat.");
      return;
    }

    this.#totalEnergi -= kurang;

    console.log(
      `${this.nama} bekerja ${jam} jam. Energi = ${this.#totalEnergi}`,
    );
  }

  berolahraga(jam) {
    let kurang = 0;

    if (this.#usia <= 10) {
      kurang = jam + 2;
    } else if (this.#usia <= 25) {
      kurang = jam + 3;
    } else {
      kurang = jam + 5;
    }

    if (!this.#cekEnergi(kurang)) {
      console.log("Energi tidak cukup. Silakan istirahat.");
      return;
    }

    this.#totalEnergi -= kurang;

    console.log(
      `${this.nama} olahraga ${jam} jam. Energi = ${this.#totalEnergi}`,
    );
  }
}

const orang1 = new Person("Andi", 20, "Laki-laki", 10);

console.log(orang1.nama);
console.log(orang1.usia);
console.log(orang1.gender);
console.log(orang1.totalEnergi);

orang1.makanMinum();

orang1.tidur(4);

orang1.sekolahAtauKerja(5);

orang1.berolahraga(3);

console.log("Energi akhir :", orang1.totalEnergi);
