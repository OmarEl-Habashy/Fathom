// "arcade" invitation: its styles, its screen and what its buttons do
export const css = String.raw`body{margin:0}a{color:#7cc8ee}a:hover{color:#ffffff}
img{image-rendering:pixelated;display:block}button{font:inherit;color:inherit;cursor:pointer}button:focus-visible,a:focus-visible{outline:4px solid #ffffff;outline-offset:4px}
.wave{background:url(../assets/img/wave_n.png) 0 0/192px 64px repeat-x;image-rendering:pixelated;animation:roll 4s steps(24) infinite}
.wave2{background:url(../assets/img/wave2_n.png) 0 0/192px 64px repeat-x;image-rendering:pixelated;animation:roll 6s steps(24) infinite reverse}
.bulbs{background:url(../assets/img/arc_bulbs.png) 0 0/784px 844px;image-rendering:pixelated;animation:chase .9s steps(2) infinite}
.coin{background:url(../assets/img/coin.png) 0 0/256px 64px;image-rendering:pixelated;animation:turn .4s steps(4) infinite,fall .7s steps(12) forwards}
.scan{background:repeating-linear-gradient(rgba(5,10,25,.3) 0 2px,rgba(0,0,0,0) 2px 4px)}
.dots{background:repeating-linear-gradient(90deg,#3f6a9c 0 4px,rgba(0,0,0,0) 4px 12px)}
@keyframes roll{to{background-position:-192px 0}}@keyframes chase{to{background-position:-784px 0}}@keyframes turn{to{background-position:-256px 0}}
@keyframes fall{to{transform:translateY(170px)}}@keyframes blink{50%{opacity:.25}}@keyframes bob{50%{transform:translateY(-8px)}}
@keyframes zoom{to{transform:scale(1.34)}}@keyframes flash{from{opacity:1}}@keyframes pop{from{transform:scale(.2)}70%{transform:scale(1.1)}}
@keyframes up{from{transform:translateY(240px)}80%{transform:translateY(-8px)}}@keyframes left{from{transform:translateX(-380px)}}
@keyframes hop{30%{transform:translateY(-24px)}60%{transform:translateY(0)}80%{transform:translateY(-12px)}}@keyframes drop{from{transform:translateY(-300px)}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}`;

export const html = String.raw`
<div style="position: relative; width: 390px; height: 844px; overflow: hidden; background: #0a0f24; color: #ffffff; font-family: 'Atkinson Hyperlegible', Verdana, sans-serif; font-variant-ligatures: none">

<sc-if value="{{ closed }}">
<div style="position: absolute; left: -1px; top: 0; width: 392px; height: 844px; transform-origin: 196px 374px; animation: {{ zoom }}">
<div style="position: absolute; left: 48px; top: 212px; width: 296px; height: 324px; overflow: hidden">
<img src="../assets/img/arc_bg.png" alt="" style="position: absolute; left: -48px; top: -40px; width: 392px; height: 844px">
<div class="wave2" style="position: absolute; left: 0; top: 246px; width: 296px; height: 64px"></div>
<img src="../assets/img/boat.png" alt="" style="position: absolute; left: 82px; top: 194px; width: 132px; height: 76px; filter: drop-shadow(2px 0 0 #8fb9d6) drop-shadow(-2px 0 0 #8fb9d6) drop-shadow(0 -2px 0 #8fb9d6); animation: bob 1.6s steps(4) infinite">
<div class="wave" style="position: absolute; left: 0; top: 262px; width: 296px; height: 64px"></div>
<sc-if value="{{ waiting }}">
<h1 style="position: absolute; left: 0; right: 0; top: 24px; margin: 0; text-align: center; font-family: 'Pixelify Sans', monospace; font-weight: 700; font-size: 44px; line-height: 44px">You have an invitation!</h1>
<p style="position: absolute; left: 0; right: 0; top: 142px; margin: 0; text-align: center; color: #ffd400; font-family: 'Pixelify Sans', monospace; font-weight: 700; font-size: 28px; line-height: 34px">For {{ name }}</p>
</sc-if>
<sc-if value="{{ coin }}">
<p style="position: absolute; left: 0; right: 0; top: 70px; margin: 0; text-align: center; color: #ffd400; font-family: 'Pixelify Sans', monospace; font-weight: 700; font-size: 64px; line-height: 70px">Ready!</p>
</sc-if>
<div class="scan" style="position: absolute; inset: 0"></div>
</div>
<img src="../assets/img/arc_cab.png" alt="" style="position: absolute; left: 0; top: 0; width: 392px; height: 844px; pointer-events: none">
<p style="position: absolute; left: 24px; top: 40px; width: 344px; margin: 0; text-align: center; color: #14202b; font-family: 'Pixelify Sans', monospace; font-weight: 700; font-size: 82px; line-height: 88px; text-shadow: 0 4px 0 #e39a00">Fathom</p>
<sc-if value="{{ coin }}">
<div style="position: absolute; left: 164px; top: 550px; width: 64px; height: 172px; overflow: hidden"><div class="coin" style="width: 64px; height: 64px"></div></div>
</sc-if>
<button onClick="{{ openIt }}" style="position: absolute; left: 46px; top: 748px; width: 300px; height: 56px; border: 0; background: #ffd400; box-shadow: 0 0 0 4px #14202b, inset 0 -6px 0 #b98300; color: #14202b; font-family: 'Pixelify Sans', monospace; font-weight: 700; font-size: 28px">Insert coin</button>
<p style="position: absolute; left: 0; right: 0; top: 812px; margin: 0; text-align: center; font-weight: 700; font-size: 17px; line-height: 22px">Tap to play. Entry is free!</p>
</div>
</sc-if>

<sc-if value="{{ open }}">
<img src="../assets/img/arc_bg.png" alt="" style="position: absolute; left: -1px; top: 0; width: 392px; height: 844px">
<div class="scan" style="position: absolute; inset: 0"></div>
<div class="bulbs" style="position: absolute; left: -1px; top: 0; width: 392px; height: 844px"></div>
<div style="position: absolute; left: 32px; right: 32px; top: 30px; display: flex; justify-content: space-between; align-items: center">
<h1 style="margin: 0; width: 220px; color: #ffd400; font-family: 'Pixelify Sans', monospace; font-weight: 700; font-size: 34px; line-height: 34px; animation: left .5s steps(8) backwards">{{ title }}</h1>
<button onClick="{{ again }}" style="min-height: 44px; border: 0; background: #22436f; color: #ffffff; padding: 0 14px; font-family: 'Pixelify Sans', monospace; font-weight: 700; font-size: 18px">Replay</button>
</div>
<div style="position: absolute; left: 75px; top: 118px; width: 240px; height: 222px; overflow: hidden; box-shadow: 0 0 0 6px #14202b, 0 0 0 12px #ffd400; background: #9ad4ee; animation: pop .5s steps(7) .15s backwards">
<img src="../assets/img/bg_day.png" alt="" style="position: absolute; left: -76px; top: -306px; width: 392px; height: 844px">
<div class="wave" style="position: absolute; left: 0; top: 178px; width: 240px; height: 64px"></div>
<img src="{{ face }}" alt="Pixel portrait of {{ name }}" style="position: absolute; left: 0; top: -14px; width: 240px; height: 240px; animation: {{ hop }}">
</div>
<p style="position: absolute; left: 50%; top: 330px; transform: translateX(-50%); margin: 0; white-space: nowrap; background: #ffd400; color: #14202b; padding: 4px 20px; font-family: 'Pixelify Sans', monospace; font-weight: 700; font-size: 28px; line-height: 34px">{{ name }}</p>
<div style="position: absolute; inset: 0; background: #fffdf0; opacity: 0; pointer-events: none; animation: flash .4s steps(4)"></div>
<sc-if value="{{ coming }}">
<sc-for list="{{ bits }}" as="b"><span style="position: absolute; left: {{ b.x }}px; top: {{ b.y }}px; width: 12px; height: 12px; background: {{ b.c }}; animation: drop {{ b.t }}s steps(8)"></span></sc-for>
</sc-if>
<div style="position: absolute; left: 32px; right: 32px; top: 388px; bottom: 34px; display: flex; flex-direction: column; justify-content: space-between; animation: up .5s steps(9) .5s backwards">
<sc-if value="{{ friend }}"><h2 style="margin: 0; text-align: center; font-family: 'Pixelify Sans', monospace; font-weight: 700; font-size: 28px; line-height: 31px">You're invited to attend our grad project, Fathom!</h2></sc-if>
<sc-if value="{{ doctor }}"><h2 style="margin: 0; text-align: center; font-family: 'Pixelify Sans', monospace; font-weight: 700; font-size: 28px; line-height: 31px">You're invited to our graduation project, Fathom</h2></sc-if>
<div style="display: flex; flex-direction: column; gap: 4px"><p style="margin: 0; display: flex; align-items: center; gap: 10px; font-size: 22px; line-height: 30px; font-family: 'Pixelify Sans', monospace; font-weight: 700"><span style="color: #7cc8ee">Day</span><span class="dots" style="flex: 1; height: 4px"></span><span style="font-family: 'Atkinson Hyperlegible', Verdana, sans-serif; font-size: 21px">Sun 27 Dec</span></p><p style="margin: 0; display: flex; align-items: center; gap: 10px; font-size: 22px; line-height: 30px; font-family: 'Pixelify Sans', monospace; font-weight: 700"><span style="color: #7cc8ee">Time</span><span class="dots" style="flex: 1; height: 4px"></span><span style="font-family: 'Atkinson Hyperlegible', Verdana, sans-serif; font-size: 21px">10:30</span></p><p style="margin: 0; display: flex; align-items: center; gap: 10px; font-size: 22px; line-height: 30px; font-family: 'Pixelify Sans', monospace; font-weight: 700"><span style="color: #7cc8ee">Place</span><span class="dots" style="flex: 1; height: 4px"></span><span style="font-family: 'Atkinson Hyperlegible', Verdana, sans-serif; font-size: 21px">Room 202</span></p></div>
<div><p style="margin: 0 0 8px; text-align: center; font-size: 17px; line-height: 22px">Hosted by the five of us</p>
<div style="display: flex; justify-content: space-between"><img src="../assets/faces/abdulrahman.png" alt="AbdulRahman" style="width: 54px; height: 54px; background: #22436f"><img src="../assets/faces/marwan.png" alt="Marwan" style="width: 54px; height: 54px; background: #22436f"><img src="../assets/faces/emad.png" alt="Emad" style="width: 54px; height: 54px; background: #22436f"><img src="../assets/faces/hussein.png" alt="Hussein" style="width: 54px; height: 54px; background: #22436f"><img src="../assets/faces/ziad.png" alt="Ziad" style="width: 54px; height: 54px; background: #22436f"></div></div>
<a href="https://calendar.google.com/calendar/render?action=TEMPLATE&amp;text=Fathom%20%E2%80%93%20Grad%20Project%201%20discussion&amp;dates=20261227T083000Z%2F20261227T093000Z&amp;ctz=Africa%2FCairo&amp;location=Room%20202%2C%20CS&amp;details=Come%20see%20our%20graduation%20project%2C%20Fathom%3A%20could%20it%20be%20shipped%20safely%3F%0A%0AHosted%20by%20Ziad%20Reda%2C%20Marwan%20Ehab%2C%20Omar%20Emad%2C%20AbdulRahman%20Farag%20and%20Abdalrahman%20Hussein." target="_blank" rel="noopener" onClick="{{ say }}" style="display: flex; align-items: center; justify-content: center; box-sizing: border-box; text-decoration: none; border: 0; background: {{ btn }}; box-shadow: 0 0 0 4px #14202b, inset 0 -6px 0 {{ edge }}; color: #14202b; height: 60px; font-family: 'Pixelify Sans', monospace; font-weight: 700; font-size: 26px">{{ btnText }}</a>
</div>
</sc-if>
</div>
`;

export const make = (Screen) => class extends Screen {
constructor(p) { super(p); this.state = { open: null, coin: false, coming: false }; }
componentWillUnmount() { clearTimeout(this.timer); }
renderVals() {
const guest = this.props.guest, name = guest.replace(' ', '\u00a0'), open = this.state.open ?? false, coin = this.state.coin, coming = this.state.coming, doctor = guest.startsWith('Dr.');
return { name, face: this.props.face, open, closed: !open, coin, waiting: !coin, doctor, friend: !doctor, coming,
title: coming ? 'Player ready!' : 'A new player joined!', zoom: coin ? 'zoom .5s steps(7) .7s forwards' : 'none',
btn: coming ? '#8fe0ac' : '#ffd400', edge: coming ? '#3f9a62' : '#b98300', btnText: coming ? (doctor ? 'Thank you! See you there' : 'Yes! See you there!') : (doctor ? "Start: I'll be there" : "Start: I'm coming!"),
hop: coming ? 'hop .7s steps(10)' : 'none',
bits: Array.from({ length: 18 }, (_, i) => ({ x: (i % 2 ? 22 : 336) + (i * 17) % 18, y: 96 + (i * 97) % 270, t: 0.5 + (i % 5) * 0.12, c: ['#ffffff', '#ffd400', '#ff7a59', '#8fe0ac'][i % 4] })),
openIt: () => { if (this.state.coin) return; this.setState({ coin: true }); this.timer = setTimeout(() => this.setState({ open: true, coin: false }), 1250); },
say: () => this.setState({ coming: true }), again: () => this.setState({ open: false, coin: false, coming: false }) };
}
};
