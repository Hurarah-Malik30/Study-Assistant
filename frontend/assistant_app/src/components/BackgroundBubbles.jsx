import { useEffect, useRef } from "react";

function BackgroundBubbles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    let bubbles = [];
    let mouse = { x: null, y: null, clickX: null, clickY: null };

    // create bubbles
    for (let i = 0; i < 300; i++) {
      bubbles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 5 + 2,
        dx: (Math.random() - 0.5) * 1,
        dy: (Math.random() - 0.5) * 1,
      });
    }

    // mouse move
    window.addEventListener("mousemove", (e) => {
      mouse.x = e.x;
      mouse.y = e.y;
    });

    //mouse click shockwave
    window.addEventListener("click", (e) => {
        mouse.clickX = e.x;
        mouse.clickY = e.y;

        // reset after short time
        setTimeout(() => {
            mouse.clickX = null;
            mouse.clickY = null;
        }, 300);
        });

    function animate() {
      ctx.clearRect(0, 0, width, height);

      bubbles.forEach((b) => {
        // move
        b.x += b.dx;
        b.y += b.dy;

        // bounce
        if (b.x < 0 || b.x > width) b.dx *= -1;
        if (b.y < 0 || b.y > height) b.dy *= -1;

        // attraction to mouse
        if (mouse.x && mouse.y) {
          const dx = mouse.x - b.x;
          const dy = mouse.y - b.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 150) {
            b.x += dx * 0.02;
            b.y += dy * 0.02;
          }
        }

        //Shockwave
        if (mouse.clickX && mouse.clickY) {
            const dx = b.x - mouse.clickX;
            const dy = b.y - mouse.clickY;
            const distance = Math.sqrt(dx * dx + dy * dy);

            const force = 100;
            
            if (distance < 120) {
                b.x += (dx / distance) * force * 0.05;
                b.y += (dy / distance) * force * 0.05;
            }
            }

        // draw
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx.fillStyle = "#f2b759"; // your secondary color
        ctx.fill();
      });

      requestAnimationFrame(animate);
    }

    animate();

    // resize
    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full -z-10"
    />
  );
}

export default BackgroundBubbles;