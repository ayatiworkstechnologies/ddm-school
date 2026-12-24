import type { NextConfig } from "next";
const config: NextConfig = {
  // Development only: lets a phone on the same Wi-Fi open the dev server at this computer's address (live reload included)
  allowedDevOrigins: ['192.168.29.96'],
  // 90 is for the large home page banners, 75 for everything else
  images: { qualities: [75, 90] },
  redirects: async () => [
    // The Student Portal link was removed: old links to it go to the home page
    { source: '/student-portal', destination: '/', permanent: false },
    // There is no About Us overview page: send visitors to About DDM School
    { source: '/about-us', destination: '/about-us/about-ddm-school', permanent: false },
    // The pre-school was renamed from DDM Kidzee to DDM Kids
    { source: '/academics/ddm-kidzee-pre-school', destination: '/academics/ddm-kids-pre-school', permanent: true },
    // Facilities is one page now: old sub-page addresses go to their section
    ...Object.entries({
      'infrastructure-overview': '',
      'smart-classrooms': '#smart-classrooms',
      'library-and-resource-center': '#library',
      'science-and-computer-labs': '#science-lab',
      'sports-and-athletics': '#sports',
      'safe-transport-fleet': '#transport',
    }).map(([page, section]) => ({ source: `/facilities/${page}`, destination: `/facilities${section}`, permanent: true })),
  ],
};
export default config;
