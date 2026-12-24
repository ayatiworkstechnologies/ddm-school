import { redirect } from 'next/navigation';
import { site } from '@/lib/site';

/** The portal is on the school's other website: old links to this address go straight to its login page. */
export default function StudentPortalPage() {
  redirect(site.studentPortalUrl);
}
