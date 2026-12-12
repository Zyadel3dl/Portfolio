import { ArrowUpRight, Award, BookOpenCheck, ShieldCheck } from "lucide-react";
import Reveal from "./Reveal";

type TrainingItem = { title: string; provider: string; detail: string; href?: string; status?: string; halfRow?: boolean; icon: typeof Award | typeof BookOpenCheck | typeof ShieldCheck };

const training: TrainingItem[] = [
  {
    title: "FortiGate (NSE 4)",
    provider: "OneLab Training · Fortinet",
    detail: "NSE 4 · Currently studying",
    status: "In progress",
    icon: ShieldCheck,
  },
  {
    title: "AWS Academy Graduate - Machine Learning Foundations",
    provider: "AWS Academy · Issued Nov 29, 2026",
    detail: "20 hours · Completed",
    href: "/Certificates/AWS%20Academy/AWS%20Academy%20Graduate%20-%20Machine%20Learning%20Foundations.pdf",
    icon: Award,
  },
  {
    title: "Microsoft Certified Solutions Associate (MCSA) Course",
    provider: "OneLab Training · Issued Nov 15, 2026",
    detail: "120 hours · Course completed",
    href: "/Certificates/MCSA/MCSA%20Certificate.jpeg",
    icon: Award,
  },
  {
    title: "HCIA-Security V4.0 Course",
    provider: "Huawei ICT Academy · Issued Oct 3, 2026",
    detail: "Course completion only · Does not represent passing the Huawei certification exam",
    href: "/Certificates/Huawei/HCIA-Security%20V4.0%20Course.png",
    icon: Award,
  },
  {
    title: "Cisco Certified Network Associate (CCNA) Course",
    provider: "OneLab Training · Issued Apr 2026",
    detail: "120 hours · Course completed",
    href: "/Certificates/CCNA/%D8%B2%D9%8A%D8%A7%D8%AF%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D9%81%D8%AA%D8%A7%D8%AD%20%D8%A5%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%20Onelab%20Training.jpg",
    icon: Award,
  },
  {
    title: "Mobile Communication Networks",
    provider: "National Telecommunication Institute (NTI) · Jul-Sep 2025",
    detail: "60 hours · Score: 90% · Completed",
    href: "/Certificates/Mobile%20Communication%20Networks/Zyad%20Abdulftah%20Ibrahim%20Ibrahim.pdf",
    icon: Award,
  },
  {
    title: "React Web Developer Track",
    provider: "Digital Egypt Pioneers Program · Apr-Oct 2024",
    detail: "120 hours · Score: 96% · Completed",
    href: "/Certificates/React%20Web%20Developer%20Track/Zyad%20Abdulftah%20Ibrahim%20Ibrahim%20Al%20Adl.pdf",
    icon: BookOpenCheck,
    halfRow: true,
  },
  {
    title: "Introduction to Artificial Intelligence and Applications",
    provider: "Zewail City of Science and Technology · August 2023",
    detail: "50 hours · Training completed",
    href: "/Certificates/Zewail%20City%20of%20Science%20and%20Technology/photo_2026-12-12_20-59-43.jpg",
    icon: Award,
  },
  {
    title: "Business English Track",
    provider: "Berlitz Egypt · Digital Egypt Pioneers Program · Apr-Oct 2024",
    detail: "Business English training · Completed",
    href: "/Certificates/Business%20English%20Track/Ziad%20Abdel%20Fattah%20Ibrahim.pdf",
    icon: BookOpenCheck,
    halfRow: true,
  },
];

export default function Certificates() {
  return (
    <Reveal>
      <section id="certificates" className="bg-slate-900 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-center font-mono text-xs uppercase tracking-[.2em] text-cyan-400">Learning & development</p>
          <h2 className="mb-4 text-center text-4xl font-bold text-white md:text-5xl">Training & certificates</h2>
          <p className="mx-auto mb-12 max-w-2xl text-center leading-relaxed text-slate-400">Completed courses and current professional learning.</p>

          <div className="grid items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-6">
            {training.map((item) => {
              const isHalfRow = item.halfRow;
              const Icon = item.icon;
              const cardClassName = `group flex h-full min-h-64 flex-col rounded-2xl border border-slate-800 bg-slate-950 p-6 transition duration-200 hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400 ${isHalfRow ? "xl:col-span-3 xl:min-h-56 xl:flex-row xl:items-center xl:gap-5" : "xl:col-span-2"}`;
              const content = (
                <>
                  <div className={`flex min-w-0 flex-1 flex-col ${isHalfRow ? "xl:flex-row xl:items-center xl:gap-4" : ""}`}>
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-cyan-400/20 bg-cyan-400/5 text-cyan-300 transition group-hover:border-cyan-400/40 group-hover:bg-cyan-400/10"><Icon size={21} strokeWidth={1.8} /></span>
                    <span className={`mt-5 block min-w-0 ${isHalfRow ? "xl:mt-0 xl:flex-1" : ""}`}>
                      <span className="block font-semibold leading-snug text-white">{item.title}</span>
                      <span className="mt-2 block text-sm leading-relaxed text-cyan-300">{item.provider}</span>
                      <span className="mt-3 block text-sm leading-relaxed text-slate-400">{item.detail}</span>
                    </span>
                  </div>
                  <span className={`mt-auto flex items-center justify-between gap-3 border-t border-slate-800 pt-5 ${isHalfRow ? "xl:mt-0 xl:w-60 xl:shrink-0 xl:border-l xl:border-t-0 xl:pl-5 xl:pt-0" : ""}`}>
                    <span className="text-xs text-slate-500">{item.href ? "Certificate" : "Current training"}</span>
                    {item.href ? (
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-300">
                        View certificate <ArrowUpRight size={16} />
                      </span>
                    ) : (
                      <span className="rounded-full border border-amber-400/25 bg-amber-400/5 px-3 py-1 text-xs font-medium text-amber-200">{item.status}</span>
                    )}
                  </span>
                </>
              );

              return item.href ? (
                <a key={item.title} href={item.href} target="_blank" rel="noopener noreferrer" className={cardClassName}>
                  {content}
                </a>
              ) : (
                <article key={item.title} className={cardClassName}>
                  {content}
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </Reveal>
  );
}



