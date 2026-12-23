/**
 * ============================================================================
 * EDUCATION, ACADEMIES & HANDS-ON TRAINING PLATFORMS
 * ============================================================================
 * Rendered as a clean, compact vertical stack below Work Experience so you
 * can add degrees, lab platforms, and academies without crowding the job grid.
 *
 * COPY-PASTE TEMPLATE FOR NEW EDUCATION / TRAINING ENTRIES:
 * {
 *   date: 'Year - Present',
 *   title: 'Program, Academy, or Degree Title',
 *   organization: 'Institution or Platform Name',
 *   type: 'Training',                // e.g. 'Degree' | 'Academy' | 'Hands-On Labs' | 'CTF & Labs'
 *   icon: 'fas fa-laptop-code',      // Font Awesome icon shown when no image is set
 *   image: '',                       // Optional: 'images/logo.jpg'
 *   imageTheme: '',                  // Optional: 'brand-blue' | 'light'
 *   alt: '',
 *   summary: 'Concise 1-2 sentence overview of what you focus on here.',
 *   tags: ['Web Security', 'Code Review'],
 *   profileUrl: '',                  // Optional link to your public profile or platform
 *   profileLabel: 'View Profile'     // Optional button text
 * },
 */

window.SITE_DATA = window.SITE_DATA || {};

window.SITE_DATA.education = {
	eyebrow: 'Continuous Learning',
	title: 'Education & Hands-On Training',
	subtitle:
		'Formal cybersecurity degree paired with ongoing offensive security labs, web exploitation academies, and CTF platforms.',
	items: [
		{
			date: 'October 2020 - January 2023',
			title: 'B.S. in Cyber & Information Security Technology',
			organization: 'ECPI University',
			type: 'Degree',
			icon: 'fas fa-graduation-cap',
			image: 'images/pic02.jpg',
			imageTheme: 'brand-blue',
			alt: 'ECPI University logo',
			summary:
				"Bachelor's degree in Cyber and Information Security Technology combining networking, systems administration, and hands-on offensive security coursework.",
			tags: ['Cybersecurity', 'Networking', 'Systems Security']
		},
		{
			date: 'Ongoing',
			title: 'PortSwigger Web Security Academy',
			organization: 'PortSwigger',
			type: 'Academy',
			icon: 'fas fa-bug',
			image: '', // Optional: add a logo/photo in images/ when ready
			alt: '',
			summary:
				'Hands-on web application security labs covering authentication bypasses, SQL injection, XSS, SSRF, deserialization, access control flaws, and Burp Suite Pro workflows while working toward the Burp Suite Certified Practitioner (BSCP) certification.',
			tags: ['BSCP In Progress', 'Web Application Security', 'Burp Suite Pro', 'OWASP']
		},
		{
			date: 'Ongoing',
			title: 'PentesterLab',
			organization: 'PentesterLab',
			type: 'Hands-On Labs',
			icon: 'fas fa-code',
			image: '', // Optional: add a logo/photo in images/ when ready
			alt: '',
			summary:
				'Practical offensive web security and white-box code review exercises focused on vulnerability chaining, authentication/cryptography flaws, and real-world exploit development.',
			tags: ['Code Review', 'Web Exploitation', 'White-Box Testing', 'AppSec'],
			platformCard: {
				platform: 'PentesterLab',
				status: 'Public Profile & Badges',
				stat: '',          // Optional, e.g. 'Pro' or '15 Badges'
				icon: 'fas fa-terminal',
				accent: '#38bdf8',
				url: 'https://pentesterlab.com/profile/44f9075d6fbf6171eb391f16f3',
				progress: {
					completed: null, // Optional: completed exercises or badges count
					total: null,
					unit: 'badges'
				}
			}
		},
		{
			date: 'March 2020 - Present',
			title: 'Capture the Flag & Lab Practice',
			organization: 'Hack The Box · TryHackMe · CryptoHack',
			type: 'CTF & Labs',
			icon: 'fas fa-flag',
			image: '',
			alt: '',
			summary:
				'Active lab training on Hack The Box and expanding cryptography challenges on CryptoHack, building on early foundations from TryHackMe across Linux, Windows, web apps, Active Directory, and IoT.',
			tags: ['Hack The Box', 'TryHackMe', 'CryptoHack', 'Active Directory', 'Linux & Windows'],
			htb: {
				enabled: true,
				username: '',
				userId: '',
				rank: '',           // Optional: e.g. 'Pro Hacker', 'Elite Hacker', 'Guru'
				globalRank: '',     // Optional: e.g. '#350'
				profileUrl: 'https://profile.hackthebox.com/profile/019e3dd8-71c1-72bb-b5a7-61886eee183c',
				badgeImageUrl: ''
			},
			platformCard: {
				platform: 'CryptoHack',
				status: 'Public Profile',
				stat: '',           // Optional: add score/rank later if desired
				icon: 'fas fa-key',
				accent: '#f2c94c',
				url: 'https://cryptohack.org/user/buggy/'
			},
			tryhackmeUserId: '178164'
		}
	]
};
