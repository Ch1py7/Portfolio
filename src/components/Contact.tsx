import { profile } from '../constants/content'
import { SectionTitle } from './SectionTitle'

const pill =
	'inline-flex min-h-10 items-center gap-2 rounded-full border border-line-2 bg-surface-2 px-4 text-sm font-medium text-ink-2 transition-colors hover:border-faint'

export const Contact = () => (
	<section id='contact' className='pt-6 pb-24'>
		<SectionTitle>Contact</SectionTitle>
		<p className='mb-6 text-[17px] text-body'>
			Have a role or a project in mind? I'm based in Saltillo, an hour from Monterrey, and I'm happy
			to talk in Spanish or English.
		</p>
		<div className='flex flex-wrap gap-2.5'>
			<a
				href={`mailto:${profile.email}`}
				className={`${pill} border-accent bg-accent text-bg hover:text-bg`}
			>
				{profile.email}
			</a>
			<a href={profile.resumeEn} className={pill}>
				Resume · EN
			</a>
			<a href={profile.resumeEs} className={pill}>
				Currículum · ES
			</a>
		</div>
	</section>
)
