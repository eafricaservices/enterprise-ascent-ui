import { useEffect } from "react";

// TEMPORARY: /jobs shows Clinton's birthday gift page (a Google Apps Script web app)
// inside a full-screen frame, so the address bar keeps our own domain.
// To revert, restore the "coming soon" version of this file from git
// (`git checkout 64183ea -- src/pages/Jobs.tsx`) and un-comment the
// "Job Listings" item in src/components/Navbar.tsx.
const JOBS_RESOURCES_URL =
  "https://script.google.com/macros/s/AKfycbwdWor9_ZHJLC4hSGWa_r87vj9N6S8106T5EMJcbos6UT4RLtDur7A_nmwhBka6_X-5bg/exec";

const PAGE_TITLE = "336 Remote Jobs You Can Apply For From Africa | E-Africa Services";

const JobsPage = () => {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = PAGE_TITLE;
    return () => {
      document.title = previousTitle;
    };
  }, []);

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
