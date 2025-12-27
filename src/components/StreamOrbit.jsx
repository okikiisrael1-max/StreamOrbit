/*
  StreamOrbit React component (Tailwind CSS)
  - Single-file landing page component
  - Requires Tailwind CSS configured in your project
  - Optional: lucide-react for icons (imported below). If not available, remove icon imports.

  Usage: Import and render <StreamOrbit /> in your app.
*/

import React, { useState } from 'react';
import { Mail, Menu } from 'lucide-react';
import logo from '../assets/logo.jpg'

export default function StreamOrbit() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState({});
  const [form, setForm] = useState({ name: '', email: '', platform: 'Twitch', message: '' });

  function toggleFaq(i) {
    setFaqOpen(p => ({ ...p, [i]: !p[i] }));
  }


    const [result, setResult] = React.useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "4ae3b97a-5790-41a7-93d6-4440ff49e6f0");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };


  return (
    <div className="min-h-screen bg-linear-to-b from-[#061225] to-[#07182a] text-slate-100 antialiased">
      {/* Header */}
      <header className="sticky top-0 backdrop-blur bg-white/3 border-b border-white/5 z-40">
        <div className="max-w-[1100px] mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-lg bg-linear-to-br from-[#7c3aed] to-[#4f46e5] flex items-center justify-center font-extrabold overflow-hidden"><img src={logo} alt="" /></div>
            <div>
              <div className="font-extrabold">StreamOrbit</div>
              <div className="text-sm text-slate-400">Grow your stream, safely.</div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <a href="#services" className="text-slate-200 hover:text-white">Services</a>
            <a href="#process" className="text-slate-200 hover:text-white">How it Works</a>
            <a href="#pricing" className="text-slate-200 hover:text-white">Pricing</a>
            <a href="#faqs" className="text-slate-200 hover:text-white">FAQ</a>
            <a href="#contact" className="ml-2 inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-lg font-semibold">Get Started</a>
          </nav>

          <button className="md:hidden p-2 rounded-md" onClick={() => setMobileNavOpen(v => !v)} aria-label="Toggle menu">
            <Menu size={20} />
          </button>
        </div>

        {mobileNavOpen && (
          <div className="md:hidden border-t border-white/5 bg-white/2">
            <div className="px-6 py-4 flex flex-col gap-3">
              <a href="#services" className="text-slate-200">Services</a>
              <a href="#process" className="text-slate-200">How it Works</a>
              <a href="#pricing" className="text-slate-200">Pricing</a>
              <a href="#faqs" className="text-slate-200">FAQ</a>
              <a href="#contact" className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-lg font-semibold">Get Started</a>
            </div>
          </div>
        )}
      </header>

      <main className="max-w-[1100px] mx-auto px-6 py-10">
        {/* Hero */}
        <section className="grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <div className="inline-block text-violet-400 font-semibold mb-3">Trusted by streamers • Safe • Organic</div>
            <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight">Grow Your Stream With Confidence. Build Your Brand With Power.</h1>
            <p className="mt-4 text-slate-400">StreamOrbit helps streamers of all sizes increase discoverability, create professional branding, and convert viewers into loyal fans — without bots, shortcuts, or account risk.</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#contact" className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-lg font-semibold">Start Your Growth</a>
              <a href="#services" className="inline-flex items-center gap-2 border border-white/6 text-slate-100 px-4 py-2 rounded-lg">Explore Services</a>
            </div>

            <div className="mt-6 flex gap-4">
              <div className="bg-white/3 p-3 rounded-lg border border-white/5">
                <div className="text-xl font-bold">100+</div>
                <div className="text-sm text-slate-400">Channels helped</div>
              </div>
              <div className="bg-white/3 p-3 rounded-lg border border-white/5">
                <div className="text-xl font-bold">+75%</div>
                <div className="text-sm text-slate-400">Avg. viewer increase*</div>
              </div>
              <div className="bg-white/3 p-3 rounded-lg border border-white/5">
                <div className="text-xl font-bold">24/7</div>
                <div className="text-sm text-slate-400">Support</div>
              </div>
            </div>

            <p className="mt-3 text-sm text-slate-500">*Results vary by channel. We never use bots or fake accounts. Metrics shown are illustrative.</p>
          </div>

          <aside className="bg-white/3 p-6 rounded-2xl border border-white/5">
            <h3 className="text-lg font-semibold">Quick Start</h3>
            <p className="mt-2 text-slate-400">Pick a service, tell us about your channel, and we'll propose a growth plan with timelines and deliverables.</p>

            <div className="mt-4">
              <div className="text-sm font-semibold">Popular services:</div>
              <ul className="text-slate-400 mt-2 space-y-1 pl-4 list-disc">
                <li>Channel Growth & Campaigns</li>
                <li>Branding & Graphics</li>
                <li>Custom Stream Website</li>
              </ul>
            </div>

            <div className="mt-5 flex gap-2">
              <a href="#contact" className="flex-1 inline-flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-lg font-semibold">Book Free Consult</a>
              <a href="#pricing" className="px-4 py-2 rounded-lg border border-white/6">See Pricing</a>
            </div>
          </aside>
        </section>

        {/* Who we are */}
        <section className="mt-10">
          <div className="bg-white/3 p-6 rounded-2xl border border-white/5">
            <h2 className="text-2xl font-bold">Who We Are — and Why We Exist</h2>
            <p className="mt-3 text-slate-400">We are a team of designers, strategists, analysts, and former streamers who know the platform dynamics and community expectations on Twitch, YouTube, and Kick. Our mission is to remove the guesswork and give streamers a clear, safe path to sustainable growth.</p>

            <div className="mt-4 grid sm:grid-cols-3 gap-4">
              <div>
                <h4 className="font-semibold">Transparent strategies</h4>
                <p className="text-slate-400 text-sm mt-1">You know what we do and why.</p>
              </div>
              <div>
                <h4 className="font-semibold">Safe & compliant</h4>
                <p className="text-slate-400 text-sm mt-1">We protect your account and your reputation.</p>
              </div>
              <div>
                <h4 className="font-semibold">Long-term results</h4>
                <p className="text-slate-400 text-sm mt-1">Viewers that convert into community.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="mt-10">
          <h2 className="text-2xl font-bold">Services — Everything Streamers Need</h2>
          <p className="text-slate-400 mt-2">We bundle tools and expertise so you don't have to hire multiple vendors.</p>

          <div className="mt-6 grid md:grid-cols-3 gap-6">
            <div className="bg-white/3 p-5 rounded-xl border border-white/5">
              <h3 className="font-semibold">Stream Growth & Campaigns</h3>
              <p className="text-slate-400 mt-2">Targeted campaigns that put your channel in front of viewers who are most likely to enjoy your content. We use organic discovery, community outreach, and partnership approaches to drive sustainable viewership.</p>
              <ul className="text-slate-400 mt-3 pl-4 list-disc space-y-1 text-sm">
                <li>Audience targeting & outreach</li>
                <li>Discoverability improvements</li>
                <li>Event & raid coordination</li>
              </ul>
            </div>

            <div className="bg-white/3 p-5 rounded-xl border border-white/5">
              <h3 className="font-semibold">Graphics & Branding</h3>
              <p className="text-slate-400 mt-2">Custom logos, overlays, panels, emotes and animated stingers that match your voice and aesthetic. We design packages that are sponsor-ready.</p>
              <ul className="text-slate-400 mt-3 pl-4 list-disc space-y-1 text-sm">
                <li>Logo & channel kit</li>
                <li>Animated overlays</li>
                <li>Emotes & badges</li>
              </ul>
            </div>

            <div className="bg-white/3 p-5 rounded-xl border border-white/5">
              <h3 className="font-semibold">Custom Website & Portfolio</h3>
              <p className="text-slate-400 mt-2">One-page or multi-page websites to show schedule, VODs, sponsorships, and your story — ideal for converting sponsors and organizing your brand.</p>
              <ul className="text-slate-400 mt-3 pl-4 list-disc space-y-1 text-sm">
                <li>SEO basics</li>
                <li>Responsive layout</li>
                <li>Embedded clips & socials</li>
              </ul>
            </div>
          </div>

          <div className="mt-6 grid md:grid-cols-3 gap-6">
            <div className="bg-white/3 p-5 rounded-xl border border-white/5">
              <h3 className="font-semibold">Channel Optimization</h3>
              <p className="text-slate-400 mt-2">Full audit and actionable plan to improve your titles, tags, thumbnails, streaming schedule and retention.</p>
            </div>

            <div className="bg-white/3 p-5 rounded-xl border border-white/5">
              <h3 className="font-semibold">Consulting & Growth Coaching</h3>
              <p className="text-slate-400 mt-2">Weekly or monthly coaching sessions to align your content, community, and monetization strategy with realistic milestones.</p>
            </div>

            <div className="bg-white/3 p-5 rounded-xl border border-white/5">
              <h3 className="font-semibold">Sponsor & Partner Prep</h3>
              <p className="text-slate-400 mt-2">We help prepare you for sponsorships: media kit, rate card, sponsor pitch templates and outreach assistance.</p>
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="process" className="mt-10">
          <h2 className="text-2xl font-bold">How It Works — Full Transparency</h2>
          <p className="text-slate-400 mt-2">We follow a clear multi-step process so you always know what to expect. Below is our standard workflow for most services.</p>

          <div className="mt-5 bg-white/3 p-6 rounded-2xl border border-white/5 space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center font-semibold">1</div>
              <div>
                <div className="font-semibold">Discovery Call</div>
                <div className="text-slate-400 text-sm mt-1">We start with a 20–30 minute call to learn about your goals, audience, and technical setup. We ask for channel access where necessary (OAUTH read-only or share screenshots — we never ask for passwords).</div>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center font-semibold">2</div>
              <div>
                <div className="font-semibold">Proposal & Plan</div>
                <div className="text-slate-400 text-sm mt-1">You receive a written plan with clear deliverables, timeline, and pricing. This includes campaign goals, KPIs, and content recommendations.</div>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center font-semibold">3</div>
              <div>
                <div className="font-semibold">Execution</div>
                <div className="text-slate-400 text-sm mt-1">Our team implements the plan — design, optimization, outreach, or website development. We keep you updated with progress reports and preview designs for approval.</div>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center font-semibold">4</div>
              <div>
                <div className="font-semibold">Review & Iterate</div>
                <div className="text-slate-400 text-sm mt-1">We collect data from the campaign and make adjustments each week. We offer two rounds of revisions for designs and clear checkpoints for growth milestones.</div>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center font-semibold">5</div>
              <div>
                <div className="font-semibold">Delivery & Ongoing Support</div>
                <div className="text-slate-400 text-sm mt-1">Final deliverables are handed off, and we offer ongoing support packages if you want continued growth management.</div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="mt-10">
          <h2 className="text-2xl font-bold">Pricing — Simple & Transparent</h2>
          <p className="text-slate-400 mt-2">We offer a la carte services and bundled packages. Below are example starter packages — custom quotes available after discovery.</p>

          <div className="mt-6 grid md:grid-cols-3 gap-6">
            <div className="bg-white/3 p-5 rounded-xl border border-white/5">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">Starter</h3>
                  <div className="text-sm text-slate-400">Perfect for new streamers</div>
                </div>
                <div className="text-2xl font-bold">$199</div>
              </div>
              <p className="text-slate-400 mt-3">Includes a graphics starter kit, channel audit, and a 1-hour coaching call.</p>
              <ul className="text-slate-400 mt-3 pl-4 list-disc space-y-1 text-sm">
                <li>Logo + overlay</li>
                <li>Channel audit + 1 action plan</li>
                <li>1-hour coaching</li>
              </ul>
              <div className="mt-4"><a href="#contact" className="inline-flex items-center justify-center w-full bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-lg font-semibold">Choose Starter</a></div>
            </div>

            <div className="bg-white/3 p-5 rounded-xl border border-white/5">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">Pro</h3>
                  <div className="text-sm text-slate-400">For growing channels</div>
                </div>
                <div className="text-2xl font-bold">$599</div>
              </div>
              <p className="text-slate-400 mt-3">Everything in Starter plus a month of managed growth and a sponsor-ready website template.</p>
              <ul className="text-slate-400 mt-3 pl-4 list-disc space-y-1 text-sm">
                <li>Managed growth campaign (30 days)</li>
                <li>Full graphics package</li>
                <li>One-page website</li>
              </ul>
              <div className="mt-4"><a href="#contact" className="inline-flex items-center justify-center w-full bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-lg font-semibold">Choose Pro</a></div>
            </div>

            <div className="bg-white/3 p-5 rounded-xl border border-white/5">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">Brand</h3>
                  <div className="text-sm text-slate-400">For streamers ready to monetize</div>
                </div>
                <div className="text-2xl font-bold">Custom</div>
              </div>
              <p className="text-slate-400 mt-3">Custom branding, long-term growth strategy, sponsor outreach and a multi-page website. Pricing by quote.</p>
              <div className="mt-4"><a href="#contact" className="inline-flex items-center justify-center w-full bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-lg font-semibold">Request Quote</a></div>
            </div>
          </div>

          <p className="text-slate-400 mt-4 text-sm">All pricing shown are example starters. Final prices may vary based on scope. We offer payment plans for qualifying clients.</p>
        </section>

        {/* Testimonials */}
        <section className="mt-10">
          <h2 className="text-2xl font-bold">What Streamers Say</h2>
          <div className="mt-4 grid md:grid-cols-3 gap-4">
            <blockquote className="bg-white/3 p-5 rounded-xl border border-white/5">
              <div className="font-semibold">JayStreamz</div>
              <p className="text-slate-400 mt-2">“I went from 20 to 200 consistent viewers in three months — StreamOrbit's growth strategy worked exactly as promised.”</p>
            </blockquote>

            <blockquote className="bg-white/3 p-5 rounded-xl border border-white/5">
              <div className="font-semibold">LunaVibe</div>
              <p className="text-slate-400 mt-2">“The branding package made my channel look professional overnight. Sponsors started reaching out.”</p>
            </blockquote>

            <blockquote className="bg-white/3 p-5 rounded-xl border border-white/5">
              <div className="font-semibold">DrakoTV</div>
              <p className="text-slate-400 mt-2">“Their website design turned my stream into a brand and made me easy to pitch to sponsors.”</p>
            </blockquote>
          </div>
        </section>

        {/* FAQ */}
        <section id="faqs" className="mt-10">
          <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>
          <div className="mt-4 grid gap-3">
            {["Are your viewers real?","How fast will I see results?","Will you need my password?"].map((q, i) => (
              <div key={i} className="bg-white/3 p-4 rounded-xl border border-white/5">
                <button onClick={() => toggleFaq(i)} className="w-full text-left flex items-center justify-between">
                  <div className="font-semibold">{q}</div>
                  <div className="text-slate-400">{faqOpen[i] ? '-' : '+'}</div>
                </button>
                {faqOpen[i] && (
                  <div className="text-slate-400 mt-3 text-sm">
                    {i === 0 && 'Yes. We use organic strategies, outreach and discoverability improvements — never bots or fake traffic.'}
                    {i === 1 && 'Most clients see improvements in 1–3 weeks. Growth speed depends on platform, content type, and consistency.'}
                    {i === 2 && 'No. We never ask for passwords. We may request limited read-only access tokens or ask you to connect via official platform OAuth when needed.'}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mt-10">
          <h2 className="text-2xl font-bold">Get Started — Free Consultation</h2>

          <div className="mt-4 grid lg:grid-cols-2 gap-6">
            <form onSubmit={handleSubmit} className="bg-white/3 p-6 rounded-2xl border border-white/5">
              <label className="block text-sm text-slate-300">Full name
                <input name='name' value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="mt-2 w-full bg-transparent border border-white/6 rounded-md px-3 py-2 placeholder:text-slate-500" placeholder="Jane Doe" />
              </label>

              <label className="block text-sm text-slate-300 mt-4">Email
                <input value={form.email} name='email' onChange={e => setForm(f => ({ ...f, email: e.target.value }))} className="mt-2 w-full bg-transparent border border-white/6 rounded-md px-3 py-2 placeholder:text-slate-500" placeholder="you@domain.com" />
              </label>

              <label className="block text-sm text-slate-300 mt-4">Platform
                <select value={form.platform} name='platform' onChange={e => setForm(f => ({ ...f, platform: e.target.value }))} className="mt-2 w-full bg-transparent border border-white/6 rounded-md px-3 py-2">
                  <option>Twitch</option>
                  <option>YouTube</option>
                  <option>Kick</option>
                  <option>Other</option>
                </select>
              </label>

              <label className="block text-sm text-slate-300 mt-4">Tell us briefly about your goals
                <textarea name='message' value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} className="mt-2 w-full bg-transparent border border-white/6 rounded-md px-3 py-2 h-32 placeholder:text-slate-500" placeholder="I want to reach 500 viewers average in 6 months..." />
              </label>

              <div className="mt-4 flex gap-3">
                <button className="flex-1 bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-lg font-semibold" type="submit">Request Consultation</button>
                <button type="button" onClick={() => setForm({ name: '', email: '', platform: 'Twitch', message: '' })} className="px-4 py-2 rounded-lg border border-white/6">Clear</button>
                
              </div><span>{result}</span>

              <p className="text-sm text-slate-500 mt-3">We respect your privacy. We will only contact you regarding your request.</p>
            </form>

            <aside className="bg-white/3 p-6 rounded-2xl border border-white/5">
              <h3 className="text-lg font-semibold">Safety & Transparency</h3>
              <p className="text-slate-400 mt-2">We never use fake accounts or bots. We provide weekly reports, clearly defined deliverables, and honest timelines.</p>

              <h4 className="mt-4 font-semibold">What we will ask for:</h4>
              <ul className="text-slate-400 mt-2 list-disc pl-5 text-sm">
                <li>Channel links</li>
                <li>OAUTH read-only access (if needed)</li>
                <li>Brand preferences & assets</li>
              </ul>
            </aside>
          </div>
        </section>

        {/* Small print */}
        <section className="mt-10">
          <div className="bg-white/3 p-4 rounded-xl border border-white/5">
            <h4 className="font-semibold">Important</h4>
            <p className="text-slate-400 text-sm mt-1">We prioritize compliance with platform policies. While we aim to provide measurable growth, we cannot guarantee specific numeric results — growth depends on content quality, consistency, and audience fit.</p>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-12 pb-20">
          <div className="flex flex-col lg:flex-row items-start justify-between gap-6">
            <div className="max-w-xl">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-lg bg-linear-to-br from-[#7c3aed] to-[#4f46e5] flex items-center justify-center font-extrabold overflow-hidden"><img src={logo} alt="" /></div>
                <div>
                  <div className="font-extrabold">StreamOrbit</div>
                  <div className="text-sm text-slate-400">Grow your stream, safely.</div>
                </div>
              </div>

              <p className="text-slate-400 mt-4">Contact us: <a className="text-violet-300 underline" href="mailto:streamOrbit247@gmail.com">streamOrbit247@gmail.com</a></p>
              <div className="text-sm text-slate-500 mt-3">© 2025 StreamOrbit. All rights reserved.</div>
            </div>

            <div className="flex gap-12">
              <div>
                <div className="font-semibold">Resources</div>
                <div className="text-slate-400 mt-2 text-sm">Blog • Portfolio • Terms • Privacy</div>
              </div>

              <div>
                <div className="font-semibold">Follow</div>
                <div className="text-slate-400 mt-2 text-sm">Twitter • Discord • Instagram • YouTube</div>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
