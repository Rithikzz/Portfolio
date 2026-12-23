import {
  Boxes,
  BrainCircuit,
  Code2,
  Database,
  Github,
  Globe,
  Instagram,
  Layers,
  Linkedin,
  ScanLine,
  Terminal,
} from "lucide-react";

const ICONS = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
  code: Code2,
  terminal: Terminal,
  brain: BrainCircuit,
  scan: ScanLine,
  database: Database,
  layers: Layers,
  boxes: Boxes,
  globe: Globe,
};

/** Small wrapper so data files can reference icons by name. */
export default function Icon({ name, ...props }) {
  const Component = ICONS[name] || Code2;
  return <Component aria-hidden="true" {...props} />;
}
