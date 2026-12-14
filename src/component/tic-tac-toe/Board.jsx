import React from "react";
import PropTypes from "prop-types";

const Board = (props) => {
  const renderSquare = (i) => {
    return (
      <Square
        index={i}
        value={props.squares[i]}
        onClick={() => props.onClick(i)}
      />
    );
  };
  const renderRow = () => {
    let cell = [],
      i = 0;

    while (i < 9) {
      cell.push(
        <div key={i} className="board-row">
          {renderSquare(i)}
          {renderSquare(i + 1)}
          {renderSquare(i + 2)}
        </div>,
      );
      i = i + 3;
    }
    return cell;
  };

  return <>{renderRow()}</>;
};

const Square = (props) => {
  return (
    <button
      className="square"
      data-mark={props.value}
      aria-label={`Square ${props.index + 1}: ${props.value || "empty"}`}
      onClick={props.onClick}
    >
      {props.value}
    </button>
  );
};

Board.propTypes = {
  squares: PropTypes.array.isRequired,
  onClick: PropTypes.func.isRequired,
};

export default Board;
