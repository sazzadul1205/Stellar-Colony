import React, { useRef, useEffect } from "react";

const Index = () => {
  const canvasRef = useRef(null);

  const GRID_SIZE = 300;
  const CELL_SIZE = 50;
  const GAP = 4; // 👈 spacing between cells

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    canvas.width = GRID_SIZE * CELL_SIZE;
    canvas.height = GRID_SIZE * CELL_SIZE;

    function drawGrid() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let row = 0; row < GRID_SIZE; row++) {
        for (let col = 0; col < GRID_SIZE; col++) {
          const index = row * GRID_SIZE + col;
          const mod = index % 3;

          ctx.fillStyle =
            mod === 0 ? "#ef4444" : mod === 1 ? "#3b82f6" : "#eab308";

          const x = col * CELL_SIZE;
          const y = row * CELL_SIZE;

          // draw with gap effect (shrinking tile size)
          ctx.fillRect(
            x + GAP / 2,
            y + GAP / 2,
            CELL_SIZE - GAP,
            CELL_SIZE - GAP
          );

          ctx.strokeStyle = "#111";
          ctx.strokeRect(
            x + GAP / 2,
            y + GAP / 2,
            CELL_SIZE - GAP,
            CELL_SIZE - GAP
          );
        }
      }
    }

    drawGrid();
  }, []);

 return (
  <div className="w-screen h-screen overflow-auto bg-gray-100 p-10">
    
    <div className="relative" style={{
      width: GRID_SIZE * CELL_SIZE,
      height: GRID_SIZE * CELL_SIZE,
    }}>
      
      {/* CANVAS */}
      <canvas ref={canvasRef} className="block" />

      {/* OVERLAY */}
      <div className="absolute inset-0 pointer-events-none">
        {/* overlay content here */}
      </div>

    </div>
  </div>
);
};

export default Index;