const colors = [
  ['#ff9a9e','#fad0c4'],
  ['#a18cd1','#fbc2eb'],
  ['#f6d365','#fda085'],
  ['#84fab0','#8fd3f4'],
  ['#fdc830','#f37335']
];
let interval = null;
const partyBtn = document.getElementById('partyBtn');
const stopBtn = document.getElementById('stopBtn');
const title = document.getElementById('title');
function randomGradient(){
  const g = colors[Math.floor(Math.random()*colors.length)];
  document.body.style.background = `linear-gradient(135deg, ${g[0]}, ${g[1]})`;
  const messages = ['Welcome!','Hello There!','Nice to See You!','Enjoy the Colors!'];
  title.textContent = messages[Math.floor(Math.random()*messages.length)];
}
partyBtn.addEventListener('click', ()=>{
  if(interval) return;
  randomGradient();
  interval = setInterval(randomGradient, 900);
});
stopBtn.addEventListener('click', ()=>{
  if(interval){ clearInterval(interval); interval = null; }
  document.body.style.background = 'linear-gradient(135deg,#ff9a9e,#fad0c4)';
  title.textContent = 'Welcome!';
});