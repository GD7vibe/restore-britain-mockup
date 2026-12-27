import {
  Anchor,
  Ban,
  Beer,
  Bike,
  Castle,
  ClipboardCheck,
  Flag,
  GraduationCap,
  House,
  Landmark,
  Lock,
  Medal,
  PlaneTakeoff,
  Scale,
  School,
  Siren,
  Stethoscope,
  Zap,
  type LucideIcon,
} from "lucide-react";

const paperIcons: Record<string, LucideIcon> = {
  "the-wealth-of-our-nation": Landmark,
  "abolish-inheritance-tax": House,
  "uk-energy-security-outlook": Zap,
  "the-return-of-caveat-emptor": Scale,
  "a-home-fit-for-heroes": Medal,
  "roadmap-for-restoring-public-trust": ClipboardCheck,
  "nhs-paper-coming-soon": Stethoscope,
  "restoring-the-british-pub": Beer,
  "holidays-during-school-term-time": School,
  "abolish-student-loan-interest": GraduationCap,
  "philosophy-of-national-belonging": Flag,
  "mass-deportations": PlaneTakeoff,
  "illegal-arrivals-detention-estate": Lock,
  "restoring-britains-maritime-domain": Anchor,
  "pulling-up-the-drawbridge": Ban,
  "restoring-british-policing": Siren,
  "retaking-the-english-castle": Castle,
  "regulating-e-bikes-for-commercial-use": Bike,
};

export function PaperIcon({
  slug,
  size = 18,
}: {
  slug: string;
  size?: number;
}) {
  const Icon = paperIcons[slug];
  if (!Icon) return null;
  return <Icon size={size} aria-hidden className="paper-icon" />;
}
