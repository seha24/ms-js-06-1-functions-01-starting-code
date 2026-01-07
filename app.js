const startGameBtn = document.getElementById('start-game-btn');

// function startGame() {
//   console.log('Game is Starting...');
// }

const start = function () {
  console.log('Game is Starting...');
};

//startGame();
// const person = {
//   userName: 'John',
//   greet: function greet() {
//     console.log('Hello!');
//   },
// };
//person.greet();

// console.log(typeof startGame);
// console.dir(startGame);

startGameBtn.addEventListener('click', start);
