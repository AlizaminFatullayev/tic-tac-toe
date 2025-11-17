import { useState } from "react";

export default function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [scores, setScores] = useState({ X: 0, O: 0, draws: 0 });

  const winner = calculateWinner(board);
  const isDraw = !winner && board.every((cell) => cell !== null);

  const handleClick = (index) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = isXNext ? "X" : "O";
    setBoard(newBoard);
    setIsXNext(!isXNext);

    const newWinner = calculateWinner(newBoard);
    if (newWinner) {
      setScores((prev) => ({ ...prev, [newWinner]: prev[newWinner] + 1 }));
    } else if (newBoard.every((cell) => cell !== null)) {
      setScores((prev) => ({ ...prev, draws: prev.draws + 1 }));
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
  };

  const resetScores = () => {
    setScores({ X: 0, O: 0, draws: 0 });
    resetGame();
  };

  const styles = {
    container: {
      minHeight: "100vh",
      //background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "20px",
    },
    card: {
      backgroundColor: "white",
      borderRadius: "20px",
      boxShadow:
        "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
      padding: "32px",
      maxWidth: "448px",
      width: "100%",
    },
    title: {
      fontFamily: "Arial, sans-serif",
      fontSize: "36px",
      fontWeight: "bold",
      textAlign: "center",
      marginBottom: "24px",
      color: "#1f2937",
    },
    scoreBoard: {
      backgroundColor: "#f3f4f6",
      borderRadius: "8px",
      padding: "16px",
      marginBottom: "24px",
      display: "flex",
      justifyContent: "space-around",
      textAlign: "center",
    },
    scoreNumber: {
      fontSize: "24px",
      fontWeight: "bold",
    },
    scoreLabel: {
      fontSize: "14px",
      color: "#6b7280",
      marginTop: "4px",
    },
    statusText: {
      marginBottom: "24px",
      textAlign: "center",
      fontSize: "20px",
      fontWeight: "600",
    },
    board: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: "12px",
      marginBottom: "24px",
    },
    cell: {
      aspectRatio: "1",
      fontSize: "48px",
      fontWeight: "bold",
      borderRadius: "12px",
      border: "none",
      cursor: "pointer",
      transition: "all 0.2s",
      boxShadow:
        "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
    },
    cellEmpty: {
      backgroundColor: "#f3f4f6",
    },
    cellFilled: {
      backgroundColor: "#e5e7eb",
      cursor: "default",
    },
    cellX: {
      color: "#3b82f6",
    },
    cellO: {
      color: "#ef4444",
    },
    buttonContainer: {
      display: "flex",
      gap: "12px",
    },
    button: {
      flex: "1",
      fontWeight: "600",
      padding: "12px 24px",
      borderRadius: "8px",
      border: "none",
      cursor: "pointer",
      transition: "background-color 0.2s",
      color: "white",
    },
    buttonPrimary: {
      backgroundColor: "#3b82f6",
    },
    buttonSecondary: {
      backgroundColor: "#6b7280",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Tic-Tac-Toe</h1>

        <div style={styles.scoreBoard}>
          <div>
            <div style={{ ...styles.scoreNumber, color: "#3b82f6" }}>
              {scores.X}
            </div>
            <div style={styles.scoreLabel}>Player X</div>
          </div>
          <div>
            <div style={{ ...styles.scoreNumber, color: "#6b7280" }}>
              {scores.draws}
            </div>
            <div style={styles.scoreLabel}>Draws</div>
          </div>
          <div>
            <div style={{ ...styles.scoreNumber, color: "#ef4444" }}>
              {scores.O}
            </div>
            <div style={styles.scoreLabel}>Player O</div>
          </div>
        </div>

        <div style={styles.statusText}>
          {winner ? (
            <div style={{ color: "#10b981" }}>🎉 Player {winner} Wins!</div>
          ) : isDraw ? (
            <div style={{ color: "#eab308" }}>It's a Draw!</div>
          ) : (
            <div style={{ color: "#374151" }}>
              Current Player:{" "}
              <span style={{ color: isXNext ? "#3b82f6" : "#ef4444" }}>
                {isXNext ? "X" : "O"}
              </span>
            </div>
          )}
        </div>

        <div style={styles.board}>
          {board.map((cell, index) => (
            <button
              key={index}
              onClick={() => handleClick(index)}
              style={{
                ...styles.cell,
                ...(cell ? styles.cellFilled : styles.cellEmpty),
                ...(cell === "X"
                  ? styles.cellX
                  : cell === "O"
                  ? styles.cellO
                  : {}),
              }}
              onMouseEnter={(e) => {
                if (!cell && !winner) {
                  e.target.style.backgroundColor = "#e5e7eb";
                  e.target.style.transform = "scale(1.05)";
                }
              }}
              onMouseLeave={(e) => {
                if (!cell && !winner) {
                  e.target.style.backgroundColor = "#f3f4f6";
                  e.target.style.transform = "scale(1)";
                }
              }}
              disabled={!!cell || !!winner}
            >
              {cell}
            </button>
          ))}
        </div>

        <div style={styles.buttonContainer}>
          <button
            onClick={resetGame}
            style={{ ...styles.button, ...styles.buttonPrimary }}
            onMouseEnter={(e) => (e.target.style.backgroundColor = "#2563eb")}
            onMouseLeave={(e) => (e.target.style.backgroundColor = "#3b82f6")}
          >
            New Game
          </button>
          <button
            onClick={resetScores}
            style={{ ...styles.button, ...styles.buttonSecondary }}
            onMouseEnter={(e) => (e.target.style.backgroundColor = "#4b5563")}
            onMouseLeave={(e) => (e.target.style.backgroundColor = "#6b7280")}
          >
            Reset Scores
          </button>
        </div>
      </div>
    </div>
  );
}

function calculateWinner(board) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8], // rows
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8], // columns
    [0, 4, 8],
    [2, 4, 6], // diagonals
  ];

  for (const [a, b, c] of lines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return null;
}
