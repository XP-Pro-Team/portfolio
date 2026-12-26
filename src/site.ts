interface SiteDetails {
  name: string;
  title: string;
  description: string;
  language: string;
  contactEmail?: string;
}

export const site: SiteDetails = {
  name: 'XPProTeam',
  title: 'XPProTeam | Software Engineering',
  description:
    'XPProTeam builds, deploys and maintains platforms, mobile and web applications, games and connected software systems.',
  language: 'en',
};

export const navigation = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  ...(site.contactEmail ? [{ label: 'Contact', href: '#contact' }] : []),
];
