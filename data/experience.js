/**
 * ============================================================================
 * CAREER EXPERIENCE
 * ============================================================================
 * Add your latest jobs or roles at the TOP of the items array below.
 * Education, academies, and lab platforms live separately in data/education.js
 * so they stack cleanly without crowding your work experience grid.
 *
 * COPY-PASTE TEMPLATE FOR NEW ROLES:
 * {
 *   date: 'Month Year - Present',
 *   title: 'Your Role Title',
 *   organization: 'Company or Organization',
 *   category: 'experience',
 *   image: 'images/your-photo.jpg',  // Optional: path inside images/
 *   imageFit: 'cover',               // 'cover' for photos, 'contain' for logos
 *   alt: 'Short description of the image',
 *   summary: 'Concise 1-2 sentence overview of your impact in this role.',
 *   highlights: [                    // Optional bullet points
 *     'Key accomplishment or system built.',
 *     'Measurable impact or technology led.'
 *   ],
 *   tags: ['Penetration Testing', 'Application Security', 'Python'],
 *   link: '',                        // Optional external URL
 *   linkLabel: 'Learn More'          // Optional button label if link is set
 * },
 */

window.SITE_DATA = window.SITE_DATA || {};

window.SITE_DATA.experience = {
	eyebrow: 'Career History',
	title: 'Work Experience',
	items: [
		{
			date: '2023 - Present', // Update with exact start month/year if desired
			title: 'Senior Penetration Tester',
			organization: 'Web App Security & White-Box Source Code Review · Junior to Senior', // Replace with your employer name when ready
			category: 'experience',
			image: 'images/pentest.jpg',
			imageFit: 'cover',
			alt: 'Editorial illustration of a white-hat penetration tester working at a dual-monitor terminal and hardware workbench',
			summary:
				'Started as a Junior Penetration Tester after graduating with my degree and worked up to Senior Penetration Tester, specializing in web application security and white-box source code review alongside broader offensive security and engineering engagements.',
			highlights: [
				'Advanced from Junior to Senior Penetration Tester specializing in web application security, white-box source code review, API testing, and custom exploit development.',
				'Executed hands-on assessments spanning complex web applications, Active Directory, security engineering reviews, and purple team exercises.'
			],
			tags: [
				'Web Application Security',
				'White-Box Source Code Review',
				'API Security',
				'Penetration Testing',
				'Security Engineering',
				'Purple Teaming'
			]
		},
		{
			date: 'April 2022 - August 2022',
			title: 'Information Security Analyst',
			organization: 'Stax Payments',
			category: 'experience',
			image: 'images/stax.png',
			imageFit: 'contain',
			imageTheme: 'stax-purple',
			alt: 'Stax Payments logo',
			summary:
				'Focused on Identity and Access Management (IAM), cloud services security, and vulnerability management for SaaS products while gaining hands-on SIEM experience.',
			highlights: [
				'Built a Python automation system to manage access across 60+ applications and 1,000+ users.',
				'Maintained cloud-based services and performed ongoing vulnerability management across SaaS platforms.',
				'Gained hands-on SIEM experience in Splunk, writing security alerts and supporting log analysis and monitoring.'
			],
			tags: ['IAM', 'Splunk / SIEM', 'Python', 'Cloud Security', 'Vulnerability Management']
		},
		{
			date: 'August 2021 - February 2022',
			title: 'IT System Administrator (Contract)',
			organization: 'RBA',
			category: 'experience',
			image: 'images/rba.jpg',
			imageFit: 'cover',
			alt: 'CFZ wildlife emblem representing IT System Administrator contract work',
			summary:
				'Administered Linux and Windows server environments, virtual machines, email infrastructure, and enterprise identity systems while supporting clients and maintaining network-level security.',
			highlights: [
				'Managed Linux and Windows servers, virtual machine (VM) infrastructure, system backups, and email server administration including migration events.',
				'Wrote Python, PowerShell, and Bash scripts to automate routine system administration, backups, Active Directory, Microsoft Azure, and Office 365 tasks.',
				'Handled help desk escalations, client-level troubleshooting, and network-level security management alongside investigating phishing, web vulnerabilities, and malware.'
			],
			tags: [
				'Python · PowerShell · Bash',
				'Linux & Windows Servers',
				'VM Management',
				'Email Migrations',
				'Backups',
				'Network Security'
			]
		},
		{
			date: 'April 2019 - March 2021',
			title: 'Ride Show Technician',
			organization: 'Walt Disney World',
			category: 'experience',
			image: 'images/pic06.jpg',
			imageFit: 'cover',
			alt: "Star Wars: Galaxy's Edge Millennium Falcon at night in Hollywood Studios",
			summary:
				"Maintained and troubleshot mission-critical ride controls, networked show systems, and animatronics for Star Wars: Galaxy's Edge at Hollywood Studios.",
			highlights: [
				'Diagnosed and repaired industrial control and robotic hardware, including PLCs, VFDs, HVDC power systems, conveyor assemblies, DC servos, and limit/proximity sensors.',
				'Supported Linux and Windows Server systems, network switches and routers, and Python-based software used to run and maintain animatronics.'
			],
			tags: ['PLCs & VFDs', 'Linux & Windows Server', 'Networking', 'Python', 'Robotics']
		},
		{
			date: 'April 2013 - April 2019',
			title: 'Nuclear Reactor Operator & Maintenance Technician',
			organization: 'U.S. Navy',
			category: 'experience',
			image: 'images/pic07.jpg',
			imageFit: 'cover',
			alt: 'U.S. Navy nuclear submarine moored at pier',
			summary:
				'Qualified Nuclear Reactor Operator and electronics technician supporting mission-critical submarine reactor safety and microprocessor systems.',
			tags: ['Critical Infrastructure', 'Safety Systems', 'Electronics']
		}
	]
};
