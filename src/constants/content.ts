export const profile = {
	name: 'Gerardo García',
	role: 'Frontend Engineer',
	location: 'Saltillo, Mexico',
	photo: '/images/me.webp',
	email: 'garcialopezgerardo6612@gmail.com',
	github: 'https://github.com/Ch1py7',
	linkedin: 'https://www.linkedin.com/in/gerardo-dev',
	resumeEn: '/Gerardo-en-CV.pdf',
	resumeEs: '/Gerardo-es-CV.pdf',
}

export type Job = {
	dates: string
	role: string
	company: string
	where: string
	summary: string
	points: string[]
	tags: string[]
}

export const jobs: Job[] = [
	{
		dates: 'Jul 2026 — Now',
		role: 'Full-Stack Developer',
		company: 'Porto Kale',
		where: 'Mexico',
		summary:
			"Clinical system used across Coahuila's public hospital network: the general hospitals of Saltillo, Torreón, Piedras Negras, Ciudad Acuña, Allende and Múzquiz, plus integrated hospitals, Caravanas de la Salud and urban health centers.",
		points: [
			'Built the full clinical-history flow and vital-signs history, with rich clinical content in Quill.',
			'Wrote Jest unit tests and Playwright end-to-end tests for user flows and business rules.',
			'Fixed security vulnerabilities by upgrading libraries and dependencies.',
			'Built .NET endpoints and CRUD operations with Entity Framework, LINQ and SQL.',
		],
		tags: ['React', 'TypeScript', '.NET', 'SQL', 'Playwright'],
	},
	{
		dates: 'Dec 2025 — Jun 2026',
		role: 'Front-End Lead',
		company: 'Zapic',
		where: 'Spain · Remote',
		summary:
			'Led the architecture of the Next.js web app, from landing page and onboarding to the authenticated product, for a social media platform with an AI content agent.',
		points: [
			'Supabase JWT auth with refresh tokens, protected routes and role-based access.',
			'Edge middleware, geo-based language redirects and typed real-time events with Socket.IO.',
			'Content planner, analytics per platform, a media editor, and integrations with 8 social networks.',
		],
		tags: ['Next.js', 'TypeScript', 'TanStack Query', 'Zustand', 'Stripe'],
	},
	{
		dates: 'Jul 2025 — Dec 2025',
		role: 'Software Engineer',
		company: 'xFractal',
		where: 'Dubai · Remote',
		summary: 'Built the trading terminal for a crypto analysis platform with AI agents.',
		points: [
			'TradingView charts with a custom OHLCV datafeed, real-time updates and technical indicators.',
			'Virtualized token lists that stay smooth under high-frequency updates.',
			'Whale Tracker for wallets, and WebSocket communication with the agents.',
		],
		tags: ['React', 'TypeScript', 'TradingView', 'WebSockets'],
	},
	{
		dates: 'Oct 2024 — May 2025',
		role: 'Front-End Developer',
		company: 'LinkTIC',
		where: 'Colombia · Remote',
		summary: 'Worked on a fiduciary management platform, adopting Svelte from day one.',
		points: [
			'Wrote a useEffect-style utility for Svelte 4 that cut recurring effect bugs.',
			'Reviewed pull requests from junior developers and trainees.',
		],
		tags: ['Svelte', 'TypeScript'],
	},
	{
		dates: 'Oct 2023 — Oct 2024',
		role: 'Full-Stack Developer',
		company: 'Flexor',
		where: 'Mexico',
		summary: 'My first full-stack role, across React, .NET and SQL Server.',
		points: [
			'Built REST APIs and business logic in a modular architecture.',
			'Built Canvas data visualizations optimized for older computers.',
		],
		tags: ['React', '.NET', 'SQL Server', 'Canvas'],
	},
]

export type ProjectLink = { label: string; href: string }

export type Project = {
	name: string
	kind: string
	description: string
	tags: string[]
	image?: string
	alt?: string
	/** Shown in the thumbnail when there is no screenshot. */
	code?: string
	links: ProjectLink[]
}

export const projects: Project[] = [
	{
		name: 'Olira',
		kind: 'SaaS · own product',
		image: '/images/olira.webp',
		alt: 'Olira landing page',
		description:
			'Practice management for clinics: schedule, records and patients in one place, with role-based route guards.',
		tags: ['React 19', 'React Router 7', 'Express'],
		links: [],
	},
	{
		name: 'Gestión',
		kind: 'Full-stack · in production',
		image: '/images/gestion.webp',
		alt: 'Gestión schedule view',
		description:
			'Schedule, clients with service history, a daily control view and permissions by module and role. Installable PWA.',
		tags: ['React 19', 'TanStack Query', 'PostgreSQL'],
		links: [],
	},
	{
		name: 'Nodra',
		kind: 'Desktop · early access',
		image: '/images/nodra.webp',
		alt: 'Nodra app',
		description:
			'Sync .env files and local configs across a team without committing them. Sign in with GitHub.',
		tags: ['Windows', 'Linux'],
		links: [],
	},
	{
		name: 'Pass Keeper',
		kind: 'Desktop',
		image: '/images/pass-keeper.webp',
		alt: 'Pass Keeper vault',
		description: 'Password manager compatible with KeePass (KDBX) files, with database sync.',
		tags: ['Tauri', 'React', 'SQL'],
		links: [{ label: 'Code', href: 'https://github.com/Ch1py7/pass-keeper' }],
	},
	{
		name: 'typed-socket-client',
		kind: 'npm package',
		code: "io.on('msg', fn)\n// typed · offline queue",
		description:
			'A strictly typed Socket.IO client with connection states and an offline message queue.',
		tags: ['TypeScript'],
		links: [{ label: 'npm', href: 'https://www.npmjs.com/package/typed-socket-client' }],
	},
	{
		name: 'Whisper',
		kind: 'Web app',
		image: '/images/secrets.webp',
		alt: 'Whisper app',
		description: 'Share secrets publicly or privately, encrypted with AES-256.',
		tags: ['React', 'TypeScript'],
		links: [
			{ label: 'Code', href: 'https://github.com/Ch1py7/Whisper' },
			{ label: 'Preview', href: 'https://whisper-theta.vercel.app/' },
		],
	},
	{
		name: 'E-commerce',
		kind: 'Monorepo',
		code: 'auth-service/\nstore-web/\napi/',
		description:
			'Store with catalog, cart, checkout and accounts, plus a standalone auth microservice with httpOnly JWT cookies.',
		tags: ['React', 'Node', 'JWT'],
		links: [],
	},
]

export const education = [
	{
		dates: '2020 — 2025',
		title: 'Mechanical Engineering, Injection Processes',
		school: 'Universidad Americana del Noreste',
	},
	{ dates: '2015 — 2018', title: 'Mechatronics Technician', school: 'CONALEP 1' },
]

export const toolbox = [
	{
		label: 'Frontend',
		items: 'React, Next.js, TypeScript, React Router 7, TanStack Query, Zustand, Tailwind, Svelte',
	},
	{
		label: 'Backend & data',
		items: 'Node, Express, .NET, Entity Framework, PostgreSQL, SQL Server, Supabase, MongoDB',
	},
	{ label: 'Quality', items: 'Jest, Playwright, code review, accessibility, i18n (EN / ES)' },
	{ label: 'Languages', items: 'Spanish (native), English (professional)' },
]
