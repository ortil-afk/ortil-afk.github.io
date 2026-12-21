/**
 * ============================================================================
 * GITHUB PROJECTS
 * ============================================================================
 * Add new repositories at the TOP of the items array below.
 *
 * COPY-PASTE TEMPLATE FOR NEW PROJECTS:
 * {
 *   title: 'Project Name',
 *   url: 'https://github.com/ortil-afk/repo-name',
 *   category: 'security',            // 'security' | 'automation' | 'networking' | 'hardware'
 *   language: 'Python',              // Primary language badge
 *   summary: 'What the project does and the problem it solves.',
 *   tags: ['Python', 'Offensive Security'],
 *   image: '',                       // Optional: 'images/project-screenshot.png'
 *   imageFit: 'cover'
 * },
 */

window.SITE_DATA = window.SITE_DATA || {};

window.SITE_DATA.projects = {
	eyebrow: 'Open Source & Tooling',
	title: 'GitHub Projects',
	subtitle:
		'A collection of security utilities, automation scripts, and hardware tools I have built. Select any project to open the repository on GitHub.',
	bannerImage: 'images/github.jpg',
	bannerFit: 'contain',
	bannerAlt: 'GitHub logo',
	profileUrl: 'https://github.com/ortil-afk',
	filters: [
		{ id: 'all', label: 'All Projects' },
		{ id: 'security', label: 'Security' },
		{ id: 'automation', label: 'Automation' },
		{ id: 'networking', label: 'Networking' },
		{ id: 'hardware', label: 'Hardware' }
	],
	items: [
		{
			title: 'SecTools',
			url: 'https://github.com/luort4/SecTools',
			category: 'security',
			language: 'Python',
			summary:
				'Identity and Access Management automation toolkit built with Requests, Selenium, and Pandas. Eliminated repetitive manual provisioning workflows, saving roughly 20 work hours per cycle.',
			tags: ['IAM', 'Selenium', 'Pandas', 'Requests', 'Automation']
		},
		{
			title: 'modRockyou.py',
			url: 'https://github.com/ortil-afk/modRockyou.py',
			category: 'security',
			language: 'Python',
			summary:
				'Lightweight wordlist filter for extracting passwords matching exact, minimum, or maximum character lengths from rockyou.txt. Speeds up CTF brute-forcing and hash cracking when password policies are known.',
			tags: ['CTF', 'Password Cracking', 'Wordlists', 'CLI']
		},
		{
			title: 'RouterConfigpkt.py',
			url: 'https://github.com/ortil-afk/routerConfigpkt',
			category: 'networking',
			language: 'Python',
			summary:
				'Configuration generator for Cisco Packet Tracer routers and switches. Streamlines multi-device network lab builds, cutting repetitive setup time from hours down to minutes.',
			tags: ['Cisco', 'Packet Tracer', 'Network Automation']
		},
		{
			title: 'Gam_Gam',
			url: 'https://github.com/luort4/Gam_Gam',
			category: 'automation',
			language: 'Python',
			summary:
				'Wrapper script for GAMADV-XTD3 designed to automate Google Workspace administration, with a primary focus on managing security group configurations reliably at scale.',
			tags: ['Google Workspace', 'GAMADV-XTD3', 'Security Groups']
		},
		{
			title: 'Animation Config Helper — Flipper Zero',
			url: 'https://github.com/ortil-afk/manifest_helper',
			category: 'hardware',
			language: 'Python',
			summary:
				'Utility for generating Flipper Zero manifest.txt configuration files for custom animations, making it quick to add multiple animation packs and tune display parameters.',
			tags: ['Flipper Zero', 'Hardware', 'Manifest Generator']
		}
	]
};
