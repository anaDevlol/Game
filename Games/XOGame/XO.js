
// XO.js - Updated: stop further moves after a win or draw.
// تم التعديل: عندما يفوز لاعب أو يكون التعادل، تتوقف اللعبة عن قبول نقرات جديدة.
// يحتوي كذلك على دالة resetboard() التي يستدعيها زر Reset في الـ HTML.

let cols = Array.from(document.querySelectorAll('.col'));
let currentPlayer = 'X';
let board = Array(9).fill('');
let gameActive = true;

const winningCombinations = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6]
];

// تحديث نص الخانات بعد كل نقرة
function handleCellClick(e){
  const col = e.currentTarget;
  const idx = cols.indexOf(col);

  // اذا اللعبة توقفت لا نفعل شيء
  if (!gameActive) return;

  // اذا كانت الخانة مشغولة لا نفعل شيء
  if (board[idx]) return;

  board[idx] = currentPlayer;
  col.innerText = currentPlayer;

  checkForWinnerOrDraw();
  // اذا اللعبة لا تزال نشطة نبدل اللاعب
  if (gameActive) {
    switchPlayer();
  }
}

function checkForWinnerOrDraw(){
  // تحقق من وجود فائز
  for (let combo of winningCombinations){
    const [a,b,c] = combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]){
      // فوز
      gameActive = false;
      // تمييز الخانات الفائزة
      cols[a].classList.add('highGreen');
      cols[b].classList.add('highGreen');
      cols[c].classList.add('highGreen');
      // رسالة للمستخدم
      setTimeout(() => alert(`${board[a]} فاز!`), 10);
      return;
    }
  }

  // تحقق من تعادل (كل الخانات ممتلئة)
  if (board.every(cell => cell)){
    gameActive = false;
    setTimeout(() => alert('تعادل!'), 10);
  }
}

function switchPlayer(){
  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
}

// دالة إعادة الضبط (مستخدمة من الزر في الـ HTML)
function resetboard(){
  board.fill('');
  currentPlayer = 'X';
  gameActive = true;
  cols.forEach(col => {
    col.innerText = '';
    col.classList.remove('highGreen');
  });
}

// ربط الأحداث عند بدء الصفحة
cols.forEach(col => {
  col.addEventListener('click', handleCellClick);
});

// إتاحة الدالة resetboard كـ global إذا كان الـ HTML يناديها عبر onclick
window.resetboard = resetboard;
