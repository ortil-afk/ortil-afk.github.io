/**
 * ============================================================================
 * PROFILE & SITE CONFIGURATION
 * ============================================================================
 * Edit this file to update your headline, bio, skills, navigation tabs,
 * resume link, and social links. No HTML editing required.
 */

window.SITE_DATA = window.SITE_DATA || {};

window.SITE_DATA.profile = {
	name: 'Luis Ortiz',
	tagline: 'Electronics Tinkerer, with a passion for Ethical Hacking and learning',
	siteTitleSuffix: 'Luis Ortiz',
	copyrightName: 'Luis Ortiz',

	/**
	 * Top navigation tabs.
	 * Each tab corresponds to a scene rendered inside #main.
	 */
	tabs: [
		{
			id: 'whoami',
			label: 'whoami',
			mobileLabel: 'whoami',
			icon: 'fas fa-user-secret',
			headerTitle: 'whoami',
			pageTitle: 'whoami | Luis Ortiz'
		},
		{
			id: 'certs',
			label: 'Certs and Accomplishments',
			mobileLabel: 'Certs',
			icon: 'fas fa-certificate',
			headerTitle: 'Certs and Accomplishments',
			pageTitle: 'Certs and Accomplishments | Luis Ortiz'
		},
		{
			id: 'projects',
			label: 'GitHub Projects', // Ready to rename to 'Projects' anytime
			mobileLabel: 'Projects',
			icon: 'fab fa-github',
			headerTitle: 'GitHub Projects',
			pageTitle: 'GitHub Projects | Luis Ortiz'
		},
		{
			id: 'blog',
			label: 'Blog',
			mobileLabel: 'Blog',
			icon: 'fas fa-pen-nib',
			headerTitle: 'Blog',
			pageTitle: 'Blog | Luis Ortiz'
		}
	],

	/**
	 * Social links displayed in the navigation bar and mobile menu.
	 * Icon classes use Font Awesome 5 (e.g., "brands fa-linkedin", "solid fa-envelope").
	 */
	socials: [
		{
			label: 'LinkedIn',
			url: 'https://www.linkedin.com/in/luis-ortiz-74a9721a6/',
			icon: 'brands fa-linkedin'
		},
		{
			label: 'GitHub',
			url: 'https://github.com/ortil-afk',
			icon: 'brands fa-github'
		}
		/*
		 * Uncomment and customize to add more social/contact icons:
		 * {
		 *   label: 'Email',
		 *   url: 'mailto:you@example.com',
		 *   icon: 'solid fa-envelope'
		 * }
		 */
	],

	/**
	 * Featured intro card at the top of the "whoami" tab.
	 * Update summary, skills, or add a resumePdfUrl anytime.
	 */
	featured: {
		eyebrow: 'Resume',
		headline: '',
		summary:
			'Navy Veteran & Penetration Tester specializing in web application security, hands-on offensive testing, and security engineering. Passionate about web applications, hardware, and purple teaming, with a growing focus on threat hunting.',
		heroImage: 'images/pic01.jpg',
		heroAlt: 'Terminal window displaying whoami returning root',

		/**
		 * Optional: Drop a resume PDF in this repo (e.g. "assets/Luis_Ortiz_Resume.pdf")
		 * and set resumePdfUrl to show a Download Resume button automatically.
		 */
		resumePdfUrl: '',
		resumeButtonLabel: 'Download Resume',

		/**
		 * Core focus areas shown as clean skill tags below your summary.
		 */
		skills: [
			'Web Application Security',
			'White-Box Code Review',
			'Penetration Testing',
			'Security Engineering',
			'Purple Teaming',
			'Threat Hunting',
			'Active Directory',
			'Python & PowerShell'
		]
	}
};
