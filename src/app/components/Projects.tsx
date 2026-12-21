import { ArrowUpRight, ExternalLink, Network, Shield } from "lucide-react";
import Reveal from "./Reveal";

type PortfolioItem = {
  title: string;
  stage: string;
  description: string;
  tags: string[];
  icon: typeof Network;
  link?: string;
  image?: string;
};

const graduationProject: PortfolioItem = {
  title: "Secure & Highly Available Campus Network",
  stage: "Graduation project · In progress",
  description: "Building a four-college campus network in GNS3: eight staff and student VLANs, OSPF routing between two IOSv routers, and two FortiGate firewalls with zone-based policies and NAT. Routing, trunking and failover behaviour verified; centralized NOC monitoring and the Active Directory stage are next.",
  tags: ["GNS3", "OSPF", "FortiGate", "VLANs", "IP SLA"],
  icon: Network,
  link: "https://github.com/Zyadel3dl/campus-network-noc",
  image: "/Projects/campus-network.jpg",
};

const labs: PortfolioItem[] = [
  {
    title: "Intent-Driven Network Automation",
    stage: "Network automation project · Completed",
    description: "One YAML intent file generates the configuration for two IOSv routers and a switch, and a Netmiko script pushes it over SSH. Eight pytest cases then run against the live GNS3 lab and prove the result: OSPF adjacency, VLAN table, default route, and a negative test showing the ACL really blocks user-to-server traffic rather than just sitting in the config. The internet path runs through a FortiGate with NAT. Rendered configs are validated in CI on every push.",
    tags: ["Python", "Netmiko", "Jinja2", "pytest", "GitHub Actions", "GNS3", "OSPF"],
    icon: Network,
    link: "https://github.com/Zyadel3dl/netautolab",
    image: "/Projects/NetAutoLab/topology.png",
  },
  {
    title: "Secure Enterprise Network with FortiGate",
    stage: "Network security lab · Completed",
    description: "Built a segmented GNS3 network with FortiGate inter-VLAN routing, DHCP, NAT, and logged least-privilege firewall policies. Verified connectivity and demonstrated policy enforcement by blocking user-to-server ICMP traffic.",
    tags: ["FortiGate", "GNS3", "VLANs", "Firewall", "NAT", "DHCP"],
    icon: Shield,
    link: "https://github.com/Zyadel3dl/network-security-labs",
    image: "/Projects/FortiGate/topology.png",
  },
  {
    title: "Site-to-Site IPsec VPN Lab",
    stage: "Network security lab · Completed",
    description: "Built and verified a route-based IKEv2 IPsec VPN between two FortiGate firewalls through an IOSv ISP router, with bidirectional connectivity between the LANs.",
    tags: ["FortiGate", "IPsec", "IKEv2", "GNS3", "VPN"],
    icon: Network,
    link: "https://github.com/Zyadel3dl/ipsec-vpn",
    image: "/Projects/IPsecVPN/topology.png",
  },
  {
    title: "Dual-ISP SD-WAN with Failover",
    stage: "Network security lab · Completed",
    description: "Built a FortiGate SD-WAN zone over two ISP uplinks with a ping health check to 8.8.8.8 and 1.1.1.1, so traffic fails over to the second ISP when the first loses its path and moves back when it recovers. The failure is injected behind the ISP, so only the health check can detect it; verified with health-check, session and ping evidence.",
    tags: ["FortiGate", "SD-WAN", "Health Check", "Failover", "GNS3"],
    icon: Network,
    link: "https://github.com/Zyadel3dl/sdwan-dual-isp",
    image: "/Projects/SDWAN/topology.png",
  },
];

const tools: PortfolioItem[] = [
  {
    title: "SNMP Telemetry Collection and Dashboarding",
    stage: "Network telemetry project · Completed",
    description: "Polls three IOSv devices over SNMP v2c once a minute, converts raw octet counters into bit rates and interface utilisation with 32/64-bit counter wrap and reboot handling, stores every sample in a single SQLite file, and evaluates YAML threshold rules so each breach raises one alert instead of one per poll. Renders a self-contained HTML dashboard with inline SVG charts that opens with no server. 66 offline tests and CI on every push.",
    tags: ["Python", "SNMP", "SQLite", "PyYAML", "pytest", "GitHub Actions"],
    icon: Network,
    link: "https://github.com/Zyadel3dl/nettelemetry",
  },
  {
    title: "Automated Cisco Configuration Auditing",
    stage: "Network security automation project · Completed",
    description: "Parses Cisco IOS running-configs into blocks and runs ten security checks: reversible passwords, Telnet, weak SSH keys, default SNMP communities, missing logging and NTP, open VTY lines, undocumented interfaces, and privilege-15 accounts nobody can account for. Produces a severity-ranked terminal summary and a self-contained HTML report. Standard library only, 134 tests on Ubuntu and Windows across Python 3.11 and 3.14, plus ruff in CI.",
    tags: ["Python", "YAML", "HTML report", "pytest", "ruff", "GitHub Actions"],
    icon: Shield,
    link: "https://github.com/Zyadel3dl/configaudit",
  },
];

const sectionCss = `#labs h2, #tools h2 { letter-spacing:-.04em; }
#labs .bg-slate-900, #tools .bg-slate-900 { box-shadow:0 18px 50px rgba(0,0,0,.16); }
#projects article, #labs article, #tools article { min-height:230px; }
#projects .project-number, #labs .project-number, #tools .project-number { color:var(--accent-bright); font:.75rem var(--font-geist-mono),monospace; }
#projects .project-tags, #labs .project-tags, #tools .project-tags { display:flex; flex-wrap:wrap; gap:.5rem; margin-top:1.4rem; }
#projects .project-tags span, #labs .project-tags span, #tools .project-tags span { border:1px solid var(--line); border-radius:999px; padding:.35rem .65rem; color:#afc1da; font-size:.72rem; }`;

function SectionHeading({
  kicker,
  title,
  blurb,
}: {
  kicker: string;
  title: string;
  blurb: string;
}) {
  return (
    <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
      <div>
        <p className="mb-3 font-mono text-xs uppercase tracking-[.2em] text-cyan-400">{kicker}</p>
        <h2 className="text-4xl font-bold text-white md:text-5xl">{title}</h2>
      </div>
      <p className="max-w-md leading-7 text-slate-400">{blurb}</p>
    </div>
  );
}

function ProjectImage({ project, variant }: { project: PortfolioItem; variant: "stacked" | "split" }) {
  if (!project.image) return null;
  const split = variant === "split";
  const img = (
    <img
      src={project.image}
      alt={`${project.title} topology`}
      className={`w-full bg-slate-950 object-contain p-2 transition duration-300 group-hover:scale-[1.02] ${split ? "h-56 md:aspect-[16/10] md:h-auto" : "h-56"}`}
    />
  );
  const frame = split
    ? "overflow-hidden rounded-xl border border-slate-800"
    : "overflow-hidden rounded-xl border border-slate-800";
  const wrapClass = split ? `mt-6 md:col-start-2 md:row-span-3 md:row-start-1 md:mt-0` : "mt-6";
  return (
    <div className={wrapClass}>
      {project.link ? (
        <a href={project.link} target="_blank" rel="noreferrer" className={`block ${frame}`} aria-label={`View ${project.title} on GitHub`}>
          {img}
        </a>
      ) : (
        <div className={frame}>{img}</div>
      )}
    </div>
  );
}

function ProjectCard({
  project,
  index,
  label,
  variant = "stacked",
}: {
  project: PortfolioItem;
  index: number;
  label: string;
  variant?: "stacked" | "split";
}) {
  const Icon = project.icon;
  const split = variant === "split";
  return (
    <article
      className={`group rounded-2xl border border-slate-800 bg-slate-900 p-7 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/60 ${
        split ? "md:grid md:grid-cols-[minmax(0,1.15fr)_minmax(0,.85fr)] md:items-start md:gap-x-10 md:p-9" : ""
      }`}
    >
      <div className={split ? "md:col-start-1 md:row-start-1" : ""}>
        <div className={`mb-8 flex items-center ${split ? "justify-between md:justify-start md:gap-3" : "justify-between"}`}>
          <span className="project-number">0{index + 1} / {label}</span>
          <span className="grid h-11 w-11 place-items-center rounded-xl border border-cyan-400/20 bg-cyan-400/5 text-cyan-400"><Icon size={21} /></span>
        </div>
        <p className="mb-2 text-xs font-medium uppercase tracking-wider text-cyan-400">{project.stage}</p>
        <h3 className="mb-3 text-xl font-bold text-white">{project.title}</h3>
        <p className="max-w-xl leading-7 text-slate-400">{project.description}</p>
      </div>

      <ProjectImage project={project} variant={variant} />

      <div className={split ? "md:col-start-1 md:row-start-2" : ""}>
        <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        {project.link ? (
          <a href={project.link} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-cyan-400 hover:text-white">
            View on GitHub <ExternalLink size={15} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        ) : (
          <div className="mt-6 flex items-center gap-2 text-sm font-medium text-cyan-400">Hands-on engineering <ArrowUpRight size={15} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></div>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: sectionCss }} />
      <Reveal>
        <section id="projects" className="bg-slate-950 px-6 pb-10 pt-24">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              kicker="Selected work"
              title="Projects"
              blurb="The graduation project, documented as it is built."
            />
            <div className="grid gap-5">
              <ProjectCard project={graduationProject} index={0} label="PROJECT" variant="split" />
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section id="tools" className="bg-slate-950 px-6 pb-10 pt-10">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              kicker="Built to run"
              title="Tools"
              blurb="Python tooling written for this lab, tested and shipped with CI."
            />
            <div className="grid gap-5 md:grid-cols-2">
              {tools.map((tool, index) => (
                <ProjectCard key={tool.title} project={tool} index={index} label="TOOL" />
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section id="labs" className="bg-slate-950 px-6 pb-24 pt-10">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              kicker="Hands-on practice"
              title="Network Labs"
              blurb="Completed security labs, with configurations, diagrams and test evidence on GitHub."
            />
            <div className="grid gap-5 md:grid-cols-2">
              {labs.map((lab, index) => (
                <ProjectCard key={lab.title} project={lab} index={index} label="LAB" />
              ))}
            </div>
          </div>
        </section>
      </Reveal>
    </>
  );
}
