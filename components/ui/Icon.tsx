import { createElement } from "react";
import {
  AppWindow, Award, Banknote, BadgeCheck, Bot, Boxes, Brain, Briefcase, Brush, Bug, Building2, Calculator, ChartBar,
  ChartLine, ChartPie, CircleCheck, Clock, Cloud, CloudUpload, Code, Coffee, Cog, Cpu, Crown, Database, Eye, FileImage,
  FileSpreadsheet, FileText, Filter, FlaskConical, Folder, FolderOpen, Gauge, Gem, Globe, GraduationCap, Handshake, Headset,
  HeartHandshake, House, Image, Keyboard, Laptop, LayoutGrid, Layers, Lightbulb, Link, ListChecks, Mail, MapPin, Medal,
  Megaphone, MessagesSquare, Monitor, Network, Palette, PaintBucket, PenTool, Pencil, Phone, Plug, Presentation, Puzzle,
  RefreshCw, Rocket, Route, ScanEye, Search, SearchCheck, Server, Share2, Shield, ShieldCheck, Smartphone, Smile, Sparkles,
  Spline, Star, Table, Tag, Target, Terminal, TrendingUp, Tv, Type, UserCheck, UserLock, UserRound, Users, Video, WandSparkles,
  Workflow, Wrench, Zap, type LucideIcon,
} from "lucide-react";

// Font Awesome / old-site icon names -> lucide. Unknown names fall back by keyword, then to Sparkles.
const MAP: Record<string, LucideIcon> = {
  users: Users, "user-friends": Users, "users-viewfinder": ScanEye, user: UserRound, "user-tie": UserRound,
  "user-graduate": GraduationCap, "user-check": UserCheck, "user-shield": ShieldCheck, "user-lock": UserLock,
  "laptop-code": Laptop, laptop: Laptop, "laptop-house": House, code: Code, terminal: Terminal, html5: Code, js: Code,
  "css3-alt": Palette, react: Code, "node-js": Server, node: Server, python: Code, angular: Code, wp: Globe,
  globe: Globe, briefcase: Briefcase, zap: Zap, bolt: Zap, mail: Mail, envelope: Mail, phone: Phone, "phone-alt": Phone,
  "map-marker-alt": MapPin, pin: MapPin, clock: Clock, certificate: Award, medal: Medal, award: Award, tasks: ListChecks,
  database: Database, star: Star, lightbulb: Lightbulb, server: Server, comments: MessagesSquare, target: Target,
  layout: LayoutGrid, "layer-group": Layers, refresh: RefreshCw, "chart-line": ChartLine, "chart-bar": ChartBar, bar: ChartBar,
  "chart-pie": ChartPie, "chart-simple": ChartBar, trend: TrendingUp, "magnifying-glass-chart": SearchCheck,
  "project-diagram": Workflow, "diagram-project": Workflow, sitemap: Network, "network-wired": Network, brain: Brain,
  robot: Bot, microchip: Cpu, computer: Monitor, tv: Tv, "mobile-screen": Smartphone, "mobile-screen-button": Smartphone,
  "mobile-alt": Smartphone, shield: Shield, "shield-alt": ShieldCheck, search: Search, rocket: Rocket, palette: Palette,
  brush: Brush, "fill-drip": PaintBucket, "pen-ruler": PenTool, "pen-nib": PenTool, "pen-fancy": PenTool, "bezier-curve": Spline,
  "object-group": Boxes, cubes: Boxes, "pencil-alt": Pencil, link: Link, "cloud-upload-alt": CloudUpload, cloud: Cloud,
  bug: Bug, video: Video, share: Share2, "share-nodes": Share2, handshake: Handshake, flask: FlaskConical,
  "file-word": FileText, "file-alt": FileText, "file-powerpoint": Presentation, "file-excel": FileSpreadsheet,
  "file-image": FileImage, image: Image, table: Table, calculator: Calculator, "chalkboard-user": Presentation,
  smile: Smile, "face-grin-tongue-squint": Smile, keyboard: Keyboard, "graduation-cap": GraduationCap, bullhorn: Megaphone,
  mega: Megaphone, "window-maximize": AppWindow, "wand-magic-sparkles": WandSparkles, tool: Wrench, tools: Wrench,
  gears: Cog, "gauge-high": Gauge, font: Type, folder: Folder, "folder-open": FolderOpen, "puzzle-piece": Puzzle,
  "mug-hot": Coffee, "money-bill-wave": Banknote, route: Route, plug: Plug, filter: Filter, eye: Eye, "check-circle": CircleCheck,
  "circle-check": CircleCheck, building: Building2, headset: Headset, crown: Crown, gem: Gem, tag: Tag, tags: Tag,
  "hand-holding-heart": HeartHandshake, "badge-check": BadgeCheck, github: Code, "git-alt": Code, google: Search, figma: PenTool,
};

const KEYWORDS: [string, LucideIcon][] = [
  ["chart", ChartLine], ["user", Users], ["file", FileText], ["pen", PenTool], ["mobile", Smartphone], ["shield", ShieldCheck],
  ["cloud", Cloud], ["code", Code], ["laptop", Laptop], ["search", Search], ["map", MapPin], ["phone", Phone],
];

export function resolveIcon(name?: string): LucideIcon {
  if (!name) return Sparkles;
  return MAP[name] ?? KEYWORDS.find(([k]) => name.includes(k))?.[1] ?? Sparkles;
}

export function Icon({ name, className = "size-5" }: { name?: string; className?: string }) {
  // Icons come from a static lookup table, so createElement (not a render-time component) is correct here.
  return createElement(resolveIcon(name), { className, "aria-hidden": true, strokeWidth: 1.8 });
}
