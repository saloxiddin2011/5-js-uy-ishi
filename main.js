// 1-qadam: boshlash
alert("Hozir random sonlar chiqishni boshlaydi!");

// 2-qadam: random son chiqarish
let son = Math.floor(Math.random() * 100) + 1; 
alert("Random orqali chiqqan son: " + son);

// 3-qadam: 2ga ko'paytirish va 3ga bo'lish haqida xabar
alert("Biz random sonni 2ga ko'paytirmoqchi va 3ga bo'lmoqchimiz!");

// 4-qadam: natijalarni hisoblash
let kopaytma = son * 2;
let qoldiq = kopaytma % 3;

// 5-qadam: yakuniy xabar
alert(
  "Random orqali chiqqan son " + son + " edi.\n" +
  "Biz uni 2ga ko'paytirib " + kopaytma + " sonini chiqardik.\n" +
  "Va shu sonni 3ga bo'lgandagi qoldiq: " + qoldiq + " chiqdi."
);