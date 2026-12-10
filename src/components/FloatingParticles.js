const PARTICLES = [
  { x: '11%', y: '18%', s: 2, o: 0.38, d: '0s', dur: '7s' },
  { x: '17%', y: '11%', s: 1.5, o: 0.3, d: '1.2s', dur: '8.5s' },
  { x: '23%', y: '15%', s: 2.5, o: 0.45, d: '0.4s', dur: '6.8s' },
  { x: '29%', y: '8%', s: 1.5, o: 0.25, d: '2.1s', dur: '9s' },
  { x: '34%', y: '13%', s: 2, o: 0.4, d: '0.8s', dur: '7.4s' },
  { x: '41%', y: '7%', s: 2.5, o: 0.42, d: '1.7s', dur: '8.2s' },
  { x: '47%', y: '12%', s: 1.5, o: 0.32, d: '0.3s', dur: '6.5s' },
  { x: '53%', y: '6%', s: 2, o: 0.46, d: '1.4s', dur: '7.8s' },
  { x: '59%', y: '11%', s: 2, o: 0.35, d: '2.5s', dur: '8.8s' },
  { x: '64%', y: '5%', s: 2.5, o: 0.44, d: '0.9s', dur: '7.1s' },
  { x: '71%', y: '9%', s: 1.5, o: 0.3, d: '1.9s', dur: '8.4s' },
  { x: '78%', y: '6%', s: 2, o: 0.4, d: '0.6s', dur: '7.5s' },
  { x: '84%', y: '10%', s: 2, o: 0.34, d: '2.3s', dur: '9.2s' },
  { x: '91%', y: '5%', s: 1.5, o: 0.28, d: '1.1s', dur: '7.9s' },
];

export function FloatingParticles() {
  return `
    <div class="floating-particles" aria-hidden="true">
      ${PARTICLES.map(
        (p) =>
          `<span class="floating-particle" style="left:${p.x};top:${p.y};width:${p.s}px;height:${p.s}px;--p-opacity:${p.o};animation-delay:${p.d};animation-duration:${p.dur};"></span>`
      ).join('')}
    </div>
  `;
}
