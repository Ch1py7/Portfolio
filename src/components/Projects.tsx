import { projects } from '../constants/content'
import { SectionTitle } from './SectionTitle'

export const Projects = () => (
	<section id='projects' className='pt-6 pb-16'>
		<SectionTitle>Projects</SectionTitle>
		<div className='flex flex-col gap-3'>
			{projects.map((p) => (
				<article
					key={p.name}
					className='flex flex-wrap gap-5 rounded-2xl border border-line bg-surface p-4'
				>
					<div className='relative h-[105px] w-[168px] shrink-0 overflow-hidden rounded-lg border border-line-2 bg-surface-2'>
						{p.image ? (
							<img
								src={p.image}
								alt={p.alt ?? ''}
								loading='lazy'
								className='block h-full w-full object-cover object-left-top'
							/>
						) : (
							<div className='mono whitespace-pre-line p-3.5 text-[11px] leading-relaxed text-body'>
								{p.code}
							</div>
						)}
					</div>
					<div className='flex min-w-0 flex-1 basis-[300px] flex-col gap-1.5'>
						<div className='flex flex-wrap items-baseline justify-between gap-x-3'>
							<h3 className='text-[17px] font-semibold text-ink'>{p.name}</h3>
							<span className='mono text-[11px] text-faint'>{p.kind}</span>
						</div>
						<p className='text-[15px] leading-relaxed'>{p.description}</p>
						<div className='mt-1.5 flex flex-wrap items-center justify-between gap-2.5'>
							<div className='flex flex-wrap gap-1.5'>
								{p.tags.map((t) => (
									<span key={t} className='tag'>
										{t}
									</span>
								))}
							</div>
							{p.links.length > 0 && (
								<div className='flex gap-4 text-sm font-medium'>
									{p.links.map((l) => (
										<a
											key={l.href}
											href={l.href}
											target='_blank'
											rel='noreferrer'
											className='border-b border-dashed border-faint hover:text-ink'
										>
											{l.label}
										</a>
									))}
								</div>
							)}
						</div>
					</div>
				</article>
			))}
		</div>
		<a
			href='https://github.com/Ch1py7'
			target='_blank'
			rel='noreferrer'
			className='mt-5 inline-block border-b border-dashed border-faint text-sm'
		>
			More experiments on GitHub →
		</a>
	</section>
)
