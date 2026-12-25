// "sonar" invitation: its styles, its screen and what its buttons do
export const css = String.raw`body{margin:0}a{color:#8ff0c4}a:hover{color:#d6ffe9}
img{image-rendering:pixelated;display:block}button{font:inherit;color:inherit;cursor:pointer}button:focus-visible,a:focus-visible{outline:4px solid #ffffff;outline-offset:6px}
.sweep{background:url(../assets/img/sweep.png) 0 0/5632px 352px;image-rendering:pixelated;animation:sweep 2.4s steps(16) infinite}
@keyframes sweep{to{background-position:-5632px 0}}@keyframes blink{50%{opacity:.15}}
@keyframes ping{from{transform:scale(.2);opacity:1}to{transform:scale(1.7);opacity:0}}
@keyframes lock{from{transform:scale(1.9)}60%{transform:scale(.94)}}
@keyframes show{0%{opacity:0}20%{opacity:.7}35%{opacity:.1}55%{opacity:.9}70%{opacity:.3}}
@keyframes ga{0%,100%{opacity:0}20%{opacity:.8;transform:translate(-20px,8px)}45%{opacity:.7;transform:translate(16px,-4px)}70%{opacity:.6;transform:translate(-8px,0)}}
@keyframes gb{0%,100%{opacity:0}20%{opacity:.8;transform:translate(20px,-8px)}45%{opacity:.7;transform:translate(-16px,4px)}70%{opacity:.6;transform:translate(8px,0)}}
@keyframes up{from{transform:translateY(420px)}80%{transform:translateY(-8px)}}
@keyframes hop{30%{transform:translateY(-20px)}60%{transform:translateY(0)}80%{transform:translateY(-8px)}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}`;

export const html = String.raw`
<div style="position: relative; width: 390px; height: 844px; overflow: hidden; background: #14202b; color: #ffffff; font-family: 'Atkinson Hyperlegible', Verdana, sans-serif; font-variant-ligatures: none">
<div aria-hidden="true" style="position: absolute; left: 0; top: {{ dishTop }}px; width: 390px; height: 390px">
<div style="position: absolute; left: 13px; top: 13px; width: 364px; height: 364px; background: #0b131a; box-shadow: 0 -6px 0 #ffd400, 0 6px 0 #ffd400, -6px 0 0 #ffd400, 6px 0 0 #ffd400"></div>
<span style="position: absolute; left: 24px; top: 24px; width: 12px; height: 12px; background: #b98300"></span><span style="position: absolute; right: 24px; top: 24px; width: 12px; height: 12px; background: #b98300"></span><span style="position: absolute; left: 24px; bottom: 24px; width: 12px; height: 12px; background: #b98300"></span><span style="position: absolute; right: 24px; bottom: 24px; width: 12px; height: 12px; background: #b98300"></span>
<img src="../assets/img/sonar.png" alt="" style="position: absolute; left: 19px; top: 19px; width: 352px; height: 352px">
<div class="sweep" style="position: absolute; left: 19px; top: 19px; width: 352px; height: 352px"></div>
</div>

<sc-if value="{{ closed }}">
<div style="position: absolute; left: 24px; right: 24px; top: 48px; text-align: center">
<h1 style="margin: 0; font-family: 'Pixelify Sans', monospace; font-weight: 700; font-size: 38px; line-height: 40px">We're looking for someone special</h1>
<p style="margin: 14px 0 0; font-size: 17px; line-height: 23px; color: #cbd8e1">Our boat is searching for the people we really want in the room.</p>
</div>
<span aria-hidden="true" style="position: absolute; left: 246px; top: 452px; width: 72px; height: 72px; box-sizing: border-box; border: 6px solid #ffd400; opacity: 0; animation: ping 1.4s steps(8) infinite"></span>
<button onClick="{{ openIt }}" aria-label="Open the signal" style="position: absolute; left: 254px; top: 460px; width: 56px; height: 56px; border: 0; background: none; padding: 0"><span style="display: block; width: 24px; height: 24px; margin: 16px; background: #ffd400; box-shadow: 0 -8px 0 -4px #ffd400, 0 0 0 4px #14202b; animation: blink .8s steps(2) infinite"></span></button>
<div style="position: absolute; left: 24px; right: 24px; top: 650px; text-align: center">
<p style="margin: 0 0 18px; font-family: 'Pixelify Sans', monospace; font-size: 26px; line-height: 32px; color: #8ff0c4">One signal found!</p>
<button onClick="{{ openIt }}" style="border: 0; width: 100%; background: #ffd400; color: #14202b; box-shadow: 0 -6px 0 #0b131a, 0 6px 0 #0b131a, -6px 0 0 #0b131a, 6px 0 0 #0b131a, inset 0 -6px 0 #b98300; min-height: 66px; font-family: 'Pixelify Sans', monospace; font-weight: 700; font-size: 28px">See who it is</button>
</div>
</sc-if>

<sc-if value="{{ open }}">
<div style="position: absolute; left: 67px; top: 112px; width: 256px; height: 264px">
<div style="position: absolute; left: 8px; top: 12px; width: 240px; height: 240px; background: #0a5148; box-shadow: inset 0 0 0 4px #49e0a0; animation: show .9s steps(6)"></div>
<div style="position: absolute; left: 0; top: 0; width: 256px; height: 248px">
<img src="{{ face }}" alt="" style="position: absolute; left: 8px; top: 8px; width: 240px; height: 240px; opacity: 0; filter: brightness(0) invert(48%) sepia(90%) saturate(2000%) hue-rotate(330deg); animation: ga 1s steps(6)">
<img src="{{ face }}" alt="" style="position: absolute; left: 8px; top: 8px; width: 240px; height: 240px; opacity: 0; filter: brightness(0) invert(70%) sepia(90%) saturate(900%) hue-rotate(120deg); animation: gb 1s steps(6)">
<div style="position: absolute; left: 8px; top: 8px; animation: show 1s steps(8)"><img src="{{ face }}" alt="Pixel portrait of {{ name }}" style="width: 240px; height: 240px; animation: {{ hop }}"></div>
</div>
<div aria-hidden="true" style="position: absolute; inset: 0; animation: lock .7s steps(9) .3s backwards">
<span style="position: absolute; left: 0; top: 0; width: 44px; height: 44px; box-sizing: border-box; border: solid #ffd400; border-width: 8px 0 0 8px"></span><span style="position: absolute; right: 0; top: 0; width: 44px; height: 44px; box-sizing: border-box; border: solid #ffd400; border-width: 8px 8px 0 0"></span><span style="position: absolute; left: 0; bottom: 0; width: 44px; height: 44px; box-sizing: border-box; border: solid #ffd400; border-width: 0 0 8px 8px"></span><span style="position: absolute; right: 0; bottom: 0; width: 44px; height: 44px; box-sizing: border-box; border: solid #ffd400; border-width: 0 8px 8px 0"></span>
</div>
</div>
<p style="position: absolute; left: 0; right: 0; top: 392px; margin: 0; text-align: center; animation: show 1s steps(8) .6s backwards"><span style="background: #ffd400; color: #14202b; padding: 5px 14px; font-family: 'Pixelify Sans', monospace; font-weight: 700; font-size: 22px">That's you!</span></p>
<div style="position: absolute; left: 24px; right: 24px; bottom: 18px; color: #14202b; background: #fdfefe; box-shadow: 0 -6px 0 #0b131a, 0 6px 0 #0b131a, -6px 0 0 #0b131a, 6px 0 0 #0b131a; padding: 18px 20px 16px; display: flex; flex-direction: column; gap: 11px; text-align: center; animation: up .6s steps(10) .9s backwards">
<sc-if value="{{ friend }}">
<h1 style="margin: 0; font-family: 'Pixelify Sans', monospace; font-weight: 700; font-size: 35px; line-height: 36px">Found you, {{ name }}!</h1>
<p style="margin: 0; font-size: 17px; line-height: 23px">We went looking for you because we really want you there. You're invited to see our grad project, <b>Fathom</b>!</p>
</sc-if>
<sc-if value="{{ doctor }}">
<h1 style="margin: 0; font-family: 'Pixelify Sans', monospace; font-weight: 700; font-size: 38px; line-height: 40px">There you are, {{ name }}!</h1>
<p style="margin: 0; font-size: 17px; line-height: 23px">We would be so happy to have you with us. You're invited to see our graduation project, <b>Fathom</b>.</p>
</sc-if>
<p style="margin: 0; display: flex; justify-content: space-between; gap: 8px; font-weight: 700; font-size: 16px; line-height: 22px"><span style="flex: 1; background: #d3f2dd; padding: 8px 0">Sun 27 Dec</span><span style="flex: 1; background: #d3f2dd; padding: 8px 0">10:30</span><span style="flex: 1; background: #d3f2dd; padding: 8px 0">Room 202</span></p>
<div style=""><p style="margin: 0 0 4px; text-align: center; font-size: 16px; line-height: 20px">Hosted by the five of us</p>
<div style="display: flex; justify-content: space-between"><img src="../assets/faces/abdulrahman.png" alt="AbdulRahman" style="width: 48px; height: 48px; background: #0a5148"><img src="../assets/faces/marwan.png" alt="Marwan" style="width: 48px; height: 48px; background: #0a5148"><img src="../assets/faces/emad.png" alt="Emad" style="width: 48px; height: 48px; background: #0a5148"><img src="../assets/faces/hussein.png" alt="Hussein" style="width: 48px; height: 48px; background: #0a5148"><img src="../assets/faces/ziad.png" alt="Ziad" style="width: 48px; height: 48px; background: #0a5148"></div></div>
<a href="https://calendar.google.com/calendar/render?action=TEMPLATE&amp;text=Fathom%20%E2%80%93%20Grad%20Project%201%20discussion&amp;dates=20261227T083000Z%2F20261227T093000Z&amp;ctz=Africa%2FCairo&amp;location=Room%20202%2C%20CS&amp;details=Come%20see%20our%20graduation%20project%2C%20Fathom%3A%20could%20it%20be%20shipped%20safely%3F%0A%0AHosted%20by%20Ziad%20Reda%2C%20Marwan%20Ehab%2C%20Omar%20Emad%2C%20AbdulRahman%20Farag%20and%20Abdalrahman%20Hussein." target="_blank" rel="noopener" onClick="{{ say }}" style="display: flex; align-items: center; justify-content: center; box-sizing: border-box; text-decoration: none; border: 0; background: {{ btn }}; box-shadow: inset 0 0 0 4px #14202b; min-height: 56px; font-family: 'Pixelify Sans', monospace; font-weight: 700; font-size: 26px; color: #14202b">{{ btnText }}</a>
</div>
<button onClick="{{ again }}" style="position: absolute; right: 12px; top: 4px; min-height: 44px; border: 0; background: #0b131a; color: #ffffff; padding: 0 14px; font-family: 'Pixelify Sans', monospace; font-size: 18px">Replay</button>
</sc-if>
</div>
`;

export const make = (Screen) => class extends Screen {
constructor(p) { super(p); this.state = { open: null, coming: false }; }
renderVals() {
const guest = this.props.guest, name = guest.replace(' ', '\u00a0'), open = this.state.open ?? false, coming = this.state.coming, doctor = guest.startsWith('Dr.');
return { name, face: this.props.face, open, closed: !open, doctor, friend: !doctor, dishTop: open ? 52 : 226,
btn: coming ? '#8fe0ac' : '#ffd400', btnText: coming ? (doctor ? 'Thank you! See you there' : 'Yes! See you there!') : (doctor ? "I'll be there" : "I'm coming!"),
hop: coming ? 'hop .7s steps(10)' : 'none',
openIt: () => this.setState({ open: true }), say: () => this.setState({ coming: true }), again: () => this.setState({ open: false, coming: false }) };
}
};
