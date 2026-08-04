class Orang {
  //  PRIVATE PROPERTY
  #usia;
  #gender;
  #totalEnergi;

  // PUBLIC PROPERTY
  constructor(nama, usia, gender, totalEnergiAwal = 10) {
    this.nama = nama;
    this.#usia = usia;
    this.#gender = gender;
    this.#totalEnergi = totalEnergiAwal;
  }

  // GETTER DAN SETTER
  get usia() {
    return this.#usia;
  }

  get gender() {
    return this.#gender;
  }

  get totalEnergi() {
    return this.#totalEnergi;
  }

  // validasi agar energi tidak menjadi negatif
  set totalEnergi(nilaiBaru) {
    if (nilaiBaru < 0) {
      this.#totalEnergi = 0;
    } else {
      this.#totalEnergi = nilaiBaru;
    }
  }

  // AKTIVITAS / METHODS

  // aktivitas 1: makan dan minum - menambah energi
  makanDanMinum() {
    let penambahanEnergi = 0;

    if (this.#usia <= 10) {
      penambahanEnergi = 6;
    } else if (this.#usia <= 25) {
      penambahanEnergi = 4;
    } else {
      penambahanEnergi = 2;
    }

    this.#totalEnergi += penambahanEnergi;
    console.log(
      `👍 ${this.nama} selesai makan & minum. Energi bertambah +${penambahanEnergi}. (Total energi: ${this.#totalEnergi})`,
    );
  }

  // aktivitas 2: tidur - menambah energi
  tidur(nJam) {
    let penambahanEnergi = 0;

    if (this.#usia <= 10) {
      penambahanEnergi = nJam + 3;
    } else if (this.#usia <= 25) {
      penambahanEnergi = nJam + 2;
    } else {
      penambahanEnergi = nJam + 1;
    }

    this.#totalEnergi += penambahanEnergi;
    console.log(
      `😴 ${this.nama} tidur selama ${nJam} jam. Energi bertambah +${penambahanEnergi}. (Total energi: ${this.#totalEnergi})`,
    );
  }

  // aktivitas 3: sekolah atau kerja - mengurangi energi
  sekolahAtauKerja(nJam) {
    let penguranganEnergi = 0;

    if (this.#usia <= 10) {
      penguranganEnergi = nJam + 3;
    } else if (this.#usia <= 25) {
      penguranganEnergi = nJam + 5;
    } else {
      penguranganEnergi = nJam + 7;
    }

    // validasi kecukupan energi
    if (this.#totalEnergi < penguranganEnergi) {
      console.log(
        `⚠️ ${this.nama} tidak bisa sekolah/kerja! Energi saat ini (${this.#totalEnergi}) kurang dari yang dibutuhkan (${penguranganEnergi}). Harap istirahat!`,
      );
      return;
    }

    this.#totalEnergi -= penguranganEnergi;
    console.log(
      `💼 ${this.nama} sekolah/kerja selama ${nJam} jam. Energi berkurang -${penguranganEnergi}. (Total energi: ${this.#totalEnergi})`,
    );
  }

  // aktivitas 4: berolahraga - mengurangi energi
  berolahraga(nJam) {
    let penguranganEnergi = 0;

    if (this.#usia <= 10) {
      penguranganEnergi = nJam + 2;
    } else if (this.#usia <= 25) {
      penguranganEnergi = nJam + 3;
    } else {
      penguranganEnergi = nJam + 5;
    }

    // validasi kecukupan energi
    if (this.#totalEnergi < penguranganEnergi) {
      console.log(
        `⚠️ ${this.nama} tidak bisa berolahraga! Energi saat ini (${this.#totalEnergi}) kurang dari yang dibutuhkan (${penguranganEnergi}). Harap istirahat!`,
      );
      return;
    }

    this.#totalEnergi -= penguranganEnergi;
    console.log(
      `🏃 ${this.nama} berolahraga selama ${nJam} jam. Energi berkurang -${penguranganEnergi}. (Total energi: ${this.#totalEnergi})`,
    );
  }
}

const Budi = new Orang("Budi", 20, "Laki-laki", 10);

console.log(`--- Data Awal ---`);
console.log(`Nama: ${Budi.nama}`); // Public property
console.log(`Usia: ${Budi.usia}`); // Menggunakan Getter
console.log(`Gender: ${Budi.gender}`); // Menggunakan Getter
console.log(`Energi: ${Budi.totalEnergi}`); // Menggunakan Getter

console.log(`\n--- Melakukan Aktivitas ---`);
// berolahraga mengurangi energi
Budi.berolahraga(2);

// sekolah/kerja mengurangi energi
Budi.sekolahAtauKerja(1);

// makan & minum menambah energi
Budi.makanDanMinum();

// sekolah/kerja mengurangi energi
Budi.sekolahAtauKerja(1);
