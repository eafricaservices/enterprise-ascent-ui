import { usePageMeta } from "@/hooks/usePageMeta";

// TEMPORARY: /jobs shows Clinton's birthday gift page (a Google Apps Script web app)
// inside a full-screen frame, so the address bar keeps our own domain.
// To revert, restore the "coming soon" version of this file from git
// (`git checkout 64183ea -- src/pages/Jobs.tsx`) and un-comment the
// "Job Listings" item in src/components/Navbar.tsx.
const JOBS_RESOURCES_URL =
  "https://script.google.com/macros/s/AKfycbwdWor9_ZHJLC4hSGWa_r87vj9N6S8106T5EMJcbos6UT4RLtDur7A_nmwhBka6_X-5bg/exec";

const PAGE_TITLE = "336 Remote Jobs You Can Apply For From Africa | E-Africa Services";

const JobsPage = () => {
  usePageMeta({
    title: PAGE_TITLE,
    description:
      "A free directory of 336 real, fully remote roles open to applicants in Africa, with direct application links. A birthday gift from E-Africa Services' Cofounder and CEO.",
    path: "/jobs",
  });

  return (
    <iframe
      src={JOBS_RESOURCES_URL}
      title={PAGE_TITLE}
      className="fixed inset-0 h-[100dvh] w-full border-0 bg-white"
      allow="clipboard-write; fullscreen"
    />
  );
};

export default JobsPage;
