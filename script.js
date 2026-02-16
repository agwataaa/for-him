// Surprise popup when he visits
window.onload = () => {
  setTimeout(() => {
    alert("Hey love ❤️, I made this website just for you 💕");
  }, 500);
};

// Floating hearts animation
const createHeart = () => {
  const heart = document.createElement('div');
  heart.innerHTML = "❤️";
  heart.style.position = 'fixed';
  heart.style.fontSize = Math.random() * 30 + 10 + "px";
  heart.style.left = Math.random() * window.innerWidth + "px";
  heart.style.top = "-50px";
  heart.style.zIndex = 9999;
  document.body.appendChild(heart);

  let speed = Math.random() * 2 + 1;
  const fall = () => {
    const top = parseFloat(heart.style.top);
    if(top < window.innerHeight + 50){
      heart.style.top = top + speed + "px";
      requestAnimationFrame(fall);
    } else {
      heart.remove();
    }
  };
  fall();
};

// Make hearts float every 700ms
setInterval(createHeart, 700);
