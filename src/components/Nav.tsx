const links = [
	{ href: '#experience', label: 'Experience' },
	{ href: '#projects', label: 'Projects' },
	{ href: '#education', label: 'Education' },
	{ href: '#contact', label: 'Contact' },
]

export const Nav = () => (
	<nav
		aria-label='Main'
		className='mx-auto flex max-w-[720px] flex-wrap justify-end gap-x-6 gap-y-2 px-6 py-6 text-sm'
	>
		{links.map((l) => (
			<a key={l.href} href={l.href} className='transition-colors hover:text-ink-2'>
				{l.label}
			</a>
		))}
	</nav>
)
