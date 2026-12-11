import TetrisGame from "tetris-game-m2n";

function App() {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',        
        justifyContent: 'center',    
        width: '100vw',           
        height: '100vh',          
        margin: 0,
        padding: 0,
        boxSizing: 'border-box',
        overflow: 'hidden',       
        background: '#0f172a',
        color: '#fff'
      }}
    >
      <TetrisGame />
    </div>
  );
}

export default App;
