import { useEffect, useRef } from 'react';

interface ParticlegroundOptions {
  minSpeedX?: number;
  maxSpeedX?: number;
  minSpeedY?: number;
  maxSpeedY?: number;
  directionX?: 'center' | 'left' | 'right';
  directionY?: 'center' | 'up' | 'down';
  density?: number;
  dotColor?: string;
  lineColor?: string;
  particleRadius?: number;
  lineWidth?: number;
  curvedLines?: boolean;
  proximity?: number;
  parallax?: boolean;
  parallaxMultiplier?: number;
}

export default function ParticleBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const options: ParticlegroundOptions = {
      minSpeedX: 0.1,
      maxSpeedX: 0.7,
      minSpeedY: 0.1,
      maxSpeedY: 0.7,
      directionX: 'center',
      directionY: 'center',
      density: 10000,
      dotColor: '#5cbdaa',
      lineColor: '#5cbdaa',
      particleRadius: 7,
      lineWidth: 1,
      curvedLines: false,
      proximity: 100,
      parallax: true,
      parallaxMultiplier: 5,
    };

    const element = containerRef.current;
    const canvas = document.createElement('canvas');
    canvas.className = 'pg-canvas';
    canvas.style.display = 'block';
    canvas.style.position = 'absolute';
    canvas.style.top = '0';
    canvas.style.left = '0';
    element.insertBefore(canvas, element.firstChild);
    canvasRef.current = canvas;

    const ctx = canvas.getContext('2d')!;
    let particles: Particle[] = [];
    let raf: number;
    let mouseX = 0;
    let mouseY = 0;
    let winW = window.innerWidth;
    let winH = window.innerHeight;
    let tiltX = 0;
    let tiltY = 0;
    let paused = false;

    const desktop = !navigator.userAgent.match(/(iPhone|iPod|iPad|Android|BlackBerry|BB10|mobi|tablet|opera mini|nexus 7)/i);
    const orientationSupport = 'DeviceOrientationEvent' in window;

    class Particle {
      stackPos: number = 0;
      layer: number = Math.ceil(Math.random() * 3);
      parallaxOffsetX: number = 0;
      parallaxOffsetY: number = 0;
      parallaxTargX: number = 0;
      parallaxTargY: number = 0;
      position: { x: number; y: number };
      speed: { x: number; y: number };

      constructor() {
        this.position = {
          x: Math.ceil(Math.random() * canvas.width),
          y: Math.ceil(Math.random() * canvas.height)
        };
        this.speed = { x: 0, y: 0 };
        this.initSpeed();
      }

      initSpeed() {
        switch (options.directionX) {
          case 'left':
            this.speed.x = +(-options.maxSpeedX! + (Math.random() * options.maxSpeedX!) - options.minSpeedX!).toFixed(2);
            break;
          case 'right':
            this.speed.x = +((Math.random() * options.maxSpeedX!) + options.minSpeedX!).toFixed(2);
            break;
          default:
            this.speed.x = +((-options.maxSpeedX! / 2) + (Math.random() * options.maxSpeedX!)).toFixed(2);
            this.speed.x += this.speed.x > 0 ? options.minSpeedX! : -options.minSpeedX!;
            break;
        }
        switch (options.directionY) {
          case 'up':
            this.speed.y = +(-options.maxSpeedY! + (Math.random() * options.maxSpeedY!) - options.minSpeedY!).toFixed(2);
            break;
          case 'down':
            this.speed.y = +((Math.random() * options.maxSpeedY!) + options.minSpeedY!).toFixed(2);
            break;
          default:
            this.speed.y = +((-options.maxSpeedY! / 2) + (Math.random() * options.maxSpeedY!)).toFixed(2);
            this.speed.y += this.speed.y > 0 ? options.minSpeedY! : -options.minSpeedY!;
            break;
        }
      }

      setStackPos(i: number) {
        this.stackPos = i;
      }

      updatePosition() {
        if (options.parallax) {
          let pointerX, pointerY;
          if (orientationSupport && !desktop) {
            const ratioX = winW / 60;
            pointerX = (tiltX + 30) * ratioX;
            const ratioY = winH / 60;
            pointerY = (tiltY + 30) * ratioY;
          } else {
            pointerX = mouseX;
            pointerY = mouseY;
          }
          this.parallaxTargX = (pointerX - (winW / 2)) / (options.parallaxMultiplier! * this.layer);
          this.parallaxOffsetX += (this.parallaxTargX - this.parallaxOffsetX) / 10;
          this.parallaxTargY = (pointerY - (winH / 2)) / (options.parallaxMultiplier! * this.layer);
          this.parallaxOffsetY += (this.parallaxTargY - this.parallaxOffsetY) / 10;
        }

        const elWidth = element.offsetWidth;
        const elHeight = element.offsetHeight;

        switch (options.directionX) {
          case 'left':
            if (this.position.x + this.speed.x + this.parallaxOffsetX < 0) {
              this.position.x = elWidth - this.parallaxOffsetX;
            }
            break;
          case 'right':
            if (this.position.x + this.speed.x + this.parallaxOffsetX > elWidth) {
              this.position.x = 0 - this.parallaxOffsetX;
            }
            break;
          default:
            if (this.position.x + this.speed.x + this.parallaxOffsetX > elWidth || this.position.x + this.speed.x + this.parallaxOffsetX < 0) {
              this.speed.x = -this.speed.x;
            }
            break;
        }

        switch (options.directionY) {
          case 'up':
            if (this.position.y + this.speed.y + this.parallaxOffsetY < 0) {
              this.position.y = elHeight - this.parallaxOffsetY;
            }
            break;
          case 'down':
            if (this.position.y + this.speed.y + this.parallaxOffsetY > elHeight) {
              this.position.y = 0 - this.parallaxOffsetY;
            }
            break;
          default:
            if (this.position.y + this.speed.y + this.parallaxOffsetY > elHeight || this.position.y + this.speed.y + this.parallaxOffsetY < 0) {
              this.speed.y = -this.speed.y;
            }
            break;
        }

        this.position.x += this.speed.x;
        this.position.y += this.speed.y;
      }

      draw() {
        ctx.fillStyle = options.dotColor!;
        ctx.strokeStyle = options.lineColor!;
        ctx.lineWidth = options.lineWidth!;

        ctx.beginPath();
        ctx.arc(this.position.x + this.parallaxOffsetX, this.position.y + this.parallaxOffsetY, options.particleRadius! / 2, 0, Math.PI * 2, true);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        for (let i = particles.length - 1; i > this.stackPos; i--) {
          const p2 = particles[i];
          const a = this.position.x - p2.position.x;
          const b = this.position.y - p2.position.y;
          const dist = Math.sqrt((a * a) + (b * b));

          if (dist < options.proximity!) {
            ctx.moveTo(this.position.x + this.parallaxOffsetX, this.position.y + this.parallaxOffsetY);
            if (options.curvedLines) {
              ctx.quadraticCurveTo(
                Math.max(this.position.x, p2.position.x),
                Math.min(this.position.y, p2.position.y),
                p2.position.x + p2.parallaxOffsetX,
                p2.position.y + p2.parallaxOffsetY
              );
            } else {
              ctx.lineTo(p2.position.x + p2.parallaxOffsetX, p2.position.y + p2.parallaxOffsetY);
            }
          }
        }
        ctx.stroke();
        ctx.closePath();
      }
    }

    const styleCanvas = () => {
      canvas.width = element.offsetWidth;
      canvas.height = element.offsetHeight;
      ctx.fillStyle = options.dotColor!;
      ctx.strokeStyle = options.lineColor!;
      ctx.lineWidth = options.lineWidth!;
    };

    const draw = () => {
      winW = window.innerWidth;
      winH = window.innerHeight;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particles.length; i++) {
        particles[i].updatePosition();
        particles[i].draw();
      }
      if (!paused) {
        raf = requestAnimationFrame(draw);
      }
    };

    const resizeHandler = () => {
      styleCanvas();
      const elWidth = element.offsetWidth;
      const elHeight = element.offsetHeight;

      for (let i = particles.length - 1; i >= 0; i--) {
        if (particles[i].position.x > elWidth || particles[i].position.y > elHeight) {
          particles.splice(i, 1);
        }
      }

      const numParticles = Math.round((canvas.width * canvas.height) / options.density!);
      if (numParticles > particles.length) {
        while (numParticles > particles.length) {
          particles.push(new Particle());
        }
      } else if (numParticles < particles.length) {
        particles.splice(numParticles);
      }

      for (let i = 0; i < particles.length; i++) {
        particles[i].setStackPos(i);
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.pageX;
      mouseY = e.pageY;
    };

    const onDeviceOrientation = (event: DeviceOrientationEvent) => {
      if (event.beta !== null && event.gamma !== null) {
        tiltY = Math.min(Math.max(-event.beta, -30), 30);
        tiltX = Math.min(Math.max(-event.gamma, -30), 30);
      }
    };

    styleCanvas();
    const numParticles = Math.round((canvas.width * canvas.height) / options.density!);
    for (let i = 0; i < numParticles; i++) {
      const p = new Particle();
      p.setStackPos(i);
      particles.push(p);
    }

    window.addEventListener('resize', resizeHandler);
    document.addEventListener('mousemove', onMouseMove);
    if (orientationSupport && !desktop) {
      window.addEventListener('deviceorientation', onDeviceOrientation, true);
    }
    draw();

    return () => {
      paused = true;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resizeHandler);
      document.removeEventListener('mousemove', onMouseMove);
      if (orientationSupport && !desktop) {
        window.removeEventListener('deviceorientation', onDeviceOrientation, true);
      }
      if (canvas.parentNode) {
        canvas.parentNode.removeChild(canvas);
      }
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 -z-10 overflow-hidden bg-bg">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,#1a0b2e_0%,#050505_100%)] opacity-60" />
    </div>
  );
}
