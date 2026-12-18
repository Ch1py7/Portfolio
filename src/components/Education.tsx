import { education, toolbox } from '../constants/content'
import { SectionTitle } from './SectionTitle'

export const Education = () => (
	<section id='education' className='pt-6 pb-16'>
		<SectionTitle>Education</SectionTitle>
		<div className='flex flex-col gap-6'>
			{education.map((e) => (
				<div key={e.title} className='flex flex-wrap gap-x-7 gap-y-1'>
					<div className='mono w-[150px] shrink-0 pt-1 text-faint'>{e.dates}</div>
					<div className='min-w-0 flex-1 basis-[400px]'>
						<div className='font-semibold text-ink'>{e.title}</div>
						<div className='text-[15px]'>{e.school}</div>
					</div>
				</div>
			))}
		</div>

		<div className='mt-16'>
			<SectionTitle>Toolbox</SectionTitle>
			<div className='flex flex-col gap-3.5 text-[15px]'>
				{toolbox.map((t) => (
					<div key={t.label} className='flex flex-wrap gap-x-7 gap-y-1'>
						<span className='mono w-[150px] shrink-0 pt-0.5 text-faint'>{t.label}</span>
						<span className='min-w-0 flex-1 basis-[400px] text-body'>{t.items}</span>
					</div>
				))}
			</div>
		</div>
	</section>
)
