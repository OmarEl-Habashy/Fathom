// "light" invitation: its styles, its screen and what its buttons do
export const css = String.raw`body{margin:0}a{color:#146691}a:hover{color:#0f3f5e}
img{image-rendering:pixelated;display:block}button{font:inherit;color:inherit;cursor:pointer}button:focus-visible,a:focus-visible{outline:4px solid #ffd400;outline-offset:8px}
.beam{background:url(../assets/img/beam.png) -3136px 0/4704px 844px;image-rendering:pixelated;animation:sweep 1.1s steps(8),shine 1.6s steps(4) 1.1s infinite}
.wave{background:url(../assets/img/wave_n.png) 0 0/192px 64px repeat-x;image-rendering:pixelated;animation:roll 4s steps(24) infinite}
.wave2{background:url(../assets/img/wave2_n.png) 0 0/192px 64px repeat-x;image-rendering:pixelated;animation:roll 6s steps(24) infinite reverse}
@keyframes sweep{from{background-position:0 0}to{background-position:-3136px 0}}@keyframes shine{from{background-position:-3136px 0}to{background-position:-4704px 0}}@keyframes roll{to{background-position:-192px 0}}
@keyframes bob{50%{transform:translateY(-12px)}}@keyframes blink{50%{opacity:.25}}
@keyframes flash{from{opacity:1}}
@keyframes rise{from{transform:translateY(264px)}70%{transform:translateY(-16px)}}
@keyframes up{from{transform:translateY(400px)}80%{transform:translateY(-8px)}}
@keyframes hop{30%{transform:translateY(-28px)}60%{transform:translateY(0)}80%{transform:translateY(-12px)}}
@keyframes drop{from{transform:translateY(-260px)}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}`;

export const html = String.raw`
<div style="position: relative; width: 390px; height: 844px; overflow: hidden; background: #0b1730; color: #14202b; font-family: 'Atkinson Hyperlegible', Verdana, sans-serif; font-variant-ligatures: none">

<sc-if value="{{ closed }}">
<img src="../assets/img/bg_night.png" alt="" style="position: absolute; left: 0; top: 0; width: 392px; height: 844px">
<div style="position: absolute; left: 16px; right: 78px; top: 64px; text-align: left">
<h1 style="margin: 0; font-family: 'Pixelify Sans', monospace; font-weight: 700; font-size: 50px; line-height: 50px; color: #ffffff">You have an invitation!</h1>
<p style="margin: 20px 0 0; display: inline-block; background: #14202b; color: #ffd400; padding: 6px 16px; font-family: 'Pixelify Sans', monospace; font-size: 24px; line-height: 30px">For {{ name }}</p>
</div>
<div class="wave2" style="position: absolute; left: 0; top: 512px; width: 390px; height: 64px"></div>
<button onClick="{{ openIt }}" aria-label="Open your invitation" style="position: absolute; left: 43px; top: 392px; width: 304px; height: 216px; padding: 0; border: 0; background: none; animation: bob 1.8s steps(6) infinite">
<img src="../assets/img/env_closed.png" alt="" style="width: 304px; height: 216px">
</button>
<div class="wave" style="position: absolute; left: 0; top: 576px; width: 390px; height: 64px"></div>
<div style="position: absolute; left: 0; top: 627px; width: 390px; height: 217px; background: #143f63"></div>
<p style="position: absolute; left: 0; right: 0; top: 700px; margin: 0; text-align: center; color: #ffffff; font-family: 'Pixelify Sans', monospace; font-size: 26px; line-height: 32px; animation: blink 1.4s steps(2) infinite">Tap the envelope</p>
</sc-if>

<sc-if value="{{ open }}">
<img src="../assets/img/bg_night.png" alt="" style="position: absolute; left: 0; top: 0; width: 392px; height: 844px">
<div class="beam" style="position: absolute; left: 0; top: 0; width: 392px; height: 844px"></div>
<img src="../assets/img/lamp.png" alt="" style="position: absolute; left: 312px; top: 56px; width: 80px; height: 120px">
<img src="../assets/img/env_flap.png" alt="" style="position: absolute; left: 43px; top: 110px; width: 304px; height: 152px">
<img src="../assets/img/env_back.png" alt="" style="position: absolute; left: 43px; top: 252px; width: 304px; height: 216px">
<div style="position: absolute; left: 67px; top: 44px; width: 256px; height: 330px; overflow: hidden">
<div style="position: absolute; left: 8px; top: 84px; animation: rise 1s steps(14) .7s backwards"><img src="{{ face }}" alt="Pixel portrait of {{ name }}" style="width: 240px; height: 240px; filter: drop-shadow(6px 0 0 #ffefa0) drop-shadow(-6px 0 0 #ffefa0) drop-shadow(0 -6px 0 #ffefa0); animation: {{ hop }}"></div>
</div>
<img src="../assets/img/env_front.png" alt="" style="position: absolute; left: 43px; top: 252px; width: 304px; height: 216px">
<div style="position: absolute; inset: 0; background: #fffdf0; opacity: 0; pointer-events: none; animation: flash .5s steps(5)"></div>
<sc-if value="{{ coming }}">
<sc-for list="{{ bits }}" as="b"><span style="position: absolute; left: {{ b.x }}px; top: {{ b.y }}px; width: 12px; height: 12px; background: {{ b.c }}; animation: drop {{ b.t }}s steps(8)"></span></sc-for>
</sc-if>
<div style="position: absolute; left: 24px; right: 24px; bottom: 18px; background: #fdfefe; box-shadow: 0 -6px 0 #14202b, 0 6px 0 #14202b, -6px 0 0 #14202b, 6px 0 0 #14202b; padding: 28px 20px 16px; display: flex; flex-direction: column; gap: 11px; text-align: center; animation: up .6s steps(10) 1.3s backwards">
<p style="position: absolute; left: 50%; top: -24px; transform: translateX(-50%); margin: 0; white-space: nowrap; background: #14202b; color: #ffd400; padding: 6px 18px; font-family: 'Pixelify Sans', monospace; font-weight: 700; font-size: 28px; line-height: 34px">{{ name }}</p>
<sc-if value="{{ friend }}">
<h1 style="margin: 0; font-family: 'Pixelify Sans', monospace; font-weight: 700; font-size: 28px; line-height: 30px">You're invited to attend our grad project, Fathom!</h1>
<p style="margin: 0; font-size: 17px; line-height: 23px">We can't wait to show you what we've been building. We saved you a seat!</p>
</sc-if>
<sc-if value="{{ doctor }}">
<h1 style="margin: 0; font-family: 'Pixelify Sans', monospace; font-weight: 700; font-size: 30px; line-height: 32px">You're invited to our graduation project, Fathom</h1>
<p style="margin: 0; font-size: 17px; line-height: 23px">It would mean a lot to us to show you our work. We saved you a seat.</p>
</sc-if>
<p style="margin: 0; display: flex; justify-content: space-between; gap: 8px; font-weight: 700; font-size: 16px; line-height: 22px"><span style="flex: 1; background: #ddf1fa; padding: 8px 0">Sun 27 Dec</span><span style="flex: 1; background: #ddf1fa; padding: 8px 0">10:30</span><span style="flex: 1; background: #ddf1fa; padding: 8px 0">Room 202</span></p>
<div style=""><p style="margin: 0 0 4px; text-align: center; font-size: 16px; line-height: 20px">Hosted by the five of us</p>
<div style="display: flex; justify-content: space-between"><img src="../assets/faces/abdulrahman.png" alt="AbdulRahman" style="width: 48px; height: 48px; background: #2f86b5"><img src="../assets/faces/marwan.png" alt="Marwan" style="width: 48px; height: 48px; background: #2f86b5"><img src="../assets/faces/emad.png" alt="Emad" style="width: 48px; height: 48px; background: #2f86b5"><img src="../assets/faces/hussein.png" alt="Hussein" style="width: 48px; height: 48px; background: #2f86b5"><img src="../assets/faces/ziad.png" alt="Ziad" style="width: 48px; height: 48px; background: #2f86b5"></div></div>
<a href="https://calendar.google.com/calendar/render?action=TEMPLATE&amp;text=Fathom%20%E2%80%93%20Grad%20Project%201%20discussion&amp;dates=20261227T083000Z%2F20261227T093000Z&amp;ctz=Africa%2FCairo&amp;location=Room%20202%2C%20CS&amp;details=Come%20see%20our%20graduation%20project%2C%20Fathom%3A%20could%20it%20be%20shipped%20safely%3F%0A%0AHosted%20by%20Ziad%20Reda%2C%20Marwan%20Ehab%2C%20Omar%20Emad%2C%20AbdulRahman%20Farag%20and%20Abdalrahman%20Hussein." target="_blank" rel="noopener" onClick="{{ say }}" style="display: flex; align-items: center; justify-content: center; box-sizing: border-box; text-decoration: none; border: 0; background: {{ btn }}; box-shadow: inset 0 0 0 4px #14202b; min-height: 54px; font-family: 'Pixelify Sans', monospace; font-weight: 700; font-size: 25px; color: #14202b">{{ btnText }}</a>
</div>
<button onClick="{{ again }}" style="position: absolute; left: 12px; top: 12px; min-height: 44px; border: 0; background: #14202b; color: #ffffff; padding: 0 14px; font-family: 'Pixelify Sans', monospace; font-size: 18px">Replay</button>
</sc-if>
</div>
`;

export const make = (Screen) => class extends Screen {
constructor(p) { super(p); this.state = { open: null, coming: false }; }
renderVals() {
const guest = this.props.guest, name = guest.replace(' ', '\u00a0'), open = this.state.open ?? false, coming = this.state.coming, doctor = guest.startsWith('Dr.');
return { name, face: this.props.face, open, closed: !open, doctor, friend: !doctor, coming,
btn: coming ? '#8fe0ac' : '#ffd400', btnText: coming ? (doctor ? 'Thank you! See you there' : 'Yes! See you there!') : (doctor ? "I'll be there" : "I'm coming!"),
hop: coming ? 'hop .7s steps(10)' : 'none',
bits: Array.from({ length: 16 }, (_, i) => ({ x: (i % 2 ? 10 : 320) + (i * 17) % 52, y: 190 + (i * 97) % 270, t: 0.5 + (i % 5) * 0.12, c: ['#ffffff', '#ffd400', '#e4603a', '#8fe0ac'][i % 4] })),
openIt: () => this.setState({ open: true }), say: () => this.setState({ coming: true }), again: () => this.setState({ open: false, coming: false }) };
}
};
