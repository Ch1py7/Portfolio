import { motion } from 'framer-motion'

interface AboutMeProps {
	handleSection: (el: HTMLElement | null, index: number) => void
}

export const AboutMe: React.FC<AboutMeProps> = ({ handleSection }): React.ReactNode => {
	return (
		<section ref={(el) => handleSection(el, 3)} id='about' className='py-20 md:py-32'>
			<div className='max-w-7xl mx-auto px-6'>
				<div className='grid md:grid-cols-[1fr_1.5fr] gap-12 md:gap-20 items-center'>
					<div className='flex items-center gap-4 mb-6 md:hidden'>
						<div className='w-12 h-px bg-zinc-400 dark:bg-zinc-600' />
						<span className='text-sm uppercase tracking-widest'>About Me</span>
					</div>
					<motion.div
						initial={{ opacity: 0, x: -40 }}
						whileInView={{ opacity: 1, x: 0 }}
						viewport={{ once: true, margin: '-100px' }}
						transition={{ duration: 0.5 }}
					>
						<div className='relative'>
							<div className='absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-zinc-400 dark:border-zinc-600 rounded-tl-2xl' />
							<div className='absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-zinc-400 dark:border-zinc-600 rounded-br-2xl' />
							<div className='relative aspect-square overflow-hidden rounded-2xl shadow-lg'>
								<img
									src='/images/me.webp'
									alt='Gerardo Garcia'
									loading='lazy'
									decoding='async'
									className='w-full h-full object-cover'
								/>
							</div>
						</div>
					</motion.div>
					<motion.div
						initial={{ opacity: 0, x: 40 }}
						whileInView={{ opacity: 1, x: 0 }}
						viewport={{ once: true, margin: '-100px' }}
						transition={{ duration: 0.5 }}
					>
						<div className='hidden items-center gap-4 mb-6 md:flex'>
							<div className='w-12 h-px bg-zinc-400 dark:bg-zinc-600' />
							<span className='text-sm uppercase tracking-widest'>About Me</span>
						</div>
						<h2 className='text-4xl md:text-5xl font-bold tracking-tighter mb-8'>
							Crafting digital solutions with purpose
						</h2>
						<div className='space-y-6 opacity-70'>
							<p>
								I'm a frontend engineer with 4+ years of experience building complex web
								applications with React, TypeScript and Next.js, including middleware and
								server-side logic. I care about clean code, strict typing and performance.
							</p>
							<p>
								At Porto Kale I build the clinical system used across Coahuila's public hospital
								network. Before that I led the frontend architecture of a social media platform with
								an AI content agent at Zapic, and built a trading terminal with real-time charts at
								xFractal.
							</p>
							<p>
								I've kept interfaces running at 60 FPS under high-frequency updates, built Canvas
								visualizations for low-powered devices, and I review code to keep quality high. I
								work well with remote teams in Spain, Dubai and Colombia.
							</p>
							<p>
								Outside of work I build my own tools, like Olira, a practice management SaaS for
								clinics, and Nodra, a tool to sync the files Git leaves out.
							</p>
						</div>
						<div className='mt-10 grid grid-cols-2 gap-8'>
							<div>
								<h3 className='text-lg font-bold mb-4'>Technologies</h3>
								<ul className='space-y-2 opacity-70'>
									{[
										'TypeScript / JavaScript',
										'React / Next.js / React Router 7',
										'TanStack Query / Zustand / Tailwind',
										'Node.js / Express / .NET',
										'PostgreSQL / SQL Server / Supabase',
										'Svelte / Socket.IO / WebSockets',
									].map((item) => (
										<li key={item} className='flex items-center gap-2'>
											<span className='w-1 h-1 bg-indigo-500 rounded-full' />
											{item}
										</li>
									))}
								</ul>
							</div>
							<div>
								<h3 className='text-lg font-bold mb-4'>Focus</h3>
								<ul className='space-y-2 opacity-70'>
									{[
										'Frontend architecture',
										'Real-time interfaces',
										'REST APIs and business logic',
										'Testing with Jest and Playwright',
										'Accessibility and i18n (EN / ES)',
										'Code reviews and best practices',
									].map((item) => (
										<li key={item} className='flex items-center gap-2'>
											<span className='w-1 h-1 bg-indigo-500 rounded-full' />
											{item}
										</li>
									))}
								</ul>
							</div>
						</div>
					</motion.div>
				</div>
			</div>
		</section>
	)
}
