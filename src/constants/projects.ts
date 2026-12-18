export const projects = [
	{
		id: 1,
		name: 'Olira',
		url: '',
		github: '',
		description:
			'Practice management for clinics: schedule, records and patients in one place, with role-based route guards.',
		languages: ['React 19', 'React Router 7', 'Express'],
		image: '/images/olira.webp',
	},
	{
		id: 2,
		name: 'Gestión',
		url: '',
		github: '',
		description:
			'Schedule, clients with service history, a daily control view and permissions by module and role. Installable PWA in production.',
		languages: ['React 19', 'TanStack Query', 'PostgreSQL'],
		image: '/images/gestion.webp',
	},
	{
		id: 3,
		name: 'Nodra',
		url: '',
		github: '',
		description:
			'Sync .env files and local configs across a team without committing them. Sign in with GitHub. Early access on Windows and Linux.',
		languages: ['Desktop', 'Windows', 'Linux'],
		image: '/images/nodra.webp',
	},
	{
		id: 4,
		name: 'Pass Keeper',
		url: '',
		github: 'https://github.com/Ch1py7/pass-keeper',
		description:
			'Desktop password manager compatible with KeePass (KDBX) files, with database sync so you keep full control of your data.',
		languages: ['Tauri', 'Rust', 'TypeScript', 'Tailwind CSS'],
		image: '/images/pass-keeper.webp',
	},
	{
		id: 5,
		name: 'typed-socket-client',
		url: '',
		github: '',
		description:
			'A strictly typed Socket.IO client with connection states and an offline message queue.',
		languages: ['TypeScript'],
		code: "io.on('msg', fn)\n// typed · offline queue",
	},
	{
		id: 6,
		name: 'Whisper',
		url: 'https://whisper-theta.vercel.app/',
		github: 'https://github.com/Ch1py7/Whisper',
		description: 'Share secrets publicly or privately, encrypted with AES-256.',
		languages: ['React', 'TypeScript', 'Node.js'],
		image: '/images/secrets.webp',
	},
	{
		id: 7,
		name: 'E-commerce',
		url: '',
		github: '',
		description:
			'Store with catalog, cart, checkout and accounts, plus a standalone auth microservice with httpOnly JWT cookies.',
		languages: ['React', 'Node.js', 'JWT'],
		code: 'auth-service/\nstore-web/\napi/',
	},
]
