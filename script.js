const message = `Sinta,\n\nAku minta maaf buat semua hal yang udah aku bikin jadi berantakan. Dari awal kita ketemu di Agustus sampai akhirnya kita break, aku sadar aku belum bisa jadi versi terbaik buat kamu waktu itu.\n\nJujur, semua yang kita lewatin berarti buat aku. Nggak cuma yang seneng, tapi juga yang nggak enak, semuanya bikin aku lebih ngerti, walaupun telat.\n\nSekarang aku lagi coba benerin diri aku. Cara aku komunikasi, cara aku mikir, dan cara aku ngehargain kamu. Aku masih banyak belajar.\n\nAku juga nggak mau bohong soal perasaan aku. Aku suka kamu karena kamu Sinta. Walaupun aku juga suka kamu cantik, tapi kalau bukan kamu dengan pribadi kamu, aku rasa aku nggak akan ngerasa kayak gini. Jadi perasaan aku ke kamu ini beneran.\n\nAku nggak maksa apa-apa. Tapi kalau masih ada sedikit ruang, aku pengen pelan-pelan memperbaiki semuanya.\n\nApapun itu nanti, aku harap kita bisa baik-baik aja.\n\nZidane`;

function showLetter() {
  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";

  setTimeout(() => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");
    letterBox.style.display = "block";
    let i = 0;

    function typeWriter() {
      if (i < message.length) {
        typedText.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 30);
      }
    }

    typeWriter();
  }, 600);
}
