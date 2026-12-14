import React from "react";
import Board from "./Board";
import PropTypes from "prop-types";
import "./tic-tac-toe.css";

class TicTacTao extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      names: { X: "", O: "" },
      rounds: [],
      history: [
        {
          squares: Array(9).fill(null),
        },
      ],
      stepNumber: 0,
      xIsNext: true,
    };
  }

  newGame = () => {
    this.setState(({ history, names, rounds }) => ({
      rounds: history.length > 1 ? [...rounds, { history, names }] : rounds,
      history: history.slice(0, 1),
      stepNumber: 0,
      xIsNext: true,
    }));
  };

  handleClick(i) {
    const history = this.state.history.slice(0, this.state.stepNumber + 1);
    const current = history[history.length - 1];
    const squares = current.squares.slice();
    if (calculateWinner(squares) || squares[i]) {
      return;
    }
    squares[i] = this.state.xIsNext ? "X" : "O";
    this.setState({
      history: history.concat([
        {
          squares: squares,
        },
      ]),
      stepNumber: history.length,
      xIsNext: !this.state.xIsNext,
    });
  }

  jumpTo(step) {
    this.setState({
      stepNumber: step,
      xIsNext: step % 2 === 0,
    });
  }

  render() {
    const history = this.state.history;
    const current = history[this.state.stepNumber];
    const winner = calculateWinner(current.squares);

    const moves = history.map((step, move) => {
      const desc = move ? (move % 2 ? "X" : "O") + " · Move " + move : "Start";
      return (
        <li key={move} className="status-line">
          <button
            aria-current={move === this.state.stepNumber}
            onClick={() => this.jumpTo(move)}
          >
            {desc}
          </button>
        </li>
      );
    });

    const { names, rounds } = this.state;
    const player = (mark) => playerLabel(names, mark);
    let status;
    if (winner) {
      status = "Winner: " + player(winner);
    } else if (this.state.stepNumber === 9) {
      status = "Draw!";
    } else {
      status = "Next player: " + player(this.state.xIsNext ? "X" : "O");
    }

    return (
      <div className={this.props.className}>
        <h1> Tic Tac Toe </h1>
        <div className="players">
          {["X", "O"].map((mark) => (
            <label key={mark}>
              <strong>{mark}</strong>
              <input
                aria-label={`Player ${mark} name`}
                placeholder="Enter name"
                maxLength={24}
                value={names[mark]}
                disabled={history.length > 1}
                onChange={(event) =>
                  this.setState({
                    names: { ...names, [mark]: event.target.value },
                  })
                }
              />
            </label>
          ))}
        </div>
        <div className="tic">
          <div className="tic-board">
            <Board
              squares={current.squares}
              onClick={(i) => this.handleClick(i)}
            />
          </div>
          <div className="tic-info">
            <div className="status" role="status">
              {status}
            </div>
            <button className="reset" onClick={this.newGame}>
              New game
            </button>
            <h2>Move history</h2>
            <ol>{moves}</ol>
          </div>
        </div>
        <section className="rounds" aria-label="Match history">
          <h2>Match history · {rounds.length}</h2>
          <p>New game saves this board here. Reload to clear the session.</p>
          {rounds.map(({ names, history }, index) => {
            const last = history.at(-1).squares;
            const won = calculateWinner(last);
            const outcome = won
              ? playerLabel(names, won) + " won"
              : last.every(Boolean)
                ? "Draw"
                : "Unfinished";
            return (
              <details key={index}>
                <summary>
                  Game {index + 1} · {outcome}
                </summary>
                {history.slice(1).map(({ squares }, step) => {
                  const cell = squares.findIndex(
                    (value, i) => value !== history[step].squares[i],
                  );
                  return (
                    <p key={step}>
                      {step + 1}. {playerLabel(names, squares[cell])} → row{" "}
                      {Math.floor(cell / 3) + 1}, column {(cell % 3) + 1}
                    </p>
                  );
                })}
              </details>
            );
          })}
        </section>
      </div>
    );
  }
}

TicTacTao.propTypes = {
  className: PropTypes.string,
};

export default TicTacTao;

export const calculateWinner = (squares) => {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
};

function playerLabel(names, mark) {
  const name = names[mark].trim();
  return name ? name + " (" + mark + ")" : mark;
}
