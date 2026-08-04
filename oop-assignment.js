/* =========================================================
   BAGIAN 1: Class Hewan (Inheritance + Polymorphism)
   =========================================================
   Konsep OOP yang dipakai:
   - Encapsulation: property dikumpulkan dalam satu class
   - Inheritance: Kucing, Sapi, Anjing extends Hewan
   - Polymorphism: makeSound() di-override tiap child class
   - Abstraction: parent class mendefinisikan "kontrak" umum
     (semua hewan pasti punya makeSound), detail suara
     disembunyikan di masing-masing child
   ========================================================= */

class Hewan {
  constructor(breed, usia, gender) {
    // nama & jumlahKaki sengaja null dulu,
    // nanti diisi oleh masing-masing child class
    this.nama = null;
    this.breed = breed;
    this.usia = usia;
    this.gender = gender;
    this.jumlahKaki = null;
  }

  makeSound() {
    return "...";
  }

  info() {
    return `${this.nama} (${this.breed}), usia: ${this.usia}, gender: ${this.gender}, kaki: ${this.jumlahKaki}`;
  }
}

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

class Anjing extends Hewan {
  constructor(nama, breed, usia, gender) {
    super(breed, usia, gender);
    this.nama = nama;
    this.jumlahKaki = 4;
  }

  makeSound() {
    return "Guk guk!";
  }
}

class Sapi extends Hewan {
  constructor(nama, breed, usia, gender) {
    super(breed, usia, gender);
    this.nama = nama;
    this.jumlahKaki = 4;
  }

  makeSound() {
    return "Moo!";
  }
}

/* =========================================================
   BAGIAN 2: Class Person / Manusia (Energi Management)
   =========================================================
   Konsep OOP yang dipakai:
   - Encapsulation: #usia, #gender, #totalEnergi private,
     hanya bisa diakses lewat getter/setter
   - Abstraction: logika perhitungan energi disembunyikan
     di dalam method, user tinggal panggil method-nya
   ========================================================= */

class Person {
  nama; // public property

  #usia;
  #gender;
  #totalEnergi;

  constructor(nama, usia, gender, totalEnergiAwal = 10) {
    this.nama = nama;
    this.#usia = usia;
    this.#gender = gender;
    this.#totalEnergi = totalEnergiAwal;
  }

  // ---------- Getter & Setter ----------

  // usia -> hanya getter
  get usia() {
    return this.#usia;
  }

  // gender -> hanya getter
  get gender() {
    return this.#gender;
  }

  // totalEnergi -> getter & setter
  get totalEnergi() {
    return this.#totalEnergi;
  }

  set totalEnergi(nilaiBaru) {
    if (typeof nilaiBaru !== "number" || Number.isNaN(nilaiBaru)) {
      console.log("Nilai energi tidak valid.");
      return;
    }
    this.#totalEnergi = nilaiBaru;
  }

  // ---------- Helper internal ----------

  #tambahEnergi(jumlah) {
    this.#totalEnergi += jumlah;
    console.log(
      `${this.nama} energi bertambah ${jumlah}. Total energi sekarang: ${this.#totalEnergi}`
    );
  }

  #kurangiEnergi(jumlah, namaAktivitas) {
    if (this.#totalEnergi < jumlah) {
      console.log(
        `${this.nama} tidak memiliki cukup energi untuk ${namaAktivitas}. Total energi: ${this.#totalEnergi}. Silakan istirahat dulu.`
      );
      return false;
    }
    this.#totalEnergi -= jumlah;
    console.log(
      `${this.nama} energi berkurang ${jumlah} karena ${namaAktivitas}. Total energi sekarang: ${this.#totalEnergi}`
    );
    return true;
  }

  // ---------- Aktivitas ----------

  makanMinum() {
    let tambahan;
    if (this.#usia <= 10) tambahan = 6;
    else if (this.#usia <= 25) tambahan = 4;
    else tambahan = 2;

    this.#tambahEnergi(tambahan);
  }

  tidur(n) {
    let tambahan;
    if (this.#usia <= 10) tambahan = n + 3;
    else if (this.#usia <= 25) tambahan = n + 2;
    else tambahan = n + 1;

    this.#tambahEnergi(tambahan);
  }

  sekolahAtauKerja(n) {
    let pengurangan;
    if (this.#usia <= 10) pengurangan = n + 3;
    else if (this.#usia <= 25) pengurangan = n + 5;
    else pengurangan = n + 7;

    this.#kurangiEnergi(pengurangan, "sekolah/kerja");
  }

  berolahraga(n) {
    let pengurangan;
    if (this.#usia <= 10) pengurangan = n + 2;
    else if (this.#usia <= 25) pengurangan = n + 3;
    else pengurangan = n + 5;

    this.#kurangiEnergi(pengurangan, "berolahraga");
  }
}

/* =========================================================
   DEMO / CONTOH PENGGUNAAN
   ========================================================= */

console.log("===== DEMO HEWAN =====");
const kucing1 = new Kucing("Milo", "Anggora", 2, "Jantan");
const anjing1 = new Anjing("Rex", "Golden Retriever", 3, "Jantan");
const sapi1 = new Sapi("Moli", "Limousin", 5, "Betina");

console.log(kucing1.info(), "->", kucing1.makeSound());
console.log(anjing1.info(), "->", anjing1.makeSound());
console.log(sapi1.info(), "->", sapi1.makeSound());

console.log("\n===== DEMO PERSON / ENERGI =====");
const budi = new Person("Budi", 20, "Laki-laki", 5);

console.log(`Nama: ${budi.nama}, Usia: ${budi.usia}, Gender: ${budi.gender}`);
console.log(`Total energi awal: ${budi.totalEnergi}`);

budi.makanMinum();       // usia 20 -> +4
budi.tidur(3);            // usia 20 -> +(3+2)=5
budi.sekolahAtauKerja(2); // usia 20 -> -(2+5)=7
budi.berolahraga(10);     // energi tidak cukup -> ditolak

// contoh pakai setter totalEnergi manual
budi.totalEnergi = 3;
console.log(`Total energi di-set manual jadi: ${budi.totalEnergi}`);
budi.berolahraga(1); // sekarang energi cukup? cek hasilnya

module.exports = { Hewan, Kucing, Anjing, Sapi, Person };
