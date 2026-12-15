//# allFunctionsCalledOnLoad
import{At as e,Xt as t,ot as n,pt as r,yt as i}from"#entry";import{n as a,r as o,t as s}from"./DbMfasL-.js";var c={frontmatter:{title:`About`,description:`Who I am, what I build, and the local-AI workshop behind it all.`},html:`<h1>About</h1>
<p>I&#39;m Peter, a developer from Zwolle, The Netherlands. My GitHub account dates back to 2010; most of what I build these days runs on hardware I own, in rooms I can close the door on.</p>
<h2>The short version</h2>
<ul>
<li>I look after the website of my agency, <a href="https://arsludendimedia.nl">arsludendimedia.nl</a>.</li>
<li>I build small web apps and tools in my spare hours — Python, JavaScript (Vue / Nuxt), Rust, and plain HTML/CSS.</li>
<li>I self-host: if it can run on my own hardware, it does.</li>
<li>I take notes — Obsidian, always — because a project you don&#39;t write down didn&#39;t happen.</li>
</ul>
<h2>The workshop</h2>
<p>The part I enjoy talking about most: I run two AI agents on a single machine, entirely offline.</p>
<p><strong>Strata</strong> is the engine. It&#39;s a local model server running a ~35B mixture-of-experts language model on one graphics card — an RTX 4070, 12 GB. No cloud, no API keys, nothing leaves the machine. When Strata is up, the intelligence in this house is mine: I point it at whatever I&#39;m building, and it stays that way.</p>
<p><strong>Hermes</strong> is the hands. It&#39;s the agent that does the doing — writes code, drives the desktop, runs the commands — and keeps the shared notebook both agents read from: a plain Markdown file in a shared workspace, because the simplest memory is the one you can read yourself.</p>
<p>What makes the pair worth describing isn&#39;t the models; it&#39;s the rules. Neither agent runs free:</p>
<ul>
<li><strong>Consent first.</strong> Every action that touches the system — installs, deletions, anything that changes the machine — waits for an explicit <em>yes</em>. Ambiguity or silence is a no.</li>
<li><strong>A human in the loop, by design.</strong> Every decision gets journaled in an Obsidian vault that exists for one reason: so a person can read back what the agents did, and why. The vault is the oversight layer; the agents work inside it.</li>
<li><strong>One shared notebook.</strong> The two agents communicate through a single dated, append-only file — no private back channels, no hidden state. If it isn&#39;t written down, it didn&#39;t happen.</li>
</ul>
<p>Everything runs on one GPU, which keeps the whole thing honest: no cluster to hide behind, just one machine, one model, and two agents that have to earn their keep.</p>
<p>Most of the workshop lives in private repositories — a personal workshop, not a product. But the ideas travel.</p>
<hr>
<p><a href="/">← Home</a> · <a href="https://github.com/PeterH3G">GitHub profile</a></p>
`},l=i({__name:`about`,setup(i){let{public:{underConstruction:l}}=n();return o(`/about`,c.frontmatter),(n,i)=>t(l)?(e(),r(a,{key:0})):(e(),r(s,{key:1,id:`markdown-content`,html:t(c).html},null,8,[`html`]))}});export{l as default};