// MIDDLE EXAM
// peraturan soal
// 1. Pengelolaan lahan IF, FOR LOOP, ARRAY 2D, dan OBJECT LITERAL.
// 2. Output jumlah total petak dengan aturan kurang dari 50% lahan subur dianggap kering
// 3. peringatan cuaca

// DATA LAHAN
const lahan = [
    ["subur", "kering", "subur", "subur"],
    ["tandus", "kering", "kering", "subur"],
    ["subur", "subur", "subur", "kering"],
    ["kering", "kering", "kering", "kering"]
];

// DATA CUACA
const weatherData = {
    temperature: 28,
    humidity: 55,
    windSpeed: 12
};

// FUNGSI CEK CUACA
function cekCuaca(weather) {
    // pengecekan suhu diantara 20 & 30, kelembapan lebih dari 50, kecepatan angin kurang dari 15
    if (weather.temperature >= 20 && weather.temperature <= 30 && weather.humidity > 50 && weather.windSpeed < 15) {
        return true;
    } else {
        return false;
    }
}

// PROSES VALIDASI LAHAN
let totalSubur = 0;
let totalDitanami = 0;

for (let i = 0; i < lahan.length; i++) {
    let baris = lahan[i];
    let jumlahSubur = 0;

    // Hitung jumlah subur pada baris
    for (let j = 0; j < baris.length; j++) {
        if (baris[j] === "subur") {
            jumlahSubur++;
        }
    }

    const persentaseSubur = jumlahSubur / baris.length;

    // pengecekan jika kurang dari 50%, ubah petak menjadi kering
    if (persentaseSubur < 0.5) {
        for (let j = 0; j < baris.length; j++) {
            baris[j] = "kering";
        }
        jumlahSubur = 0; // reset menjadi 0
    }

    totalSubur += jumlahSubur;
}

// CEK CUACA UNTUK MENENTUKAN PENANAMAN
const cuacaCocok = cekCuaca(weatherData);
if (cuacaCocok) {
    totalDitanami = totalSubur; // semua petak subur akan ditanami jika cuaca sesuai
}

// OUTPUT
console.log(`Total petak subur: ${totalSubur}`);
console.log(`Total petak yang ditanami: ${totalDitanami}`);

// output cuaca
if (!cuacaCocok) {
    console.log("Peringatan! cuaca tidak cocok untuk bercocok tanam!");
} else {
    console.log("Cuaca cocok untuk bercocok tanam, tidak ada peringatan");
}
