import { motion } from 'framer-motion'
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-900 via-slate-900 to-indigo-900 text-white overflow-hidden">
      {/* Background blur overlay */}
      <div className="absolute inset-0 backdrop-blur-3xl bg-white/5 z-0" />

      {/* HERO SECTION */}
      <section className="relative z-10 flex flex-col items-center justify-center h-screen text-center px-6">
        <motion.h1 initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:1}} className="text-5xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-indigo-400">
          Dolgozz kevesebbet, automatizálj többet.
        </motion.h1>
        <p className="max-w-2xl text-lg md:text-xl text-slate-200 mb-8">
          Automatizáld vállalkozásod folyamatait modern n8n és AI megoldásokkal – Google, Slack és Gmail integrációk egyetlen rendszerben.
        </p>
        <Button size="lg" className="bg-white/10 hover:bg-white/20 backdrop-blur-xl border border-white/30 rounded-full px-8 py-6 text-lg">⚡ Kezdjük el</Button>
      </section>

      {/* FEATURE CARDS */}
      <section className="relative z-10 py-24 px-8 grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {[
          {icon:"📄", title:"Google Forms + Sheets", text:"Az ügyféladatokat automatikusan rendszerezi és menti táblázatba."},
          {icon:"💬", title:"Gmail + Slack", text:"Azonnali értesítések és válaszüzenetek új ügyfeleknél."},
          {icon:"📇", title:"Google Contacts", text:"Új ügyfelek automatikus felvétele a kontaktlistába."}
        ].map((f,i)=>(
          <motion.div key={i} whileHover={{scale:1.05}} className="rounded-3xl bg-white/10 border border-white/20 backdrop-blur-2xl shadow-lg p-8 text-center">
            <div className="text-5xl mb-4">{f.icon}</div>
            <h3 className="text-2xl font-semibold mb-2 text-sky-300">{f.title}</h3>
            <p className="text-slate-300">{f.text}</p>
          </motion.div>
        ))}
      </section>

      {/* PRICING SECTION */}
      <section className="relative z-10 py-24 px-8 bg-white/5 backdrop-blur-2xl border-t border-white/10">
        <h2 className="text-center text-4xl font-bold mb-12 bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-indigo-400">Árak és csomagok</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {plan:"Basic", price:"19 900 Ft", features:["1 workflow (űrlap → e-mail)"]},
            {plan:"Pro", price:"39 900 Ft", features:["+ Slack és Contacts integráció"]},
            {plan:"Premium", price:"69 900 Ft", features:["Teljes branding és karbantartás"]}
          ].map((p,i)=>(
            <Card key={i} className="bg-white/10 border border-white/20 backdrop-blur-2xl text-center text-white rounded-3xl">
              <CardContent className="p-8">
                <h3 className="text-3xl font-semibold mb-4 text-sky-300">{p.plan}</h3>
                <p className="text-4xl font-bold mb-4">{p.price}</p>
                <ul className="mb-6 text-slate-300">
                  {p.features.map((f,j)=>(<li key={j}>• {f}</li>))}
                </ul>
                <Button className="bg-white/10 hover:bg-white/20 border border-white/30 backdrop-blur-xl rounded-full">Megrendelem</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CONTACT SECTION */}
      <footer className="relative z-10 py-12 text-center text-slate-400 border-t border-white/10">
        <p>© 2025 whoisautomations • Made by whoisnrb ✦</p>
        <p className="mt-2">📧 torok.norbi@gmail.com • 💬 Messenger • 🔗 LinkedIn</p>
      </footer>
    </div>
  )
}