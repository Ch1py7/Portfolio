export const SectionTitle = ({ children, id }: { children: React.ReactNode; id?: string }) => (
	<h2 id={id} className='mb-7 flex items-center gap-3 text-sm font-semibold text-ink-2'>
		<span>{children}</span>
		<span aria-hidden className='h-px flex-1 bg-line' />
	</h2>
)
