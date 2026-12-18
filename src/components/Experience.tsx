import { jobs } from '../constants/content'
import { SectionTitle } from './SectionTitle'

export const Experience = () => (
	<section id='experience' className='pt-6 pb-16'>
		<SectionTitle>Experience</SectionTitle>
		<div className='flex flex-col gap-12'>
			{jobs.map((j) => (
				<article key={`${j.company}-${j.dates}`} className='flex flex-wrap gap-x-7 gap-y-1.5'>
					<div className='mono w-[150px] shrink-0 pt-1 text-faint'>{j.dates}</div>
					<div className='min-w-0 flex-1 basis-[400px]'>
						<h3 className='text-[17px] font-semibold text-ink'>
							{j.role} <span className='text-[#6e6e76]'>·</span>{' '}
							<span className='text-accent'>{j.company}</span>
						</h3>
						<div className='mt-0.5 text-sm text-faint'>{j.where}</div>
						<p className='mt-3 text-body'>{j.summary}</p>
						<ul className='mt-3 flex list-disc flex-col gap-1.5 pl-[18px] text-[15px]'>
							{j.points.map((p) => (
								<li key={p}>{p}</li>
							))}
						</ul>
						<div className='mt-3.5 flex flex-wrap gap-1.5'>
							{j.tags.map((t) => (
								<span key={t} className='tag'>
									{t}
								</span>
							))}
						</div>
					</div>
				</article>
			))}
		</div>
	</section>
)
