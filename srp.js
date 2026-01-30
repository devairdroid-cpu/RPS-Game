document.addEventListener('DOMContentLoaded', () => {
    const choices = document.querySelectorAll('.choice-btn');
    const playerScoreEl = document.getElementById('player-score');
    const computerScoreEl = document.getElementById('computer-score');
    const resultEl = document.getElementById('result');
    const resetBtn = document.getElementById('reset');

    let playerScore = 0;
    let computerScore = 0;

    const options = ['rock', 'paper', 'scissors'];

    choices.forEach(choice => {
        choice.addEventListener('click', () => {
            
            choices.forEach(c => {
                c.classList.remove('selected', 'winner');
            });
            resultEl.classList.remove('show', 'winner-player', 'winner-computer');
            resultEl.textContent = '';

            const playerChoice = choice.id;
            const computerChoice = options[Math.floor(Math.random() * 3)];

            
            document.getElementById(playerChoice).classList.add('selected');
            
            
            setTimeout(() => {
                playRound(playerChoice, computerChoice);
            }, 800);
        });
    });

    resetBtn.addEventListener('click', resetGame);

    function playRound(player, computer) {
        document.getElementById(computer).classList.add('selected');

        let message = '';
        let winner = '';

        if (player === computer) {
            message = `Bərabər! (${translateChoice(player)})`;
        } else if (
            (player === 'rock' && computer === 'scissors') ||
            (player === 'paper' && computer === 'rock') ||
            (player === 'scissors' && computer === 'paper')
        ) {
            playerScore++;
            playerScoreEl.textContent = playerScore;
            playerScoreEl.classList.add('animate-score');
            message = `Qalib sənsən! ${translateChoice(player)} > ${translateChoice(computer)}`;
            winner = 'player';
            document.getElementById(player).classList.add('winner');
        } else {
            computerScore++;
            computerScoreEl.textContent = computerScore;
            computerScoreEl.classList.add('animate-score');
            message = `Kompüter qazandı! ${translateChoice(computer)} > ${translateChoice(player)}`;
            winner = 'computer';
            document.getElementById(computer).classList.add('winner');
        }

        resultEl.textContent = message;
        resultEl.classList.add('show');
        if (winner === 'player') resultEl.classList.add('winner-player');
        if (winner === 'computer') resultEl.classList.add('winner-computer');

        
        setTimeout(() => {
            playerScoreEl.classList.remove('animate-score');
            computerScoreEl.classList.remove('animate-score');
        }, 1000);

        
        setTimeout(() => {
            choices.forEach(c => c.classList.remove('selected', 'winner'));
        }, 2500);
    }

    function translateChoice(choice) {
        const dict = { rock: 'Daş', paper: 'Kağız', scissors: 'Qayçı' };
        return dict[choice];
    }

    function resetGame() {
        playerScore = 0;
        computerScore = 0;
        playerScoreEl.textContent = 0;
        computerScoreEl.textContent = 0;
        resultEl.textContent = '';
        resultEl.classList.remove('show', 'winner-player', 'winner-computer');
        choices.forEach(c => c.classList.remove('selected', 'winner'));
    }
});