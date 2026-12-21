/**
 * ============================================================================
 * CERTIFICATIONS, CTF WINS & CAREER ACCOMPLISHMENTS
 * ============================================================================
 * Add new certifications or milestones at the TOP of the items array below.
 *
 * COPY-PASTE TEMPLATE FOR NEW ACCOMPLISHMENTS:
 * {
 *   date: 'Month Year',
 *   title: 'Certification or Accomplishment Title',
 *   issuer: 'Issuing Organization (e.g., OffSec, CompTIA)',
 *   category: 'certification',       // 'certification' | 'ctf' | 'milestone'
 *   image: 'images/your-cert.png',   // Path inside images/ (or leave empty if using embedUrl)
 *   embedUrl: '',                    // Optional: official iframe embed URL (e.g. OffSec / Accredible)
 *   imageFit: 'contain',             // 'contain' for certificates, 'cover' for photos
 *   alt: 'Short description of certificate or photo',
 *   description: 'Optional brief note about the achievement.',
 *   verifyUrl: 'https://...',        // Optional credential verification URL
 *   verifyLabel: 'Verify Credential' // Optional button text
 * },
 */

window.SITE_DATA = window.SITE_DATA || {};

window.SITE_DATA.certifications = {
	eyebrow: 'Credentials & Milestones',
	title: 'Certs and Accomplishments',
	subtitle:
		'Industry certifications, Capture the Flag victories, and career milestones. Click any certificate image to inspect it full-size as well as using the verification button underneath them.',
	filters: [
		{ id: 'all', label: 'All' },
		{ id: 'certification', label: 'Certifications' },
		{ id: 'ctf', label: 'CTF Wins' },
		{ id: 'milestone', label: 'Milestones' }
	],
	items: [
		{
			date: 'December 2026',
			title: 'OffSec Web Expert (OSWE)',
			issuer: 'OffSec',
			category: 'certification',
			image: 'https://api.accredible.com/v1/frontend/credential_website_embed_image/certificate/204644686',
			imageFit: 'contain',
			alt: 'OffSec Web Expert (OSWE) certification earned by Luis Ortiz',
			description:
				'Advanced white-box web application exploitation certification focused on source code review, vulnerability discovery, and custom exploit development.',
			verifyUrl: 'https://credentials.offsec.com/54fdeb31-5e14-4883-9995-04ad74c687f4',
			verifyLabel: 'Verify Credential'
		},
		{
			date: 'September 2023',
			title: 'Offensive Security Certified Professional (OSCP)',
			issuer: 'OffSec',
			category: 'certification',
			image: 'images/OSCP_cert.png',
			imageFit: 'contain',
			alt: 'OSCP certification earned by Luis Ortiz',
			description:
				'Hands-on 24-hour practical penetration testing exam covering enumeration, exploitation, privilege escalation, and Active Directory attack chains.',
			verifyUrl: 'https://www.credential.net/3199e061-ba1d-4ebe-b3c5-524a72e0d1c4#gs.7wfspw',
			verifyLabel: 'Verify Credential'
		},
		{
			date: 'December 2022',
			title: 'Practical Network Penetration Tester (PNPT)',
			issuer: 'TCM Security',
			category: 'certification',
			image: 'images/pnpt_cert.jpg',
			imageFit: 'contain',
			alt: 'PNPT certification earned by Luis Ortiz',
			description:
				'Realistic external and internal Active Directory penetration test paired with a formal penetration test report and live executive debrief.',
			verifyUrl: 'https://www.credential.net/f95fb5e2-8508-4e0a-b51e-7fb19c821da4#gs.k5y7lt',
			verifyLabel: 'Verify Credential'
		},
		{
			date: 'October 2022',
			title: '1st Place — ECPI: You Can Do Tech CTF',
			issuer: 'ECPI University',
			category: 'ctf',
			badgeCode: 'ECPI',
			badgeIcon: 'fas fa-flag',
			badgeLabel: 'Capture the Flag',
			image: '',
			alt: 'ECPI Capture the Flag 1st place emblem',
			description: 'Won 1st place in a school-wide Capture the Flag competition spanning all ECPI University campuses.'
		},
		{
			date: 'October 2022',
			title: '1st Place — Central Florida Cybersecurity Summit CTF',
			issuer: 'ECPI University',
			category: 'ctf',
			image: 'images/pic02.jpg',
			imageFit: 'contain',
			imageTheme: 'brand-blue',
			alt: 'ECPI University logo — 1st place Central Florida Cybersecurity Summit CTF',
			description: 'Captured 1st place competing in the ECPI Central Florida Cybersecurity Summit Capture the Flag.'
		},
		{
			date: 'October 2022',
			title: 'Certified Ethical Hacker (CEH) — Master certification (both Knowledge exam and Practical exam)',
			issuer: 'EC-Council',
			category: 'certification',
			image: 'images/CEH.jpg',
			imageFit: 'contain',
			alt: 'EC-Council Certified Ethical Hacker certificate',
			description:
				'Passed with a 95% score on the knowledge exam validating reconnaissance, vulnerability analysis, web and network attack techniques, and defensive countermeasures. As well as passing the practical exam to meet the requirements for CEH Master certification.',
			verifyUrl:
				'https://aspen.eccouncil.org/VerifyBadge?type=certification&a=/koptKheTMcxYGSSDseIohsHaCusnRTVEkrRGV8mrG8=',
			verifyLabel: 'Verify Credential'
		},
		{
			date: 'May 2022',
			title: 'CompTIA Security+',
			issuer: 'CompTIA',
			category: 'certification',
			image: 'images/Secplus.jpg',
			imageFit: 'contain',
			alt: 'CompTIA Security+ certification',
			description:
				'Core cybersecurity credential covering threats, vulnerabilities, risk management, cryptography, identity management, and network defense.',
			verifyUrl: 'https://www.credly.com/badges/d63a763c-6bc7-46c9-aeb2-3cdcfd50600e/public_url',
			verifyLabel: 'Verify Credential'
		},
		{
			date: 'February 2022',
			title: 'eLearnSecurity Junior Penetration Tester (eJPT)',
			issuer: 'INE / eLearnSecurity',
			category: 'certification',
			image: 'images/ejpt.jpg',
			imageFit: 'contain',
			alt: 'eJPT certification',
			description:
				'Practical penetration testing exam assessing hands-on host, network, routing, and web application exploitation skills.',
			verifyUrl: 'https://verified.elearnsecurity.com/certificates/5d7e549b-d21a-4b9b-a28f-538c1437ec97',
			verifyLabel: 'Verify Credential'
		},
		{
			date: 'October 2021',
			title: 'CompTIA Network+',
			issuer: 'CompTIA',
			category: 'certification',
			image: 'images/Netplus.jpg',
			imageFit: 'contain',
			alt: 'CompTIA Network+ certification',
			description:
				'Foundational networking certification covering TCP/IP architecture, routing and switching, troubleshooting, and network security.',
			verifyUrl:
				'https://www.credly.com/badges/09a23ea5-91fb-4267-aaf5-8a14a88d14af?source=linked_in_profile',
			verifyLabel: 'Verify Credential'
		},
		{
			date: 'August 2019',
			title: "Commissioning of Star Wars: Galaxy's Edge",
			issuer: 'Walt Disney World — Hollywood Studios',
			category: 'milestone',
			image: 'images/john.jpg',
			imageFit: 'cover',
			imagePosition: 'center top',
			alt: "Luis Ortiz during commissioning of Star Wars: Galaxy's Edge",
			description:
				'Performed electronic maintenance on animatronics, special effects, ride systems, lighting and audio systems, and safety systems while expanding hands-on experience with TCP/IP networking and Linux-based infrastructure. This is both for focused around the initial project stage and steady state operations after commissioning.'
		},
		{
			date: 'February 2015',
			title: 'Nuclear Reactor Operator Qualification — ETN submariner',
			issuer: 'U.S. Navy',
			category: 'milestone',
			image: 'images/nuclear.jpg',
			imageFit: 'cover',
			alt: 'Blue Cherenkov glow inside a nuclear reactor core',
			description:
				'Qualified as a Nuclear Reactor Operator and maintained the Electronics of the Nuclear Reactor Safety systems onboard a Navy submarine.'
		}
	]
};
