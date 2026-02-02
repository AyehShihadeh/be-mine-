const yesBtn = document.querySelector(".yesBtn");
const noBtn = document.querySelector(".noBtn");
const gifImage = document.querySelector(".titleImg");
const mainDiv = document.querySelector(".main");

const btnDivv = document.querySelector(".buttonDiv");

const yesBtn2 = document.createElement("button");
yesBtn2.textContent="ABSOLUTELY HAYATI";
yesBtn2.addEventListener("click", yespopup);

const yestxt = document.createElement("h1");
yestxt.innerHTML="*MUUAAA* now gimmi a smooch back or else >:(";

const img3 = document.createElement("img");



//YES BUTTON RESPONSE
function yespopup(){
  //change background
  document.querySelector("body").style.backgroundColor = "pink";

  //change gif
  gifImage.height=230;
  gifImage.width=230;
  gifImage.src = "IMAGES/yesGif.gif";

  //change text
  document.querySelector(".title").style.color="deeppink";
  document.querySelector(".title").innerHTML="YAYY I KNEW YOU'D SAY YES <333";

  //add another txt
  mainDiv.appendChild(yestxt);
  yestxt.style.color="deeppink";

  //add another gif
  img3.src="IMAGES/img3.gif";
  img3.width=100;
  img3.height=100;  
  mainDiv.appendChild(img3);

  //GET RID OF BUTTONS
  yesBtn.remove();
  noBtn.remove();
  yesBtn2.remove();
}



//NO BUTTON RESPONSE
function nopopup(){
  //change background
  document.querySelector("body").style.backgroundColor = "black";

  //change gif
  gifImage.height=230;
  gifImage.width=230;
  gifImage.src = "IMAGES/noGif.gif";

  //change text
  document.querySelector(".title").style.color="gray";
  document.querySelector(".title").innerHTML="ur SOOO FUNNY AHAHAHA, try again habibi... ";

  //change button titles
  noBtn.remove();
  yesBtn.textContent="YES PRINCESS";
  btnDivv.appendChild(yesBtn2);

  //changing button styles?
  yesBtn.style.backgroundColor='pink';
  yesBtn.style.color='red';
  yesBtn.style.borderColor='red';

  yesBtn2.style.backgroundColor='pink';
  yesBtn2.style.color='red';
  yesBtn2.style.borderColor='red';
  yesBtn2.style.borderStyle='dotted';
  yesBtn2.style.borderWidth='3px';
  yesBtn2.style.borderRadius='10px';
  yesBtn2.style.width='120px';
  yesBtn2.style.margin='10px';
  yesBtn2.style.cursor='pointer';
  yesBtn2.style.fontSize='16px';
  yesBtn2.style.fontWeight='bold';
}