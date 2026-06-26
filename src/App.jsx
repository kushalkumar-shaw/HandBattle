import React, { Component } from 'react';
import './App.css';

const CHOICES = {
  rock: '✊',
  paper: '✋',
  scissors: '✌️'
};

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      playerChoice: 'rock',
      computerChoice: 'rock',
      playerScore: 0,
      computerScore: 0,
      isAnimating: false,
      result: null,
    };
  }

  componentWillUnmount() {
    if (this.cycleInterval) {
      clearInterval(this.cycleInterval);
    }
  }

  playRound = (choice) => {
    if (this.state.isAnimating) return;

    this.setState({
      isAnimating: true,
      result: null,
      playerChoice: choice, // Show the player's choice immediately
    });

    const choicesList = Object.keys(CHOICES);

    // Rapidly cycle the computer's choice to make it feel like it's "calculating"
    this.cycleInterval = setInterval(() => {
      const randomChoice = choicesList[Math.floor(Math.random() * choicesList.length)];
      this.setState({ computerChoice: randomChoice });
    }, 100);

    setTimeout(() => {
      clearInterval(this.cycleInterval);
      this.resolveRound(choice);
    }, 1500); // 1.5 second animation to build suspense
  };

  resolveRound = (playerChoice) => {
    const choicesList = Object.keys(CHOICES);
    const computerChoice = choicesList[Math.floor(Math.random() * choicesList.length)];
    
    let result = '';
    let { playerScore, computerScore } = this.state;

    if (playerChoice === computerChoice) {
      result = 'draw';
    } else if (
      (playerChoice === 'rock' && computerChoice === 'scissors') ||
      (playerChoice === 'paper' && computerChoice === 'rock') ||
      (playerChoice === 'scissors' && computerChoice === 'paper')
    ) {
      result = 'win';
      playerScore += 1;
    } else {
      result = 'lose';
      computerScore += 1;
    }

    this.setState({
      playerChoice,
      computerChoice,
      playerScore,
      computerScore,
      isAnimating: false,
      result
    });
  };

  resetScores = () => {
    this.setState({
      playerScore: 0,
      computerScore: 0,
      result: null,
      playerChoice: 'rock',
      computerChoice: 'rock',
    });
  };

  render() {
    const { playerChoice, computerChoice, playerScore, computerScore, isAnimating, result } = this.state;

    return (
      <div className="app-container">
        <header className="header">
          <h1>HandBattle</h1>
          <p>Rock Paper Scissors</p>
        </header>

        <div className="scoreboard">
          <div className="score-card">
            <h2>Player</h2>
            <div className="score">{playerScore}</div>
          </div>
          <div className="score-card">
            <h2>Computer</h2>
            <div className="score">{computerScore}</div>
          </div>
        </div>

        <div className="battle-arena">
          <div className={`player-hand ${isAnimating ? 'animating' : ''}`}>
            <div className="hand-emoji">
              {CHOICES[playerChoice]}
            </div>
          </div>
          <div className={`computer-hand ${isAnimating ? 'animating' : ''}`}>
            <div className="hand-emoji">
              {CHOICES[computerChoice]}
            </div>
          </div>
        </div>

        <div className="result-message">
          {!isAnimating && result && (
            <span className={`result-${result}`}>
              {result === 'win' ? 'You Win!' : result === 'lose' ? 'You Lose!' : 'Draw!'}
            </span>
          )}
        </div>

        <div className="controls">
          <button 
            className="choice-btn" 
            onClick={() => this.playRound('rock')}
            disabled={isAnimating}
          >
            ✊
            <span className="choice-label">Rock</span>
          </button>
          <button 
            className="choice-btn" 
            onClick={() => this.playRound('paper')}
            disabled={isAnimating}
          >
            ✋
            <span className="choice-label">Paper</span>
          </button>
          <button 
            className="choice-btn" 
            onClick={() => this.playRound('scissors')}
            disabled={isAnimating}
          >
            ✌️
            <span className="choice-label">Scissors</span>
          </button>
        </div>

        {(playerScore > 0 || computerScore > 0) && (
          <button className="reset-btn" onClick={this.resetScores}>
            Reset Game
          </button>
        )}
      </div>
    );
  }
}

export default App;
