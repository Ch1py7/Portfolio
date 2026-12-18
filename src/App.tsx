import { Contact } from './components/Contact'
import { Education } from './components/Education'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Intro } from './components/Intro'
import { Nav } from './components/Nav'
import { Projects } from './components/Projects'

export const App = () => (
	<div className='min-h-screen bg-bg text-muted'>
		<a
			href='#main'
			className='sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-bg'
		>
			Skip to content
		</a>
		<Nav />
		<main id='main' className='mx-auto max-w-[720px] px-6'>
			<Intro />
			<Experience />
			<Projects />
			<Education />
			<Contact />
		</main>
		<Footer />
	</div>
)
