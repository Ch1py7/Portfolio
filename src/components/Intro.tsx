import { profile } from '../constants/content'

const pill =
	'inline-flex min-h-10 items-center gap-2 rounded-full border border-line-2 bg-surface-2 px-4 text-sm font-medium text-ink-2 transition-colors hover:border-faint'

export const Intro = () => (
	<section className='pt-16 pb-20'>
		<div className='flex flex-wrap items-center gap-5'>
			<img
				src={profile.photo}
				alt={profile.name}
				width={72}
				height={72}
				className='size-18 rounded-full border border-line-2 object-cover'
			/>
			<div>
				<h1 className='text-4xl font-bold leading-tight tracking-tight text-ink'>{profile.name}</h1>
				<p className='mt-1.5 text-[17px]'>
					{profile.role} · {profile.location}
				</p>
			</div>
		</div>

		<div className='mt-9 flex flex-col gap-[18px] text-[17px] text-body'>
			<p>
				Hey! I'm Gerardo, a frontend engineer who likes strict types, clean code and interfaces that
				feel instant. I work mostly with <span className='text-ink-2'>React</span>,{' '}
				<span className='text-ink-2'>TypeScript</span> and{' '}
				<span className='text-ink-2'>Next.js</span>, and I'm comfortable on the server side with
				.NET, Node and SQL.
			</p>
			<p>
				Before code I studied mechatronics and mechanical engineering. Outside of work I build my
				own tools:{' '}
				<a href='#projects' className='border-b border-dashed border-faint'>
					Olira
				</a>
				, a SaaS for clinics;{' '}
				<a href='#projects' className='border-b border-dashed border-faint'>
					Nodra
				</a>
				, to sync the files Git leaves out; and{' '}
				<a href='#projects' className='border-b border-dashed border-faint'>
					Pass Keeper
				</a>
				, a desktop password manager.
			</p>
			<p>
				I've worked remotely with teams in Spain, Dubai and Colombia, and I'm open to hybrid or
				remote roles.
			</p>
		</div>

		<div className='mt-9 flex flex-wrap gap-2.5'>
			<a href='#contact' className={`${pill} border-accent bg-accent text-bg hover:text-bg`}>
				Contact me
			</a>
			<a href={profile.resumeEn} className={pill}>
				Resume
			</a>
			<a href={profile.linkedin} className={pill} target='_blank' rel='noreferrer'>
				LinkedIn
			</a>
			<a href={profile.github} className={pill} target='_blank' rel='noreferrer'>
				GitHub
			</a>
		</div>
	</section>
)
