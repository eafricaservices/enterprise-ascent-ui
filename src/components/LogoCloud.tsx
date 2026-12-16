type Sponsor = {
  name: string;
  website?: string;
  logoPath: string;
  description?: string;
};

const sponsors: Sponsor[] = [
  {
    name: "Cyberiad Labs",
    website: "https://cyberiadlabs.com/",
    logoPath: "/sponsors/cyberiad-labs.png",
    description:
      "Cyberiad Labs turns curiosity about AI into real, lasting skill. Its online courses are open to learners of every background, and walk them through how AI tools actually work, how to use them to solve everyday problems at work, school and home, and how to keep a healthy skepticism about what they produce. Courses are free for individual learners. Cyberiad Labs collaborates with partners worldwide to put these skills within reach of their people.",
  },
  {
    name: "BYU-Pathway",
    website: "https://www.byupathway.edu/",
    logoPath: "/sponsors/byu-pathway.png",
  },
  {
    name: "E-Amplify",
    logoPath: "/sponsors/e-amplify.svg",
  },
  {
    name: "AWS",
    website: "https://aws.amazon.com/",
    logoPath: "/sponsors/aws.png",
  },
  {
    name: "Balance of Nature",
    website: "https://balanceofnature.com/",
    logoPath: "/sponsors/balance-of-nature.png",
  },
  {
    name: "Cadana",
    website: "https://cadanapay.com/",
    logoPath: "/sponsors/cadana-pay.png",
  },
  {
    name: "HireBloom",
    website: "https://www.hirebloom.com/",
    logoPath: "/sponsors/hirebloom.png",
  },
  {
    name: "GT Bank",
    website: "https://www.gtbank.com/",
    logoPath: "/sponsors/gtbank.png",
  },
  {
    name: "eAssist Dental",
    website: "https://dentalbilling.com/",
    logoPath: "/sponsors/eassist-dental.png",
  },
  {
    name: "Moniepoint",
    website: "https://moniepoint.com/",
    logoPath: "/sponsors/moniepoint.png",
  },
  {
    name: "Kuda Bank",
    website: "https://kuda.com/",
    logoPath: "/sponsors/kuda-bank.png",
  },
  {
    name: "MaxMigold",
    website: "https://maxmigold.com/",
    logoPath: "/sponsors/maxmigold.png",
  },
  {
    name: "Baobab Bank",
    website: "https://baobab.com/ng/",
    logoPath: "/sponsors/baobab-bank.png",
  },
  {
    name: "Deel",
    website: "https://www.deel.com/",
    logoPath: "/sponsors/deel.png",
  },
  {
    name: "Zendesk",
    website: "https://www.zendesk.com/",
    logoPath: "/sponsors/zendesk.png",
  },
  {
    name: "Hubspot",
    website: "https://www.hubspot.com/",
    logoPath: "/sponsors/hubspot.png",
  },
];

const LogoTile = ({ sponsor, decorative = false }: { sponsor: Sponsor; decorative?: boolean }) => {
  const logo = (
    <img
      src={sponsor.logoPath}
      alt={decorative ? "" : `${sponsor.name} logo`}
      title={sponsor.description ?? sponsor.name}
      className="max-h-8 w-auto max-w-[112px] object-contain transition-transform duration-300 group-hover/tile:scale-105"
      loading="lazy"
    />
  );

  const tileClass =
    "group/tile flex h-[72px] w-[152px] shrink-0 items-center justify-center rounded-2xl border border-white/[0.06] bg-white/[0.02] px-5 transition-colors duration-300 hover:border-white/15 hover:bg-white/[0.05] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/60";

  return sponsor.website ? (
    <a
      href={sponsor.website}
      target="_blank"
      rel="noreferrer"
      aria-label={decorative ? undefined : `${sponsor.name} website`}
      tabIndex={decorative ? -1 : undefined}
      className={tileClass}
    >
      {logo}
    </a>
  ) : (
    <div className={tileClass}>{logo}</div>
  );
};

const LogoCloud = () => {
  return (
    <section className="relative py-16 bg-background" aria-labelledby="partners-heading">
      <div className="container mx-auto px-4 lg:px-8">
        <h2
          id="partners-heading"
          className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground"
        >
          Trusted by global partners
        </h2>
      </div>

      {/* Moving row: pauses on hover; reduced-motion users get a static, wrapped grid */}
      <div className="group/marquee relative mt-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)] motion-reduce:[mask-image:none]">
        <div className="flex w-max animate-marquee gap-4 [animation-duration:60s] group-hover/marquee:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:px-4">
          {sponsors.map((sponsor) => (
            <LogoTile key={sponsor.name} sponsor={sponsor} />
          ))}
          <div aria-hidden="true" className="flex gap-4 pr-4 motion-reduce:hidden">
            {sponsors.map((sponsor) => (
              <LogoTile key={`${sponsor.name}-copy`} sponsor={sponsor} decorative />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LogoCloud;
