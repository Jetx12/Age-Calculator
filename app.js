const tglLahir = document.getElementById('birthdate');
const btnHitung = document.getElementById('calculate-btn');
const resultDiv = document.getElementById('result');



btnHitung.addEventListener('click', (data) => {
  const lahir = new Date(tglLahir.value);
  const sekarang = new Date()

  const tanggalLahir = lahir.getHours();
  const blnLahir = lahir.getMonth() ;
  const thnLahir = lahir.getFullYear();

  const tahunSekarang = sekarang.getFullYear();
  const bulanSekarang = sekarang.getMonth();
  const tanggalSekarang = sekarang.getDate();


  let umur = tahunSekarang - thnLahir;

  if(bulanSekarang < blnLahir || (bulanSekarang === blnLahir && tanggalSekarang < tanggalLahir)){
    umur--;
  }

  resultDiv.innerText = `Your age is ${umur} years old.`;
});

