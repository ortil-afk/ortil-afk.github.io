/**
 * ============================================================================
 * BLOG & EXTERNAL WRITE-UP LINKS
 * ============================================================================
 * Add links to your CTF write-ups, blog posts, or articles at the TOP of `posts`.
 *
 * COPY-PASTE TEMPLATE FOR AN EXTERNAL BLOG LINK:
 * {
 *   title: 'Post or CTF Write-up Title',
 *   url: 'https://your-blog-link.com/post',  // Opens directly in a new tab
 *   date: 'December 2026',
 *   category: 'ctf',                         // 'ctf' | 'appsec' | 'article'
 *   source: 'Medium',                        // Optional: platform or site name (e.g. 'Medium', 'GitHub', 'Substack')
 *   summary: 'Short 1-2 sentence overview of what this post covers.',
 *   tags: ['Web Application Security', 'Hack The Box'],
 *   image: ''                                // Optional thumbnail inside images/
 * },
 *
 * (Optional: if you ever want a post hosted directly on this site instead of
 * linking out, omit `url` and add a `slug` + `sections` array.)
 */

window.SITE_DATA = window.SITE_DATA || {};

window.SITE_DATA.blog = {
	eyebrow: 'Write-ups & Articles',
	title: 'Blog',
	subtitle:
		'Links to my CTF write-ups, web application security posts, and general security articles published across the web.',
	filters: [
		{ id: 'all', label: 'All Posts' },
		{ id: 'ctf', label: 'CTF Write-ups' },
		{ id: 'appsec', label: 'Web AppSec' },
		{ id: 'article', label: 'Articles' }
	],
	posts: [
		/*
		 * Drop your blog links here using the template above!
		 */
	]
};
