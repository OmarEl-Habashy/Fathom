// "diver" invitation: its styles, its screen and what its buttons do
export const css = String.raw`body{margin:0}a{color:#146691}a:hover{color:#0f3f5e}
img{image-rendering:pixelated;display:block}button{font:inherit;color:inherit;cursor:pointer}button:focus-visible,a:focus-visible{outline:4px solid #ffffff;outline-offset:8px}
.down{transform:translateY(-844px);animation:pan 1.3s steps(26)}
.wave{background:url(../assets/img/wave.png) 0 0/192px 64px repeat-x;image-rendering:pixelated;animation:roll 4s steps(24) infinite}
@keyframes roll{to{background-position:-192px 0}}@keyframes pan{from{transform:translateY(0)}}
@keyframes bob{50%{transform:translateY(8px)}}@keyframes tug{0%,70%,100%{transform:translateX(0)}76%,88%{transform:translateX(-4px)}82%,94%{transform:translateX(4px)}}
@keyframes swing{0%,100%{transform:rotate(-2.4deg)}50%{transform:rotate(2.4deg)}}
@keyframes bubble{from{transform:translateY(0)}to{transform:translateY(-460px)}}
@keyframes up{from{transform:translateY(420px)}80%{transform:translateY(-8px)}}
@keyframes hop{30%{transform:translateY(-12px)}60%{transform:translateY(0)}80%{transform:translateY(-6px)}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}`;

export const html = String.raw`
<div style="position: relative; width: 390px; height: 844px; overflow: hidden; background: #0a2a41; color: #14202b; font-family: 'Atkinson Hyperlegible', Verdana, sans-serif; font-variant-ligatures: none">
<div class="{{ scene }}" style="position: absolute; left: 0; top: 0; width: 392px; height: 1688px">
<img src="../assets/img/bg_dive.png" alt="" style="width: 392px; height: 1688px">
<div style="position: absolute; left: 195px; top: 386px; width: 8px; height: 530px; background: #14202b; animation: tug 2.4s steps(8) infinite"></div>
<img src="../assets/img/boat.png" alt="" style="position: absolute; left: 63px; top: 350px; width: 264px; height: 152px; animation: bob 2s steps(4) infinite">
<div class="wave" style="position: absolute; left: 0; top: 462px; width: 392px; height: 52px; opacity: .92"></div>
<sc-if value="{{ open }}">
<div style="position: absolute; left: 55px; top: 828px; width: 288px; height: 420px">
<div style="position: absolute; inset: 0; transform-origin: 144px 0; animation: swing 4s steps(16) infinite">
<div style="position: absolute; left: 66px; top: 138px; width: 156px; height: 156px; border-radius: 50%; overflow: hidden; background: #bfe9f7"><img src="{{ face }}" alt="Pixel portrait of {{ name }} inside a diving helmet" style="position: absolute; left: -5px; top: 6px; width: 160px; height: 160px; animation: {{ hop }}"></div>
<img src="../assets/img/diver.png" alt="" style="position: absolute; left: 0; top: 84px; width: 288px; height: 336px">
</div>
</div>
</sc-if>
</div>

<sc-if value="{{ closed }}">
<div style="position: absolute; left: 24px; right: 24px; top: 60px; text-align: center">
<h1 style="margin: 0; font-family: 'Pixelify Sans', monospace; font-weight: 700; font-size: 42px; line-height: 44px">{{ name }}, there's something down there for you!</h1>
</div>
<div style="position: absolute; left: 24px; right: 24px; bottom: 64px">
<button onClick="{{ openIt }}" style="border: 0; width: 100%; background: #ffd400; box-shadow: 0 -6px 0 #14202b, 0 6px 0 #14202b, -6px 0 0 #14202b, 6px 0 0 #14202b, inset 0 -6px 0 #e3ad00; min-height: 70px; font-family: 'Pixelify Sans', monospace; font-weight: 700; font-size: 30px">Follow the rope</button>
</div>
<button onClick="{{ openIt }}" aria-label="Follow the rope down" style="position: absolute; left: 166px; top: 500px; width: 66px; height: 190px; border: 0; background: none; padding: 0"></button>
</sc-if>

<sc-if value="{{ open }}">
<span aria-hidden="true" style="position: absolute; left: 36px; top: 420px; width: 12px; height: 12px; box-sizing: border-box; border: 4px solid #a3d8f4; animation: bubble 4s steps(40) infinite"></span>
<span aria-hidden="true" style="position: absolute; left: 340px; top: 360px; width: 16px; height: 16px; box-sizing: border-box; border: 4px solid #a3d8f4; animation: bubble 5s steps(50) infinite 1s"></span>
<span aria-hidden="true" style="position: absolute; left: 324px; top: 200px; width: 8px; height: 8px; background: #a3d8f4; animation: bubble 3.4s steps(34) infinite .4s"></span>
<div style="position: absolute; left: 24px; right: 24px; bottom: 18px; background: #fdfefe; box-shadow: 0 -6px 0 #14202b, 0 6px 0 #14202b, -6px 0 0 #14202b, 6px 0 0 #14202b; padding: 18px 20px 16px; display: flex; flex-direction: column; gap: 11px; text-align: center; animation: up .6s steps(10) 1.5s backwards">
<sc-if value="{{ friend }}">
<h1 style="margin: 0; font-family: 'Pixelify Sans', monospace; font-weight: 700; font-size: 35px; line-height: 36px">Dive in with us, {{ name }}!</h1>
<p style="margin: 0; font-size: 17px; line-height: 23px">You're invited to our grad project, <b>Fathom</b>. Come see how deep we go to check that an app is safe!</p>
</sc-if>
<sc-if value="{{ doctor }}">
<h1 style="margin: 0; font-family: 'Pixelify Sans', monospace; font-weight: 700; font-size: 36px; line-height: 38px">Come and dive with us, {{ name }}</h1>
<p style="margin: 0; font-size: 17px; line-height: 23px">You're invited to our graduation project, <b>Fathom</b>. We'd love to show you how it checks that an app is safe.</p>
</sc-if>
<p style="margin: 0; display: flex; justify-content: space-between; gap: 8px; font-weight: 700; font-size: 16px; line-height: 22px"><span style="flex: 1; background: #ddf1fa; padding: 8px 0">Sun 27 Dec</span><span style="flex: 1; background: #ddf1fa; padding: 8px 0">10:30</span><span style="flex: 1; background: #ddf1fa; padding: 8px 0">Room 202</span></p>
<div style=""><p style="margin: 0 0 4px; text-align: center; font-size: 16px; line-height: 20px">Hosted by the five of us</p>
<div style="display: flex; justify-content: space-between"><img src="../assets/faces/abdulrahman.png" alt="AbdulRahman" style="width: 48px; height: 48px; background: #2f86b5"><img src="../assets/faces/marwan.png" alt="Marwan" style="width: 48px; height: 48px; background: #2f86b5"><img src="../assets/faces/emad.png" alt="Emad" style="width: 48px; height: 48px; background: #2f86b5"><img src="../assets/faces/hussein.png" alt="Hussein" style="width: 48px; height: 48px; background: #2f86b5"><img src="../assets/faces/ziad.png" alt="Ziad" style="width: 48px; height: 48px; background: #2f86b5"></div></div>
<a href="https://calendar.google.com/calendar/render?action=TEMPLATE&amp;text=Fathom%20%E2%80%93%20Grad%20Project%201%20discussion&amp;dates=20261227T083000Z%2F20261227T093000Z&amp;ctz=Africa%2FCairo&amp;location=Room%20202%2C%20CS&amp;details=Come%20see%20our%20graduation%20project%2C%20Fathom%3A%20could%20it%20be%20shipped%20safely%3F%0A%0AHosted%20by%20Ziad%20Reda%2C%20Marwan%20Ehab%2C%20Omar%20Emad%2C%20AbdulRahman%20Farag%20and%20Abdalrahman%20Hussein." target="_blank" rel="noopener" onClick="{{ say }}" style="display: flex; align-items: center; justify-content: center; box-sizing: border-box; text-decoration: none; border: 0; background: {{ btn }}; box-shadow: inset 0 0 0 4px #14202b; min-height: 56px; font-family: 'Pixelify Sans', monospace; font-weight: 700; font-size: 26px; color: #14202b">{{ btnText }}</a>
</div>
<button onClick="{{ again }}" style="position: absolute; right: 12px; top: 12px; min-height: 44px; border: 0; background: #14202b; color: #ffffff; padding: 0 14px; font-family: 'Pixelify Sans', monospace; font-size: 18px">Replay</button>
</sc-if>
</div>
`;

export const make = (Screen) => class extends Screen {
constructor(p) { super(p); this.state = { open: null, coming: false }; }
renderVals() {
const guest = this.props.guest, name = guest.replace(' ', '\u00a0'), open = this.state.open ?? false, coming = this.state.coming, doctor = guest.startsWith('Dr.');
return { name, face: this.props.face, open, closed: !open, doctor, friend: !doctor, scene: open ? 'down' : 'top',
btn: coming ? '#8fe0ac' : '#ffd400', btnText: coming ? (doctor ? 'Thank you! See you there' : 'Yes! See you there!') : (doctor ? "I'll be there" : "I'm in!"),
hop: coming ? 'hop .7s steps(10)' : 'none',
openIt: () => this.setState({ open: true }), say: () => this.setState({ coming: true }), again: () => this.setState({ open: false, coming: false }) };
}
};
