import profilePhoto from '@/assets/profile.jpg'

export const PROFILE = {
  fullName: 'Mohammad Afnan Ahmed Khan',
  displayName: 'AFNAN',
  title: 'AI & Software Developer',
  subtitle: 'CSE (AI & ML) Undergraduate',
  college: 'SR University',
  location: 'India',
  cgpa: '9.093',
  graduationYear: '2029',
  intro:
    "I'm a CSE (AI & ML) undergraduate at SR University who enjoys building practical software, exploring intelligent systems, and turning ideas into working applications.",
  // Set to null to revert to the clean portrait placeholder frame.
  photo: profilePhoto,
  portraitPlaceholder: {
    label: 'Portrait placeholder',
    hint: 'Photo',
  },
}

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home', ready: true },
  { id: 'about', label: 'About', href: '#about', ready: true },
  { id: 'skills', label: 'Skills', href: '#skills', ready: true },
  { id: 'projects', label: 'Projects', href: '#projects', ready: true },
  { id: 'contact', label: 'Contact', href: '#contact', ready: true },
]

export const SOCIAL_LINKS = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/AFNANAHMEDKHAN77',
    isPlaceholder: false,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/mohammad-afnan-ahmed-khan-bb6679381/',
    isPlaceholder: false,
  },
]
