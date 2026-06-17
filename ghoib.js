const tombolA   = document.getElementById('rule');
const overlay   = document.getElementById('ruleKotak');
const tombolTutup = document.getElementById('tombolTutup');

function tampilkanMenang() {
    ruleKotak.classList.add('aktif');
}

function tutupKotak() {
    ruleKotak.classList.remove('aktif');
}

tombolA.addEventListener('click', tampilkanMenang);

document.addEventListener('keyup', (e) => {
  if (e.key === 'a' || e.key === 'A') {
    tombolA.classList.remove('pressed');
  }
});

tombolTutup.addEventListener('click', tutupKotak);
overlay.addEventListener('click', (e) => {
    if (e.target === overlay) tutupKotak();
});







const tombolKopi   = document.getElementById('kopi');
const overlayKopi   = document.getElementById('kopiKotak');
const tombolTutupKopi = document.getElementById('tombolTutupKopi');

function tampilkanKopi() {
    kopiKotak.classList.add('aktifKopi');
}

function tutupKopi() {
    kopiKotak.classList.remove('aktifKopi');
}

tombolKopi.addEventListener('click', tampilkanKopi);

document.addEventListener('keyup', (e) => {
  if (e.key === 'a' || e.key === 'A') {
    tombolKopi.classList.remove('pressed');
  }
});

tombolTutupKopi.addEventListener('click', tutupKopi);
overlayKopi.addEventListener('click', (e) => {
    if (e.target === overlayKopi) tutupKopi();
});




const tombolAbout   = document.getElementById('about');
const overlayAbout   = document.getElementById('aboutKotak');
const tombolTutupAbout = document.getElementById('tombolTutupAbout');

function tampilkanAbout() {
    aboutKotak.classList.add('aktifAbout');
}

function tutupAbout() {
    aboutKotak.classList.remove('aktifAbout');
}

tombolAbout.addEventListener('click', tampilkanAbout);

document.addEventListener('keyup', (e) => {
  if (e.key === 'a' || e.key === 'A') {
    tombolAbout.classList.remove('pressed');
  }
});

tombolTutupAbout.addEventListener('click', tutupAbout);
overlayAbout.addEventListener('click', (e) => {
    if (e.target === overlayAbout) tutupAbout();
});






let container = document.querySelector(".wapper");
let btn = document.getElementById("spin");
let currentrotation=0;
const segments = [
  "genderuwo",       // 0°
  "kuntilanak",      // 45°
  "pocong",          // 90°
  "suster ngesot",   // 135°
  "tuyul",   // 180°
  "banaspati",          // 225°
  "kuyang",          // 270°
  "buto ijo",        // 315°
];
const segmentJimat = [
  "keris",
  "jelangkung",
  "cincin besi",
  "susuk emas",
  "rajah tolak",
  "batu akik",
  "benang merah",
  "kemenyan",
];

btn.onclick = function() {
    let number = Math.ceil(Math.random() * 5000);
    currentrotation += number;
    container.style.transform = "rotate(" + currentrotation + "deg)";
  setTimeout(() => {
    const finalAngle = currentrotation % 360;
    
    const corrected = (360 - finalAngle + 360) % 360;

    const index = Math.floor(corrected / 45) % 8;

    let hasil = segments[index];
    let karakter = document.getElementById("karakterIMG");
    let img = document.getElementById("karakterIMG");
    if (hasil == "pocong") {
      img.src = "pocong.jpeg";
      karakter.style.height = "175px";
      karakter.style.width = "100px";
      document.getElementById("text").textContent = "jimat apa yang akan anda dapat?";
      gantiJimat();
  } else if(hasil == "kuyang") {
      img.src = "kuyang.jpeg";
      karakter.style.height = "175px";
      karakter.style.width = "100px";
      document.getElementById("text").textContent = "jimat apa yang akan anda dapat?";
      gantiJimat();
  } else if(hasil == "kuntilanak") {
      img.src = "kuntilanak.jpeg";
      karakter.style.height = "175px";
      karakter.style.width = "100px";
      document.getElementById("text").textContent = "jimat apa yang akan anda dapat?";
      gantiJimat();
  }else if(hasil == "tuyul") {
      img.src = "tuyul.jpeg";
      karakter.style.height = "175px";
      karakter.style.width = "100px";
      document.getElementById("text").textContent = "jimat apa yang akan anda dapat?";
      gantiJimat();
  }else if(hasil == "suster ngesot") {
      img.src = "suster ngesot.jpeg";
      karakter.style.height = "175px";
      karakter.style.width = "100px";
      document.getElementById("text").textContent = "jimat apa yang akan anda dapat?";
      gantiJimat();
  }else if(hasil == "genderuwo") {
      img.src = "genderuwo.jpeg";
      karakter.style.height = "175px";
      karakter.style.width = "100px";
      document.getElementById("text").textContent = "jimat apa yang akan anda dapat?";
      gantiJimat();
  }else if(hasil == "buto ijo") {
      img.src = "buto ijo.jpeg";
      karakter.style.height = "175px";
      karakter.style.width = "100px";
      document.getElementById("text").textContent = "jimat apa yang akan anda dapat?";
      gantiJimat();
  }else if(hasil == "banaspati") {
      img.src = "banaspati.jpeg";
      karakter.style.height = "175px";
      karakter.style.width = "100px";
      document.getElementById("text").textContent = "jimat apa yang akan anda dapat?";
      gantiJimat();
  }
  //document.getElementById("text").textContent = "Kamu mendapat: " + hasil + "!";
  }, number);
};
function gantiJimat(){
  
  document.querySelector(".one").textContent = "keris";
  document.querySelector(".two").textContent = "jelangkung";
  document.querySelector(".three").textContent = "cincin besi";
  document.querySelector(".four").textContent = "susuk emas";
  document.querySelector(".five").textContent = "rajah tolak";
  document.querySelector(".six").textContent = "batu akik";
  document.querySelector(".seven").textContent = "benang merah";
  document.querySelector(".eight").textContent = "kemenyan";

  btn.onclick = function() {
    let number = Math.ceil(Math.random() * 5000);
    currentrotation += number;
    container.style.transform = "rotate(" + currentrotation + "deg)";
  setTimeout(() => {
    const finalAngle = currentrotation % 360;
    
    const corrected = (360 - finalAngle + 360) % 360;

    const index = Math.floor(corrected / 45) % 8;

    let hasil = segmentJimat[index];
    let satu = document.getElementById("jimat1");
    let img1 = document.getElementById("jimat1");
    if (hasil == "keris"){
      img1.src = "keris.jpeg";
      satu.style.height = "70px";
      satu.style.width = "80px";
      gantiJimat2();
    } else if (hasil == "jelangkung") {
      img1.src = "jelangkung.jpeg";
      satu.style.height = "70px";
      satu.style.width = "80px";
      gantiJimat2();
    } else if (hasil == "cincin besi") {
      img1.src = "cincin besi.jpeg";
      satu.style.height = "70px";
      satu.style.width = "80px";
      gantiJimat2();
    } else if (hasil == "susuk emas") {
      img1.src = "susuk emas.jpeg";
      satu.style.height = "70px";
      satu.style.width = "80px";
      gantiJimat2();
    } else if (hasil == "rajah tolak") {
      img1.src = "rajah tolak.jpeg";
      satu.style.height = "70px";
      satu.style.width = "80px";
      gantiJimat2();
    } else if (hasil == "batu akik") {
      img1.src = "batu akik.jpeg";
      satu.style.height = "70px";
      satu.style.width = "80px";
      gantiJimat2();
    } else if (hasil == "benang merah") {
      img1.src = "benang merah.jpeg";
      satu.style.height = "70px";
      satu.style.width = "80px";
      gantiJimat2();
    } else if (hasil == "kemenyan") {
      img1.src = "kemenyan.jpeg";
      satu.style.height = "70px";
      satu.style.width = "80px";
      gantiJimat2();
    } 
  }, number);
}
}

function gantiJimat2(){

  btn.onclick = function() {
    let number = Math.ceil(Math.random() * 5000);
    currentrotation += number;
    container.style.transform = "rotate(" + currentrotation + "deg)";
  setTimeout(() => {
    const finalAngle = currentrotation % 360;
    
    const corrected = (360 - finalAngle + 360) % 360;

    const index = Math.floor(corrected / 45) % 8;

    let hasil = segmentJimat[index];
    let dua = document.getElementById("jimat2");
    let img2 = document.getElementById("jimat2");
    if (hasil == "keris"){
      img2.src = "keris.jpeg";
      dua.style.height = "70px";
      dua.style.width = "80px";
      gantiJimat3();
    } else if (hasil == "jelangkung") {
      img2.src = "jelangkung.jpeg";
      dua.style.height = "70px";
      dua.style.width = "80px";
      gantiJimat3();
    } else if (hasil == "cincin besi") {
      img2.src = "cincin besi.jpeg";
      dua.style.height = "70px";
      dua.style.width = "80px";
      gantiJimat3();
    } else if (hasil == "susuk emas") {
      img2.src = "susuk emas.jpeg";
      dua.style.height = "70px";
      dua.style.width = "80px";
      gantiJimat3();
    } else if (hasil == "rajah tolak") {
      img2.src = "rajah tolak.jpeg";
      dua.style.height = "70px";
      dua.style.width = "80px";
      gantiJimat3();
    } else if (hasil == "batu akik") {
      img2.src = "batu akik.jpeg";
      dua.style.height = "70px";
      dua.style.width = "80px";
      gantiJimat3();
    } else if (hasil == "benang merah") {
      img2.src = "benang merah.jpeg";
      dua.style.height = "70px";
      dua.style.width = "80px";
      gantiJimat3();
    } else if (hasil == "kemenyan") {
      img2.src = "kemenyan.jpeg";
      dua.style.height = "70px";
      dua.style.width = "80px";
      gantiJimat3();
    } 
  }, number);
}
}

function gantiJimat3(){

  btn.onclick = function() {
    let number = Math.ceil(Math.random() * 5000);
    currentrotation += number;
    container.style.transform = "rotate(" + currentrotation + "deg)";
  setTimeout(() => {
    const finalAngle = currentrotation % 360;
    
    const corrected = (360 - finalAngle + 360) % 360;

    const index = Math.floor(corrected / 45) % 8;

    let hasil = segmentJimat[index];
    let tiga = document.getElementById("jimat3");
    let img3 = document.getElementById("jimat3");
    if (hasil == "keris"){
      img3.src = "keris.jpeg";
      tiga.style.height = "70px";
      tiga.style.width = "80px";
      gantiJimat4();
    } else if (hasil == "jelangkung") {
      img3.src = "jelangkung.jpeg";
      tiga.style.height = "70px";
      tiga.style.width = "80px";
      gantiJimat4();
    } else if (hasil == "cincin besi") {
      img3.src = "cincin besi.jpeg";
      tiga.style.height = "70px";
      tiga.style.width = "80px";
      gantiJimat4();
    } else if (hasil == "susuk emas") {
      img3.src = "susuk emas.jpeg";
      tiga.style.height = "70px";
      tiga.style.width = "80px";
      gantiJimat4();
    } else if (hasil == "rajah tolak") {
      img3.src = "rajah tolak.jpeg";
      tiga.style.height = "70px";
      tiga.style.width = "80px";
      gantiJimat4();
    } else if (hasil == "batu akik") {
      img3.src = "batu akik.jpeg";
      tiga.style.height = "70px";
      tiga.style.width = "80px";
      gantiJimat4();
    } else if (hasil == "benang merah") {
      img3.src = "benang merah.jpeg";
      tiga.style.height = "70px";
      tiga.style.width = "80px";
      gantiJimat4();
    } else if (hasil == "kemenyan") {
      img3.src = "kemenyan.jpeg";
      tiga.style.height = "70px";
      tiga.style.width = "80px";
      gantiJimat4();
    } 
  }, number);
}
}

function gantiJimat4(){

  btn.onclick = function() {
    let number = Math.ceil(Math.random() * 5000);
    currentrotation += number;
    container.style.transform = "rotate(" + currentrotation + "deg)";
  setTimeout(() => {
    const finalAngle = currentrotation % 360;
    
    const corrected = (360 - finalAngle + 360) % 360;

    const index = Math.floor(corrected / 45) % 8;

    let hasil = segmentJimat[index];
    let empat = document.getElementById("jimat4");
    let img4 = document.getElementById("jimat4");
    if (hasil == "keris"){
      img4.src = "keris.jpeg";
      empat.style.height = "70px";
      empat.style.width = "80px";
      gantiJimat5();
    } else if (hasil == "jelangkung") {
      img4.src = "jelangkung.jpeg";
      empat.style.height = "70px";
      empat.style.width = "80px";
      gantiJimat5();
    } else if (hasil == "cincin besi") {
      img4.src = "cincin besi.jpeg";
      empat.style.height = "70px";
      empat.style.width = "80px";
      gantiJimat5();
    } else if (hasil == "susuk emas") {
      img4.src = "susuk emas.jpeg";
      empat.style.height = "70px";
      empat.style.width = "80px";
      gantiJimat5();
    } else if (hasil == "rajah tolak") {
      img4.src = "rajah tolak.jpeg";
      empat.style.height = "70px";
      empat.style.width = "80px";
      gantiJimat5();
    } else if (hasil == "batu akik") {
      img4.src = "batu akik.jpeg";
      empat.style.height = "70px";
      empat.style.width = "80px";
      gantiJimat5();
    } else if (hasil == "benang merah") {
      img4.src = "benang merah.jpeg";
      empat.style.height = "70px";
      empat.style.width = "80px";
      gantiJimat5();
    } else if (hasil == "kemenyan") {
      img4.src = "kemenyan.jpeg";
      empat.style.height = "70px";
      empat.style.width = "80px";
      gantiJimat5();
    } 
  }, number);
}
}

function gantiJimat5(){

  btn.onclick = function() {
    let number = Math.ceil(Math.random() * 5000);
    currentrotation += number;
    container.style.transform = "rotate(" + currentrotation + "deg)";
  setTimeout(() => {
    const finalAngle = currentrotation % 360;
    
    const corrected = (360 - finalAngle + 360) % 360;

    const index = Math.floor(corrected / 45) % 8;

    let hasil = segmentJimat[index];
    let lima = document.getElementById("jimat5");
    let img5 = document.getElementById("jimat5");
    if (hasil == "keris"){
      img5.src = "keris.jpeg";
      lima.style.height = "70px";
      lima.style.width = "80px";
      gantiJimat6();
    } else if (hasil == "jelangkung") {
      img5.src = "jelangkung.jpeg";
      lima.style.height = "70px";
      lima.style.width = "80px";
      gantiJimat6();
    } else if (hasil == "cincin besi") {
      img5.src = "cincin besi.jpeg";
      lima.style.height = "70px";
      lima.style.width = "80px";
      gantiJimat6();
    } else if (hasil == "susuk emas") {
      img5.src = "susuk emas.jpeg";
      lima.style.height = "70px";
      lima.style.width = "80px";
      gantiJimat6();
    } else if (hasil == "rajah tolak") {
      img5.src = "rajah tolak.jpeg";
      lima.style.height = "70px";
      lima.style.width = "80px";
      gantiJimat6();
    } else if (hasil == "batu akik") {
      img5.src = "batu akik.jpeg";
      lima.style.height = "70px";
      lima.style.width = "80px";
      gantiJimat6();
    } else if (hasil == "benang merah") {
      img5.src = "benang merah.jpeg";
      lima.style.height = "70px";
      lima.style.width = "80px";
      gantiJimat6();
    } else if (hasil == "kemenyan") {
      img5.src = "kemenyan.jpeg";
      lima.style.height = "70px";
      lima.style.width = "80px";
      gantiJimat6();
    } 
  }, number);
}
}

function gantiJimat6(){

  btn.onclick = function() {
    let number = Math.ceil(Math.random() * 5000);
    currentrotation += number;
    container.style.transform = "rotate(" + currentrotation + "deg)";
  setTimeout(() => {
    const finalAngle = currentrotation % 360;
    
    const corrected = (360 - finalAngle + 360) % 360;

    const index = Math.floor(corrected / 45) % 8;

    let hasil = segmentJimat[index];
    let enam = document.getElementById("jimat6");
    let img6 = document.getElementById("jimat6");
     if (hasil == "keris"){
      img6.src = "keris.jpeg";
      enam.style.height = "70px";
      enam.style.width = "80px";
      document.getElementById("text").textContent = "Apakah kamu menang melawan nyiroro kidul?";
      musuh();
    } else if (hasil == "jelangkung") {
      img6.src = "jelangkung.jpeg";
      enam.style.height = "70px";
      enam.style.width = "80px";
      document.getElementById("text").textContent = "Apakah kamu menang melawan nyiroro kidul?";
      musuh();
    } else if (hasil == "cincin besi") {
      img6.src = "cincin besi.jpeg";
      enam.style.height = "70px";
      enam.style.width = "80px";
      document.getElementById("text").textContent = "Apakah kamu menang melawan nyiroro kidul?";
      musuh();
    } else if (hasil == "susuk emas") {
      img6.src = "susuk emas.jpeg";
      enam.style.height = "70px";
      enam.style.width = "80px";
      document.getElementById("text").textContent = "Apakah kamu menang melawan nyiroro kidul?";
      musuh();
    } else if (hasil == "rajah tolak") {
      img6.src = "rajah tolak.jpeg";
      enam.style.height = "70px";
      enam.style.width = "80px";
      document.getElementById("text").textContent = "Apakah kamu menang melawan nyiroro kidul?";
      musuh();
    } else if (hasil == "batu akik") {
      img6.src = "batu akik.jpeg";
      enam.style.height = "70px";
      enam.style.width = "80px";
      document.getElementById("text").textContent = "Apakah kamu menang melawan nyiroro kidul?";
      musuh();
    } else if (hasil == "benang merah") {
      img6.src = "benang merah.jpeg";
      enam.style.height = "70px";
      enam.style.width = "80px";
      document.getElementById("text").textContent = "Apakah kamu menang melawan nyiroro kidul?";
      musuh();
    } else if (hasil == "kemenyan") {
      img6.src = "kemenyan.jpeg";
      enam.style.height = "70px";
      enam.style.width = "80px";
      document.getElementById("text").textContent = "Apakah kamu menang melawan nyiroro kidul?";
      musuh();
    } 
  }, number);
}
}
function musuh(){
  
  document.querySelector(".one").textContent = "iya";
  document.querySelector(".two").textContent = "tidak";
  document.querySelector(".three").textContent = "iya";
  document.querySelector(".four").textContent = "tidak";
  document.querySelector(".five").textContent = "tidak";
  document.querySelector(".six").textContent = "tidak";
  document.querySelector(".seven").textContent = "iya";
  document.querySelector(".eight").textContent = "tidak";
  
  const menangORkalah = [
  "iya",
  "tidak",
  "iya",
  "tidak",
  "tidak",
  "tidak",
  "iya",
  "tidak",
];
  
  btn.onclick = function() {
    let number = Math.ceil(Math.random() * 5000);
    currentrotation += number;
    container.style.transform = "rotate(" + currentrotation + "deg)";
  setTimeout(() => {
    const finalAngle = currentrotation % 360;
    
    const corrected = (360 - finalAngle + 360) % 360;

    const index = Math.floor(corrected / 45) % 8;

    let hasil = menangORkalah[index];
     if (hasil == "iya"){
      document.getElementById("menang").classList.add('aktif');
    } else if (hasil == "tidak") {
     document.getElementById("kalah").classList.add('aktif');
    }
  }, number);
}
}