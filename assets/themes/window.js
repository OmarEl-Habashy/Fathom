// "window" invitation: its styles, its screen and what its buttons do
export const css = String.raw`body{margin:0}a{color:#146691}a:hover{color:#0f3f5e}
img{image-rendering:pixelated;display:block}button{font:inherit;color:inherit;cursor:pointer}button:focus-visible,a:focus-visible{outline:4px solid #ffffff;outline-offset:4px}
.wave{background:url(../assets/img/wave.png) 0 0/192px 64px repeat-x;image-rendering:pixelated;animation:roll 4s steps(24) infinite}
.sail{animation:sail 1s steps(20)}.dock{animation:bob 2.4s steps(4) infinite}
@keyframes roll{to{background-position:-192px 0}}@keyframes bob{50%{transform:translateY(6px)}}
@keyframes sail{from{transform:translateY(196px)}}@keyframes blink{50%{opacity:.2}}
@keyframes pop{from{transform:translateY(110px)}70%{transform:translateY(-10px)}}
@keyframes light{from{background:#0f3f5e}40%{background:#ffffff}}
@keyframes print{from{transform:translateY(470px)}85%{transform:translateY(-8px)}}
@keyframes hop{30%{transform:translateY(-14px)}60%{transform:translateY(0)}80%{transform:translateY(-6px)}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}`;

export const html = String.raw`
<div style="position: relative; width: 390px; height: 844px; overflow: hidden; background: #22759f; color: #14202b; font-family: 'Atkinson Hyperlegible', Verdana, sans-serif; font-variant-ligatures: none">
<img src="../assets/img/bg_day.png" alt="" style="position: absolute; left: 0; top: 0; width: 392px; height: 844px">
<div style="position: absolute; left: 0; top: {{ shipTop }}px; width: 390px; height: 380px"><div class="{{ shipMove }}" style="position: absolute; inset: 0">
<sc-for list="{{ crew }}" as="c"><div style="position: absolute; left: {{ c.x }}px; top: {{ c.y }}px; width: 104px; height: 104px; overflow: hidden; background: #ffe9a8"><img src="{{ c.src }}" alt="Team member" style="position: absolute; left: -11px; top: 0; width: 120px; height: 120px; animation: {{ hop }}"></div></sc-for>
<sc-if value="{{ open }}"><div style="position: absolute; left: 268px; top: 204px; width: 104px; height: 104px; overflow: hidden; background: #ffd400; animation: light .8s steps(5)"><div style="position: absolute; left: -11px; top: 0; animation: pop .7s steps(9) .5s backwards"><img src="{{ face }}" alt="Pixel portrait of {{ name }} at the last window" style="width: 120px; height: 120px; animation: {{ hop }}"></div></div></sc-if>
<sc-if value="{{ closed }}"><div style="position: absolute; left: 268px; top: 204px; width: 104px; height: 104px; background: #0f3f5e"></div></sc-if>
<img src="../assets/img/ship.png" alt="" style="position: absolute; left: 0; top: 0; width: 390px; height: 356px">
<sc-if value="{{ closed }}"><button onClick="{{ openIt }}" aria-label="Open the empty window" style="position: absolute; left: 270px; top: 206px; width: 100px; height: 100px; border: 0; padding: 0; background: none; color: #ffd400; font-family: 'Pixelify Sans', monospace; font-weight: 700; font-size: 68px; line-height: 100px"><span style="display: block; animation: blink 1s steps(2) infinite">?</span></button></sc-if>
</div>
<div class="wave" style="position: absolute; left: 0; top: 322px; width: 390px; height: 64px"></div><div style="position: absolute; left: 0; top: 372px; width: 390px; height: 500px; background: #22759f"></div></div>

<sc-if value="{{ closed }}">
<div style="position: absolute; left: 20px; right: 20px; top: 56px; text-align: center">
<h1 style="margin: 0; font-family: 'Pixelify Sans', monospace; font-weight: 700; font-size: 36px; line-height: 42px">Five of us on board.<br>One window left!</h1>
<p style="margin: 12px 0 0; font-size: 19px; line-height: 26px">We're ready to go, but someone's missing.</p>
</div>
<div style="position: absolute; left: 24px; right: 24px; bottom: 60px">
<button onClick="{{ openIt }}" style="border: 0; width: 100%; background: #ffd400; box-shadow: 0 -6px 0 #14202b, 0 6px 0 #14202b, -6px 0 0 #14202b, 6px 0 0 #14202b, inset 0 -6px 0 #e3ad00; min-height: 70px; font-family: 'Pixelify Sans', monospace; font-weight: 700; font-size: 30px">Who's missing?</button>
</div>
</sc-if>

<sc-if value="{{ open }}">
<div style="position: absolute; left: 20px; right: 20px; bottom: 14px; background: #fdfefe; box-shadow: 0 -6px 0 #14202b, 0 6px 0 #14202b, -6px 0 0 #14202b, 6px 0 0 #14202b; animation: print 1s steps(20) 1.1s backwards">
<p style="margin: 0; display: flex; justify-content: space-between; background: #146691; color: #ffffff; padding: 5px 16px; font-family: 'Pixelify Sans', monospace; font-size: 20px; line-height: 26px"><span>Boarding pass</span><span>Fathom</span></p>
<div style="padding: 12px 16px 10px; display: flex; gap: 14px; align-items: center">
<div style="flex: none; width: 104px; height: 112px; overflow: hidden; background: #9ad4ee; box-shadow: inset 0 0 0 4px #14202b; position: relative"><img src="{{ face }}" alt="" style="position: absolute; left: -11px; top: -2px; width: 120px; height: 120px"><span style="position: absolute; inset: 0; box-shadow: inset 0 0 0 4px #14202b"></span></div>
<h1 style="margin: 0; font-family: 'Pixelify Sans', monospace; font-weight: 700; font-size: 33px; line-height: 35px">Welcome aboard, {{ name }}!</h1>
</div>
<div style="padding: 0 16px"><sc-if value="{{ friend }}"><p style="margin: 0; font-size: 17px; line-height: 23px">It's you! You're invited to our grad project, <b>Fathom</b>, and the trip isn't the same without you.</p></sc-if>
<sc-if value="{{ doctor }}"><p style="margin: 0; font-size: 17px; line-height: 23px">You're invited to our graduation project, <b>Fathom</b>. We'd be honoured to have you with us.</p></sc-if></div>
<div style="margin: 10px 0; border-top: 6px dotted #14202b"></div>
<p style="margin: 0; padding: 0 16px; display: flex; justify-content: space-between; gap: 8px; font-weight: 700; font-size: 16px; line-height: 22px; text-align: center"><span style="flex: 1; background: #fff3b0; padding: 8px 0">Sun 27 Dec</span><span style="flex: 1; background: #fff3b0; padding: 8px 0">10:30</span><span style="flex: 1; background: #fff3b0; padding: 8px 0">Room 202</span></p>
<div style="padding: 10px 16px 0"><p style="margin: 0 0 4px; text-align: center; font-size: 16px; line-height: 20px">Hosted by the five of us</p>
<div style="display: flex; justify-content: space-between"><img src="../assets/faces/abdulrahman.png" alt="AbdulRahman" style="width: 48px; height: 48px; background: #c8313f"><img src="../assets/faces/marwan.png" alt="Marwan" style="width: 48px; height: 48px; background: #c8313f"><img src="../assets/faces/emad.png" alt="Emad" style="width: 48px; height: 48px; background: #c8313f"><img src="../assets/faces/hussein.png" alt="Hussein" style="width: 48px; height: 48px; background: #c8313f"><img src="../assets/faces/ziad.png" alt="Ziad" style="width: 48px; height: 48px; background: #c8313f"></div></div>
<div style="padding: 12px 16px 14px"><a href="https://calendar.google.com/calendar/render?action=TEMPLATE&amp;text=Fathom%20%E2%80%93%20Grad%20Project%201%20discussion&amp;dates=20261227T083000Z%2F20261227T093000Z&amp;ctz=Africa%2FCairo&amp;location=Room%20202%2C%20CS&amp;details=Come%20see%20our%20graduation%20project%2C%20Fathom%3A%20could%20it%20be%20shipped%20safely%3F%0A%0AHosted%20by%20Ziad%20Reda%2C%20Marwan%20Ehab%2C%20Omar%20Emad%2C%20AbdulRahman%20Farag%20and%20Abdalrahman%20Hussein." target="_blank" rel="noopener" onClick="{{ say }}" style="display: flex; align-items: center; justify-content: center; box-sizing: border-box; text-decoration: none; border: 0; width: 100%; background: {{ btn }}; box-shadow: inset 0 0 0 4px #14202b; min-height: 54px; font-family: 'Pixelify Sans', monospace; font-weight: 700; font-size: 25px; color: #14202b">{{ btnText }}</a></div>
</div>
<button onClick="{{ again }}" style="position: absolute; right: 12px; top: 0; min-height: 44px; border: 0; background: #14202b; color: #ffffff; padding: 0 14px; font-family: 'Pixelify Sans', monospace; font-size: 18px">Replay</button>
</sc-if>
</div>
`;

export const make = (Screen) => class extends Screen {
constructor(p) { super(p); this.state = { open: null, coming: false }; }
renderVals() {
const team = ['../assets/faces/emad.png', '../assets/faces/abdulrahman.png', '../assets/faces/marwan.png', '../assets/faces/hussein.png', '../assets/faces/ziad.png'];
const guest = this.props.guest, name = guest.replace(' ', '\u00a0'), open = this.state.open ?? false, coming = this.state.coming, doctor = guest.startsWith('Dr.');
return { name, face: this.props.face, open, closed: !open, doctor, friend: !doctor, shipTop: open ? 20 : 240, shipMove: open ? 'sail' : 'dock',
crew: team.map((id, i) => ({ src: id, x: 18 + (i % 3) * 125, y: 60 + Math.floor(i / 3) * 144 })),
btn: coming ? '#8fe0ac' : '#ffd400', btnText: coming ? (doctor ? 'Thank you! See you there' : 'Yes! See you on board!') : (doctor ? "I'll be there" : "I'm coming!"),
hop: coming ? 'hop .7s steps(10)' : 'none',
openIt: () => this.setState({ open: true }), say: () => this.setState({ coming: true }), again: () => this.setState({ open: false, coming: false }) };
}
};
