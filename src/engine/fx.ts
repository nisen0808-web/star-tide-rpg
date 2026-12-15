// 潮汐引擎 · 战斗特效（粒子）

import { roundRect } from './util';

type Kind = 'dot' | 'shard' | 'ring' | 'bolt' | 'arc' | 'plus' | 'chev' | 'wave';

interface P {
  kind: Kind;
  x: number;
  y: number;
  vx: number;
  vy: number;
  grav: number;
  life: number;
  max: number;
  size: number;
  color: string;
  rot: number;
  spin: number;
  delay: number;
  seed: number;
}

const R = (a: number, b: number) => a + Math.random() * (b - a);

export class FxSys {
  parts: P[] = [];

  private add(kind: Kind, x: number, y: number, o: Partial<P> = {}) {
    this.parts.push({ kind, x, y, vx: 0, vy: 0, grav: 0, life: 0, max: 0.5, size: 6, color: '#fff', rot: 0, spin: 0, delay: 0, seed: Math.random() * 1000, ...o });
  }

  spawn(type: string, x: number, y: number) {
    switch (type) {
      case 'slash':
        this.add('arc', x, y, { max: 0.26, size: 90, color: '#ffffff', rot: -0.7 });
        this.add('arc', x, y, { max: 0.26, size: 70, color: '#9fe8ff', rot: 0.5, delay: 0.07 });
        for (let i = 0; i < 8; i++) this.add('dot', x, y, { vx: R(-260, 260), vy: R(-260, 120), grav: 500, max: R(0.25, 0.5), size: R(2, 5), color: '#fff6c0', delay: 0.05 });
        break;
      case 'hit':
        this.add('ring', x, y, { max: 0.3, size: 60, color: '#ffe9a0' });
        for (let i = 0; i < 12; i++) this.add('dot', x, y, { vx: R(-300, 300), vy: R(-300, 200), grav: 600, max: R(0.2, 0.45), size: R(2, 6), color: i % 2 ? '#ffd27a' : '#ffffff' });
        break;
      case 'frost':
        this.add('ring', x, y, { max: 0.45, size: 80, color: '#bff4ff' });
        for (let i = 0; i < 12; i++) this.add('shard', x + R(-50, 50), y + R(-10, 40), { vy: R(-240, -90), vx: R(-40, 40), max: R(0.45, 0.8), size: R(8, 20), color: i % 3 ? '#cdf6ff' : '#ffffff', rot: R(-0.4, 0.4), delay: i * 0.02 });
        break;
      case 'volt':
        for (let i = 0; i < 3; i++) this.add('bolt', x + R(-24, 24), y, { max: 0.22, size: 320, color: i ? '#fff2a0' : '#ffffff', delay: i * 0.08 });
        for (let i = 0; i < 14; i++) this.add('dot', x, y - 30, { vx: R(-340, 340), vy: R(-340, 200), max: R(0.15, 0.4), size: R(2, 4), color: '#fff7c2', delay: 0.05 });
        break;
      case 'tide':
        this.add('wave', x, y + 30, { max: 0.6, size: 110, color: '#6fd6ff' });
        this.add('wave', x, y + 30, { max: 0.6, size: 80, color: '#d6f6ff', delay: 0.1 });
        for (let i = 0; i < 18; i++) this.add('dot', x + R(-40, 40), y + 20, { vx: R(-160, 160), vy: R(-460, -180), grav: 900, max: R(0.5, 0.8), size: R(3, 7), color: i % 2 ? '#8fe2ff' : '#e6fbff' });
        break;
      case 'flame':
        for (let i = 0; i < 22; i++) this.add('dot', x + R(-36, 36), y + R(0, 40), { vy: R(-300, -120), vx: R(-50, 50), max: R(0.4, 0.8), size: R(6, 14), color: ['#ffd36b', '#ff8a3c', '#ff5a3c'][i % 3], delay: i * 0.012 });
        break;
      case 'dark':
        this.add('ring', x, y, { max: 0.5, size: 90, color: '#c58bff' });
        for (let i = 0; i < 16; i++) this.add('dot', x + R(-60, 60), y + R(-60, 60), { vx: R(-40, 40), vy: R(-40, 40), max: R(0.4, 0.8), size: R(5, 12), color: i % 2 ? '#7b3fd1' : '#2b1250' });
        break;
      case 'heal':
        this.add('ring', x, y, { max: 0.5, size: 70, color: '#aaffcf' });
        for (let i = 0; i < 12; i++) this.add('plus', x + R(-44, 44), y + R(-10, 50), { vy: R(-170, -80), max: R(0.6, 1), size: R(6, 12), color: i % 2 ? '#9dffc4' : '#ffffff', delay: i * 0.03 });
        break;
      case 'buff':
        for (let i = 0; i < 6; i++) this.add('chev', x + R(-40, 40), y + R(0, 50), { vy: -200, max: 0.7, size: R(10, 16), color: '#ffe38a', delay: i * 0.05 });
        break;
      case 'debuff':
        for (let i = 0; i < 6; i++) this.add('chev', x + R(-40, 40), y + R(-80, -30), { vy: 200, max: 0.7, size: R(10, 16), color: '#c79bff', rot: Math.PI, delay: i * 0.05 });
        break;
      case 'poison':
        for (let i = 0; i < 8; i++) this.add('dot', x + R(-30, 30), y + R(-10, 30), { vy: R(-120, -50), max: R(0.5, 0.9), size: R(4, 9), color: i % 2 ? '#b06bff' : '#7dff9a' });
        break;
      case 'combo':
        this.add('ring', x, y, { max: 0.7, size: 260, color: '#ffffff' });
        this.add('ring', x, y, { max: 0.7, size: 180, color: '#8fe9ff', delay: 0.12 });
        for (let i = 0; i < 46; i++) {
          const a = R(0, Math.PI * 2),
            sp = R(200, 620);
          this.add('dot', x, y, { vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, max: R(0.4, 0.9), size: R(3, 8), color: ['#ffffff', '#8fe9ff', '#ffe38a'][i % 3] });
        }
        break;
    }
  }

  update(dt: number) {
    for (const p of this.parts) {
      if (p.delay > 0) {
        p.delay -= dt;
        continue;
      }
      p.life += dt;
      p.vy += p.grav * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rot += p.spin * dt;
    }
    this.parts = this.parts.filter((p) => p.life < p.max);
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const p of this.parts) {
      if (p.delay > 0) continue;
      const k = p.life / p.max;
      const a = 1 - k;
      ctx.globalAlpha = Math.max(0, a);
      ctx.fillStyle = p.color;
      ctx.strokeStyle = p.color;
      switch (p.kind) {
        case 'dot':
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * (0.5 + a * 0.5), 0, Math.PI * 2);
          ctx.fill();
          break;
        case 'ring':
          ctx.lineWidth = 6 * a + 1;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * (0.2 + k * 0.8), 0, Math.PI * 2);
          ctx.stroke();
          break;
        case 'shard': {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          const s = p.size;
          ctx.beginPath();
          ctx.moveTo(0, -s * 1.6);
          ctx.lineTo(s * 0.5, 0);
          ctx.lineTo(0, s * 0.8);
          ctx.lineTo(-s * 0.5, 0);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
          break;
        }
        case 'bolt': {
          ctx.lineWidth = 4;
          ctx.lineJoin = 'miter';
          ctx.beginPath();
          let bx = p.x + Math.sin(p.seed) * 60,
            by = p.y - p.size;
          ctx.moveTo(bx, by);
          const seg = 7;
          for (let i = 1; i <= seg; i++) {
            const tx = i === seg ? p.x : p.x + Math.sin(p.seed * i * 1.7 + Math.floor(p.life * 40)) * 34;
            by = p.y - p.size + (p.size * i) / seg;
            bx = tx;
            ctx.lineTo(bx, by);
          }
          ctx.stroke();
          break;
        }
        case 'arc': {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.lineCap = 'round';
          ctx.lineWidth = 10 * a + 2;
          ctx.beginPath();
          const st = -1.2 + k * 1.6;
          ctx.arc(-p.size * 0.2, 0, p.size, st, st + 1.3);
          ctx.stroke();
          ctx.restore();
          break;
        }
        case 'wave': {
          ctx.lineWidth = 7 * a + 1;
          ctx.lineCap = 'round';
          ctx.beginPath();
          const r = p.size * (0.4 + k * 0.8);
          ctx.ellipse(p.x, p.y, r, r * 0.35, 0, Math.PI, Math.PI * 2);
          ctx.stroke();
          break;
        }
        case 'plus': {
          const s = p.size;
          roundRect(ctx, p.x - s / 6, p.y - s / 2, s / 3, s, 1);
          ctx.fill();
          roundRect(ctx, p.x - s / 2, p.y - s / 6, s, s / 3, 1);
          ctx.fill();
          break;
        }
        case 'chev': {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.lineWidth = 4;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.beginPath();
          ctx.moveTo(-p.size, p.size * 0.6);
          ctx.lineTo(0, -p.size * 0.4);
          ctx.lineTo(p.size, p.size * 0.6);
          ctx.stroke();
          ctx.restore();
          break;
        }
      }
    }
    ctx.restore();
  }
}
