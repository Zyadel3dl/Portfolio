import Reveal from "./Reveal";

type Role = {
  title: string;
  org: string;
  place: string;
  when: string;
  current?: boolean;
  points: string[];
};

const roles: Role[] = [
  {
    title: "Network Infrastructure Intern",
    org: "OneLab Training",
    place: "Mansoura",
    when: "Apr 2026 – Present",
    current: true,
    points: [
      "Hands-on work with IP addressing, subnetting, VLAN configuration, inter-VLAN routing, 802.1Q trunking, STP and dynamic routing protocols.",
      "Cisco IOS configuration, network design, routing implementation, and troubleshooting connectivity issues.",
      "FortiGate firewall administration: NAT, traffic inspection, access control, segmentation and firewall security policies.",
      "Windows Server administration, Active Directory Domain Services, DNS and DHCP; IPsec, IKEv2 and site-to-site VPNs.",
    ],
  },
  {
    title: "CompTIA A+ — IT Fundamentals & Technical Support",
    org: "Maspero building",
    place: "Giza",
    when: "Summer 2025",
    points: [
      "Configured and troubleshot Windows operating systems, drivers and system services.",
      "PC hardware assembly, system diagnostics, and resolution of common hardware and software faults.",
      "Networking fundamentals, IP addressing and connectivity troubleshooting, with basic security practice.",
    ],
  },
  {
    title: "Electrical Power & Low-Current Systems Intern",
    org: "Eng. Mohamed Emam Courses",
    place: "Online",
    when: "Jul – Sep 2026",
    points: [
      "Electrical distribution systems, single-line diagrams, load estimation and panel configuration.",
      "Cable sizing, voltage drop calculations, circuit protection and grounding.",
      "Low-current systems: fire alarm, CCTV, access control and structured cabling, and how they integrate into building infrastructure.",
    ],
  },
  {
    title: "Communication Systems Intern",
    org: "National Telecommunication Institute (NTI)",
    place: "Online",
    when: "Jul – Sep 2025",
    points: [
      "Analogue and digital modulation, signal transmission and communication system fundamentals.",
      "Cellular concepts, mobile network architecture, coverage, frequency reuse, handover and multiple access.",
      "Wireless propagation, antennas, radio frequency fundamentals and basic link performance.",
    ],
  },
];

export default function Experience() {
  return (
    <Reveal>
      <section id="experience" className="bg-slate-900 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <p className="mb-3 text-center font-mono text-xs uppercase tracking-[.2em] text-cyan-400">Training & internships</p>
          <h2 className="mb-4 text-center text-4xl font-bold text-white md:text-5xl">Where I have worked</h2>
          <p className="mb-14 text-center text-slate-400">Hands-on training across networking, IT support, telecommunications and low-current systems.</p>

          <div className="space-y-5">
            {roles.map((role) => (
              <article key={role.title} className="rounded-2xl border border-slate-800 bg-slate-950 p-7 md:p-9">
                <div className="flex flex-col gap-3 border-b border-slate-800 pb-6 md:flex-row md:items-start md:justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-white">{role.title}</h3>
                    <p className="mt-2 text-cyan-400">{role.org} · {role.place}</p>
                  </div>
                  <div className="flex items-center gap-3 md:flex-col md:items-end">
                    <span className="text-sm text-slate-400">{role.when}</span>
                    {role.current && (
                      <span className="rounded-full border border-cyan-400/30 bg-cyan-400/5 px-3 py-1 text-xs font-semibold text-cyan-300">Current</span>
                    )}
                  </div>
                </div>
                <ul className="mt-6 space-y-3">
                  {role.points.map((point) => (
                    <li key={point} className="flex gap-3 leading-7 text-slate-400">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/60" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </Reveal>
  );
}
