import { profile } from '../constants/content'

export const Footer = () => (
	<footer className='mx-auto flex max-w-[720px] flex-wrap justify-between gap-3 border-t border-line px-6 py-6'>
		<span className='mono text-[#6e6e76]'>© {new Date().getFullYear()} Gerardo García</span>
		<a href={profile.github} className='mono text-[#6e6e76] hover:text-muted'>
			github.com/Ch1py7
		</a>
	</footer>
)
