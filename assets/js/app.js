/**
 * ============================================================================
 * MODULAR PORTFOLIO ENGINE & DYNAMIC SCENE ROUTER
 * ============================================================================
 * Renders all content from data/*.js, manages animated directional scene
 * transitions between navigation tabs, category filtering, scroll reveals,
 * and the certificate/image lightbox modal.
 */

(function () {
	'use strict';

	var DATA = window.SITE_DATA || {};
	var PROFILE = DATA.profile || {};
	var TABS = PROFILE.tabs || [];

	var state = {
		activeTab: 'whoami',
		activePostSlug: null,
		isTransitioning: false,
		filters: {
			whoami: 'all',
			projects: 'all',
			certs: 'all',
			blog: 'all'
		},
		revealObserver: null
	};

	/* ------------------------------------------------------------------------
	 * Utilities
	 * ---------------------------------------------------------------------- */

	function escapeHtml(value) {
		if (value === null || value === undefined) return '';
		return String(value)
			.replace(/&/g, '&amp;')
			.replace(/</g, '&lt;')
			.replace(/>/g, '&gt;')
			.replace(/"/g, '&quot;')
			.replace(/'/g, '&#39;');
	}

	function prefersReducedMotion() {
		return (
			window.matchMedia &&
			window.matchMedia('(prefers-reduced-motion: reduce)').matches
		);
	}

	function getTabConfig(tabId) {
		for (var i = 0; i < TABS.length; i++) {
			if (TABS[i].id === tabId) return TABS[i];
		}
		return TABS[0] || { id: 'whoami', label: 'whoami', headerTitle: 'About Me', pageTitle: 'Luis Ortiz' };
	}

	function getTabIndex(tabId) {
		for (var i = 0; i < TABS.length; i++) {
			if (TABS[i].id === tabId) return i;
		}
		return 0;
	}

	function parseHashRoute() {
		var raw = (window.location.hash || '').replace(/^#\/?/, '').trim();
		var lower = raw.toLowerCase();
		if (lower === 'projects' || lower === 'generic') {
			return { tab: 'projects', postSlug: null };
		}
		if (lower === 'certs' || lower === 'elements' || lower === 'accomplishments') {
			return { tab: 'certs', postSlug: null };
		}
		if (lower === 'blog' || lower === 'writeups') {
			return { tab: 'blog', postSlug: null };
		}
		if (lower.indexOf('blog/') === 0) {
			var slug = decodeURIComponent(raw.slice(5)).trim();
			return { tab: 'blog', postSlug: slug || null };
		}
		if (lower === 'whoami' || lower === 'about' || lower === 'home') {
			return { tab: 'whoami', postSlug: null };
		}
		return null;
	}

	function renderTags(tags) {
		if (!tags || !tags.length) return '';
		return (
			'<ul class="tag-list" aria-label="Skills and technologies">' +
			tags
				.map(function (tag) {
					return '<li class="tag-pill">' + escapeHtml(tag) + '</li>';
				})
				.join('') +
			'</ul>'
		);
	}

	function renderFilterBar(sceneId, filters, items, activeFilter) {
		if (!filters || filters.length <= 1) return '';
		var buttons = filters
			.map(function (filter) {
				var count =
					filter.id === 'all'
						? items.length
						: items.filter(function (item) {
								return item.category === filter.id;
						  }).length;
				var isActive = filter.id === activeFilter;
				return (
					'<button type="button" class="filter-pill' +
					(isActive ? ' is-active' : '') +
					'" data-filter-scene="' +
					escapeHtml(sceneId) +
					'" data-filter-value="' +
					escapeHtml(filter.id) +
					'" aria-pressed="' +
					(isActive ? 'true' : 'false') +
					'">' +
					'<span class="filter-label">' +
					escapeHtml(filter.label) +
					'</span>' +
					'<span class="filter-count">' +
					count +
					'</span>' +
					'</button>'
				);
			})
			.join('');

		return (
			'<div class="scene-toolbar">' +
			'<div class="filter-bar" role="group" aria-label="Filter items">' +
			buttons +
			'</div>' +
			'</div>'
		);
	}

	/* ------------------------------------------------------------------------
	 * Shell Rendering (Intro, Nav, Copyright)
	 * ---------------------------------------------------------------------- */

	function renderIntro() {
		var intro = document.getElementById('intro');
		if (!intro) return;
		intro.innerHTML =
			'<h1>' +
			escapeHtml(PROFILE.name || 'Luis Ortiz') +
			'</h1>' +
			'<p>' +
			escapeHtml(PROFILE.tagline || '') +
			'</p>' +
			'<ul class="actions">' +
			'<li><a href="#header" class="button icon solid solo fa-arrow-down scrolly">Continue</a></li>' +
			'</ul>';
	}

	function renderNav() {
		var nav = document.getElementById('nav');
		if (!nav) return;

		var linksHtml = TABS.map(function (tab, index) {
			var isActive = tab.id === state.activeTab;
			return (
				'<li class="' +
				(isActive ? 'active' : '') +
				'" role="presentation">' +
				'<a href="#' +
				escapeHtml(tab.id) +
				'" data-tab-target="' +
				escapeHtml(tab.id) +
				'" role="tab" aria-selected="' +
				(isActive ? 'true' : 'false') +
				'" tabindex="' +
				(isActive ? '0' : '-1') +
				'" data-tab-index="' +
				index +
				'">' +
				escapeHtml(tab.label) +
				'</a>' +
				'</li>'
			);
		}).join('');

		var socialsHtml = (PROFILE.socials || [])
			.map(function (social) {
				var external = /^https?:\/\//i.test(social.url);
				return (
					'<li>' +
					'<a href="' +
					escapeHtml(social.url) +
					'" class="icon ' +
					escapeHtml(social.icon) +
					'"' +
					(external ? ' target="_blank" rel="noopener noreferrer"' : '') +
					'><span class="label">' +
					escapeHtml(social.label) +
					'</span></a>' +
					'</li>'
				);
			})
			.join('');

		nav.innerHTML =
			'<ul class="links" role="tablist" aria-label="Portfolio sections">' +
			linksHtml +
			'<span class="nav-active-indicator" id="nav-active-indicator" aria-hidden="true"></span>' +
			'</ul>' +
			'<ul class="icons">' +
			socialsHtml +
			'</ul>';

		renderMobileBottomNav();
	}

	function renderMobileBottomNav() {
		var existing = document.getElementById('mobile-bottom-nav');
		if (existing && existing.parentNode) {
			existing.parentNode.removeChild(existing);
		}

		var bar = document.createElement('nav');
		bar.id = 'mobile-bottom-nav';
		bar.className = 'mobile-bottom-nav';
		bar.setAttribute('aria-label', 'Quick section tabs');

		var itemsHtml = TABS.map(function (tab, index) {
			var isActive = tab.id === state.activeTab;
			return (
				'<li class="' +
				(isActive ? 'active' : '') +
				'" role="presentation">' +
				'<a href="#' +
				escapeHtml(tab.id) +
				'" data-tab-target="' +
				escapeHtml(tab.id) +
				'" role="tab" aria-selected="' +
				(isActive ? 'true' : 'false') +
				'" data-tab-index="' +
				index +
				'">' +
				'<i class="' +
				escapeHtml(tab.icon || 'fas fa-circle') +
				'" aria-hidden="true"></i>' +
				'<span>' +
				escapeHtml(tab.mobileLabel || tab.label) +
				'</span>' +
				'</a>' +
				'</li>'
			);
		}).join('');

		bar.innerHTML = '<ul class="mobile-tab-list" role="tablist">' + itemsHtml + '</ul>';
		document.body.appendChild(bar);
	}

	function renderCopyright() {
		var copyright = document.getElementById('copyright');
		if (!copyright) return;
		var year = new Date().getFullYear();
		copyright.innerHTML =
			'<ul>' +
			'<li>&copy; ' +
			year +
			' ' +
			escapeHtml(PROFILE.copyrightName || PROFILE.name || 'Luis Ortiz') +
			'</li>' +
			'<li>Design: <a href="https://html5up.net" target="_blank" rel="noopener noreferrer">HTML5 UP</a></li>' +
			'</ul>';
	}

	/* ------------------------------------------------------------------------
	 * Scene Builders
	 * ---------------------------------------------------------------------- */

	function renderGenericPlatformCard(card) {
		if (!card || !card.platform) return '';
		var accent = card.accent || '#38bdf8';
		var hasProgress =
			card.progress &&
			typeof card.progress.completed === 'number' &&
			typeof card.progress.total === 'number' &&
			card.progress.total > 0;
		var pct = hasProgress
			? Math.max(0, Math.min(100, Math.round((card.progress.completed / card.progress.total) * 100)))
			: 0;

		var progressHtml = hasProgress
			? '<span class="platform-progress-wrap">' +
			  '<span class="platform-progress-track">' +
			  '<span class="platform-progress-fill" style="width:' +
			  pct +
			  '%;"></span>' +
			  '</span>' +
			  '<span class="platform-progress-label">' +
			  escapeHtml(card.progress.completed + ' / ' + card.progress.total + (card.progress.unit ? ' ' + card.progress.unit : '')) +
			  ' (' +
			  pct +
			  '%)</span>' +
			  '</span>'
			: '';

		var inner =
			'<span class="platform-card-icon" aria-hidden="true"><i class="' +
			escapeHtml(card.icon || 'fas fa-terminal') +
			'"></i></span>' +
			'<span class="htb-info">' +
			'<span class="platform-card-name">' +
			escapeHtml(card.platform) +
			'</span>' +
			'<strong class="htb-rank">' +
			escapeHtml(card.status || 'Public Profile') +
			(card.stat
				? ' <span class="htb-global">' + escapeHtml(card.stat) + '</span>'
				: '') +
			'</strong>' +
			progressHtml +
			'</span>' +
			(card.url
				? '<span class="htb-arrow" aria-hidden="true"><i class="fas fa-external-link-alt"></i></span>'
				: '');

		var styleAttr = ' style="--badge-accent:' + escapeHtml(accent) + ';"';
		if (card.url) {
			return (
				'<div class="htb-badge-wrap">' +
				'<a href="' +
				escapeHtml(card.url) +
				'" class="htb-rank-card platform-rank-card"' +
				styleAttr +
				' target="_blank" rel="noopener noreferrer">' +
				inner +
				'</a>' +
				'</div>'
			);
		}
		return (
			'<div class="htb-badge-wrap">' +
			'<div class="htb-rank-card platform-rank-card"' +
			styleAttr +
			'>' +
			inner +
			'</div>' +
			'</div>'
		);
	}

	function renderPlatformBadges(item) {
		var customCardsHtml = '';
		if (item.platformCard) {
			customCardsHtml += renderGenericPlatformCard(item.platformCard);
		}
		if (item.platformCards && item.platformCards.length) {
			customCardsHtml += item.platformCards.map(renderGenericPlatformCard).join('');
		}

		var htbHtml = '';
		if (
			item.htb &&
			item.htb.enabled &&
			(item.htb.profileUrl || item.htb.rank || item.htb.badgeImageUrl || item.htb.userId)
		) {
			var htbProfileUrl =
				item.htb.profileUrl ||
				(item.htb.userId
					? 'https://profile.hackthebox.com/profile/' + encodeURIComponent(item.htb.userId)
					: 'https://profile.hackthebox.com/');

			var htbCardInner =
				'<span class="htb-cube" aria-hidden="true"><i class="fas fa-cube"></i></span>' +
				'<span class="htb-info">' +
				'<span class="htb-platform">Hack The Box' +
				(item.htb.username ? ' · ' + escapeHtml(item.htb.username) : '') +
				'</span>' +
				'<strong class="htb-rank">' +
				escapeHtml(item.htb.rank || 'Public Profile & Stats') +
				(item.htb.globalRank
					? ' <span class="htb-global">' + escapeHtml(item.htb.globalRank) + '</span>'
					: '') +
				'</strong>' +
				'</span>' +
				'<span class="htb-arrow" aria-hidden="true"><i class="fas fa-external-link-alt"></i></span>';

			if (item.htb.badgeImageUrl) {
				htbHtml =
					'<div class="htb-badge-wrap">' +
					'<a href="' +
					escapeHtml(htbProfileUrl) +
					'" class="htb-badge-img-link" target="_blank" rel="noopener noreferrer" aria-label="View Hack The Box profile">' +
					'<img src="' +
					escapeHtml(item.htb.badgeImageUrl) +
					'" alt="Hack The Box rank badge" loading="lazy" onerror="this.parentElement.style.display=\'none\';this.parentElement.nextElementSibling.style.display=\'inline-flex\';" />' +
					'</a>' +
					'<a href="' +
					escapeHtml(htbProfileUrl) +
					'" class="htb-rank-card" style="display:none;" target="_blank" rel="noopener noreferrer">' +
					htbCardInner +
					'</a>' +
					'</div>';
			} else {
				htbHtml =
					'<div class="htb-badge-wrap">' +
					'<a href="' +
					escapeHtml(htbProfileUrl) +
					'" class="htb-rank-card" target="_blank" rel="noopener noreferrer">' +
					htbCardInner +
					'</a>' +
					'</div>';
			}
		}

		var thmHtml = item.tryhackmeUserId
			? '<div class="thm-badge-wrap">' +
			  '<iframe src="https://tryhackme.com/api/v2/badges/public-profile?userPublicId=' +
			  encodeURIComponent(item.tryhackmeUserId) +
			  '" title="TryHackMe public profile badge" loading="lazy" scrolling="no"></iframe>' +
			  '</div>'
			: '';

		if (!customCardsHtml && !htbHtml && !thmHtml) return '';
		return '<div class="platform-badges-row">' + customCardsHtml + htbHtml + thmHtml + '</div>';
	}

	function buildWhoamiScene() {
		var featured = PROFILE.featured || {};
		var expData = DATA.experience || { items: [] };
		var eduData = DATA.education || { items: [] };
		var expItems = expData.items || [];
		var eduItems = eduData.items || [];
		var activeFilter = state.filters.whoami;

		var resumeButtonHtml = featured.resumePdfUrl
			? '<ul class="actions special featured-actions">' +
			  '<li><a href="' +
			  escapeHtml(featured.resumePdfUrl) +
			  '" class="button primary icon solid fa-file-alt" target="_blank" rel="noopener noreferrer">' +
			  escapeHtml(featured.resumeButtonLabel || 'Download Resume') +
			  '</a></li></ul>'
			: '';

		var skillsHtml =
			featured.skills && featured.skills.length
				? '<div class="featured-skills">' + renderTags(featured.skills) + '</div>'
				: '';

		var heroBackdropHtml = featured.heroImage
			? '<div class="featured-bg-layer" style="background-image:url(\'' +
			  escapeHtml(featured.heroImage) +
			  '\');" aria-hidden="true"></div>'
			: '';

		var whoamiFilters = [
			{ id: 'all', label: 'All', count: expItems.length + eduItems.length },
			{ id: 'experience', label: 'Work Experience', count: expItems.length },
			{ id: 'education', label: 'Education & Labs', count: eduItems.length }
		];

		var filterButtonsHtml = whoamiFilters
			.map(function (filter) {
				var isActive = filter.id === activeFilter;
				return (
					'<button type="button" class="filter-pill' +
					(isActive ? ' is-active' : '') +
					'" data-filter-scene="whoami" data-filter-value="' +
					escapeHtml(filter.id) +
					'" aria-pressed="' +
					(isActive ? 'true' : 'false') +
					'">' +
					'<span class="filter-label">' +
					escapeHtml(filter.label) +
					'</span>' +
					'<span class="filter-count">' +
					filter.count +
					'</span>' +
					'</button>'
				);
			})
			.join('');

		return (
			'<article class="post featured' +
			(featured.heroImage ? ' has-hero-backdrop' : '') +
			'">' +
			heroBackdropHtml +
			'<div class="featured-foreground">' +
			'<header class="major">' +
			'<span class="date featured-eyebrow">' +
			escapeHtml(featured.eyebrow || 'Resume') +
			'</span>' +
			(featured.headline
				? '<h2 class="featured-headline">' + escapeHtml(featured.headline) + '</h2>'
				: '') +
			'<p class="featured-summary">' +
			escapeHtml(featured.summary || '') +
			'</p>' +
			'</header>' +
			skillsHtml +
			resumeButtonHtml +
			'</div>' +
			'</article>' +
			'<div class="scene-toolbar">' +
			'<div class="filter-bar" role="group" aria-label="Filter sections">' +
			filterButtonsHtml +
			'</div>' +
			'</div>' +
			'<div class="whoami-body" data-grid-scene="whoami">' +
			buildWhoamiBody(activeFilter) +
			'</div>'
		);
	}

	function buildWhoamiBody(activeFilter) {
		var expData = DATA.experience || { items: [] };
		var eduData = DATA.education || { items: [] };
		var html = '';

		if (activeFilter === 'all' || activeFilter === 'experience') {
			html +=
				'<div class="section-band-header">' +
				'<span class="band-eyebrow">' +
				escapeHtml(expData.eyebrow || 'Career History') +
				'</span>' +
				'<h3>' +
				escapeHtml(expData.title || 'Work Experience') +
				'</h3>' +
				'</div>' +
				'<section class="posts card-grid">' +
				buildExperienceCards(expData.items || []) +
				'</section>';
		}

		if (activeFilter === 'all' || activeFilter === 'education') {
			html +=
				'<div class="section-band-header">' +
				'<span class="band-eyebrow">' +
				escapeHtml(eduData.eyebrow || 'Continuous Learning') +
				'</span>' +
				'<h3>' +
				escapeHtml(eduData.title || 'Education & Hands-On Training') +
				'</h3>' +
				(eduData.subtitle
					? '<p class="band-subtitle">' + escapeHtml(eduData.subtitle) + '</p>'
					: '') +
				'</div>' +
				'<section class="edu-stack" aria-label="Education and Hands-On Training">' +
				buildEducationStack(eduData.items || []) +
				'</section>';
		}

		return html;
	}

	function buildExperienceCards(items) {
		if (!items.length) {
			return '<div class="empty-state"><p>No experience entries yet.</p></div>';
		}

		return items
			.map(function (item, idx) {
				var fitClass = item.imageFit === 'contain' ? 'fit-contain' : 'fit-cover';
				var themeClass = item.imageTheme ? ' theme-' + escapeHtml(item.imageTheme) : '';
				var imgStyle = item.imagePosition
					? ' style="object-position:' + escapeHtml(item.imagePosition) + ';"'
					: '';

				var mediaHtml = item.image
					? '<div class="card-media ' +
					  fitClass +
					  themeClass +
					  '">' +
					  '<img src="' +
					  escapeHtml(item.image) +
					  '" alt="' +
					  escapeHtml(item.alt || item.title) +
					  '" loading="lazy"' +
					  imgStyle +
					  ' />' +
					  '</div>'
					: '';

				var highlightsHtml =
					item.highlights && item.highlights.length
						? '<ul class="card-highlights">' +
						  item.highlights
								.map(function (bullet) {
									return '<li>' + escapeHtml(bullet) + '</li>';
								})
								.join('') +
						  '</ul>'
						: '';

				var linkHtml = item.link
					? '<ul class="actions special card-actions">' +
					  '<li><a href="' +
					  escapeHtml(item.link) +
					  '" class="button small" target="_blank" rel="noopener noreferrer">' +
					  escapeHtml(item.linkLabel || 'Learn More') +
					  '</a></li></ul>'
					: '';

				return (
					'<article class="portfolio-card reveal-item" style="--stagger:' +
					Math.min(idx, 8) +
					';">' +
					'<header class="card-header">' +
					'<span class="date">' +
					escapeHtml(item.date || '') +
					'</span>' +
					'<h2>' +
					escapeHtml(item.title || '') +
					'</h2>' +
					(item.organization
						? '<p class="card-subtitle">' + escapeHtml(item.organization) + '</p>'
						: '') +
					'</header>' +
					mediaHtml +
					'<div class="card-body">' +
					(item.summary ? '<p class="card-summary">' + escapeHtml(item.summary) + '</p>' : '') +
					highlightsHtml +
					renderPlatformBadges(item) +
					'</div>' +
					'<div class="card-footer">' +
					renderTags(item.tags) +
					linkHtml +
					'</div>' +
					'</article>'
				);
			})
			.join('');
	}

	function buildEducationStack(items) {
		if (!items.length) {
			return '<div class="empty-state"><p>No education or training entries yet.</p></div>';
		}

		return items
			.map(function (item, idx) {
				var themeClass = item.imageTheme ? ' theme-' + escapeHtml(item.imageTheme) : '';
				var thumbHtml = item.image
					? '<div class="edu-thumb has-img' +
					  themeClass +
					  '">' +
					  '<img src="' +
					  escapeHtml(item.image) +
					  '" alt="' +
					  escapeHtml(item.alt || item.title) +
					  '" loading="lazy" />' +
					  '</div>'
					: '<div class="edu-thumb has-icon" aria-hidden="true">' +
					  '<i class="' +
					  escapeHtml(item.icon || 'fas fa-graduation-cap') +
					  '"></i>' +
					  '</div>';

				var profileBtnHtml = item.profileUrl
					? '<div class="edu-action">' +
					  '<a href="' +
					  escapeHtml(item.profileUrl) +
					  '" class="button small" target="_blank" rel="noopener noreferrer">' +
					  escapeHtml(item.profileLabel || 'View Profile') +
					  '</a></div>'
					: '';

				return (
					'<article class="edu-row reveal-item" style="--stagger:' +
					Math.min(idx, 8) +
					';">' +
					'<div class="edu-row-aside">' +
					thumbHtml +
					'<div class="edu-meta-stack">' +
					(item.type
						? '<span class="category-chip">' + escapeHtml(item.type) + '</span>'
						: '') +
					'<span class="edu-date">' +
					escapeHtml(item.date || '') +
					'</span>' +
					'</div>' +
					'</div>' +
					'<div class="edu-row-main">' +
					'<header class="edu-row-header">' +
					'<h4>' +
					escapeHtml(item.title || '') +
					'</h4>' +
					(item.organization
						? '<span class="edu-org">' + escapeHtml(item.organization) + '</span>'
						: '') +
					'</header>' +
					(item.summary ? '<p class="edu-summary">' + escapeHtml(item.summary) + '</p>' : '') +
					renderPlatformBadges(item) +
					'<div class="edu-row-footer">' +
					renderTags(item.tags) +
					profileBtnHtml +
					'</div>' +
					'</div>' +
					'</article>'
				);
			})
			.join('');
	}

	function buildProjectsScene() {
		var projData = DATA.projects || { filters: [], items: [] };
		var activeFilter = state.filters.projects;

		var bannerFitClass = projData.bannerFit === 'contain' ? ' scene-banner-logo' : '';
		var bannerHtml = projData.bannerImage
			? '<div class="image main scene-banner' +
			  bannerFitClass +
			  '">' +
			  '<img src="' +
			  escapeHtml(projData.bannerImage) +
			  '" alt="' +
			  escapeHtml(projData.bannerAlt || 'GitHub Projects') +
			  '" loading="eager" />' +
			  '</div>'
			: '';

		var profileBtnHtml = projData.profileUrl
			? '<ul class="actions special featured-actions">' +
			  '<li><a href="' +
			  escapeHtml(projData.profileUrl) +
			  '" class="button icon brands fa-github" target="_blank" rel="noopener noreferrer">Explore GitHub Profile</a></li>' +
			  '</ul>'
			: '';

		var cardsHtml = buildProjectCards(projData.items || [], activeFilter);

		return (
			'<article class="post featured scene-intro-block">' +
			'<header class="major">' +
			'<span class="date">' +
			escapeHtml(projData.eyebrow || 'Open Source') +
			'</span>' +
			'<h2>' +
			escapeHtml(projData.title || 'GitHub Projects') +
			'</h2>' +
			'<p class="featured-summary">' +
			escapeHtml(projData.subtitle || '') +
			'</p>' +
			'</header>' +
			profileBtnHtml +
			bannerHtml +
			'</article>' +
			renderFilterBar('projects', projData.filters, projData.items || [], activeFilter) +
			'<section class="posts card-grid project-grid" data-grid-scene="projects">' +
			cardsHtml +
			'</section>'
		);
	}

	function buildProjectCards(items, activeFilter) {
		var filtered =
			activeFilter === 'all'
				? items
				: items.filter(function (item) {
						return item.category === activeFilter;
				  });

		if (!filtered.length) {
			return '<div class="empty-state"><p>No projects in this category yet.</p></div>';
		}

		return filtered
			.map(function (project, idx) {
				var fitClass = project.imageFit === 'contain' ? 'fit-contain' : 'fit-cover';
				var mediaHtml = project.image
					? '<a href="' +
					  escapeHtml(project.url) +
					  '" class="card-media ' +
					  fitClass +
					  '" target="_blank" rel="noopener noreferrer">' +
					  '<img src="' +
					  escapeHtml(project.image) +
					  '" alt="' +
					  escapeHtml(project.title) +
					  '" loading="lazy" />' +
					  '</a>'
					: '';

				return (
					'<article class="portfolio-card project-card reveal-item" style="--stagger:' +
					Math.min(idx, 8) +
					';">' +
					'<header class="card-header">' +
					'<div class="project-meta-row">' +
					'<span class="category-chip">' +
					escapeHtml(getCategoryLabel(project.category || 'project')) +
					'</span>' +
					(project.language
						? '<span class="lang-chip"><i class="fas fa-code" aria-hidden="true"></i> ' +
						  escapeHtml(project.language) +
						  '</span>'
						: '') +
					'</div>' +
					'<h2><a href="' +
					escapeHtml(project.url) +
					'" target="_blank" rel="noopener noreferrer">' +
					escapeHtml(project.title) +
					'</a></h2>' +
					'</header>' +
					mediaHtml +
					'<div class="card-body">' +
					'<p class="card-summary">' +
					escapeHtml(project.summary || '') +
					'</p>' +
					'</div>' +
					'<div class="card-footer">' +
					renderTags(project.tags) +
					'<ul class="actions special card-actions">' +
					'<li><a href="' +
					escapeHtml(project.url) +
					'" class="button small icon brands fa-github" target="_blank" rel="noopener noreferrer">View Repository</a></li>' +
					'</ul>' +
					'</div>' +
					'</article>'
				);
			})
			.join('');
	}

	function buildCertsScene() {
		var certsData = DATA.certifications || { filters: [], items: [] };
		var activeFilter = state.filters.certs;

		var cardsHtml = buildCertCards(certsData.items || [], activeFilter);

		return (
			'<article class="post featured scene-intro-block">' +
			'<header class="major">' +
			'<span class="date">' +
			escapeHtml(certsData.eyebrow || 'Credentials') +
			'</span>' +
			'<h2>' +
			escapeHtml(certsData.title || 'Certs & Accomplishments') +
			'</h2>' +
			'<p class="featured-summary">' +
			escapeHtml(certsData.subtitle || '') +
			'</p>' +
			'</header>' +
			'</article>' +
			renderFilterBar('certs', certsData.filters, certsData.items || [], activeFilter) +
			'<section class="posts card-grid certs-grid" data-grid-scene="certs">' +
			cardsHtml +
			'</section>'
		);
	}

	function getCategoryLabel(cat) {
		if (cat === 'certification') return 'Certification';
		if (cat === 'ctf') return 'CTF Win';
		if (cat === 'milestone') return 'Milestone';
		if (!cat) return '';
		return String(cat).charAt(0).toUpperCase() + String(cat).slice(1);
	}

	function buildCertCards(items, activeFilter) {
		var filtered =
			activeFilter === 'all'
				? items
				: items.filter(function (item) {
						return item.category === activeFilter;
				  });

		if (!filtered.length) {
			return '<div class="empty-state"><p>No accomplishments in this category yet.</p></div>';
		}

		return filtered
			.map(function (cert, idx) {
				var fitClass = cert.imageFit === 'contain' ? 'fit-contain cert-frame' : 'fit-cover';
				var themeClass = cert.imageTheme ? ' theme-' + escapeHtml(cert.imageTheme) : '';
				var imgStyle = cert.imagePosition
					? ' style="object-position:' + escapeHtml(cert.imagePosition) + ';"'
					: '';

				var mediaHtml = cert.embedUrl
					? '<div class="card-media cert-embed-frame">' +
					  '<iframe src="' +
					  escapeHtml(cert.embedUrl) +
					  '" title="' +
					  escapeHtml(cert.title || 'Credential embed') +
					  '" frameborder="0" allowfullscreen loading="lazy"></iframe>' +
					  '</div>'
					: cert.image
						? '<div class="card-media card-media-trigger ' +
						  fitClass +
						  themeClass +
						  '" role="button" tabindex="0" data-lightbox-src="' +
						  escapeHtml(cert.image) +
						  '" data-lightbox-title="' +
						  escapeHtml(cert.title) +
						  '" data-lightbox-caption="' +
						  escapeHtml((cert.issuer ? cert.issuer + ' · ' : '') + (cert.date || '')) +
						  '" aria-label="Inspect ' +
						  escapeHtml(cert.title) +
						  ' full size">' +
						  '<img src="' +
						  escapeHtml(cert.image) +
						  '" alt="' +
						  escapeHtml(cert.alt || cert.title) +
						  '" loading="eager"' +
						  imgStyle +
						  ' />' +
						  '<span class="zoom-hint" aria-hidden="true"><i class="fas fa-search-plus"></i></span>' +
						  '</div>'
						: cert.badgeCode
							? '<div class="card-media cert-emblem" aria-hidden="true">' +
							  '<div class="cert-emblem-inner">' +
							  '<span class="cert-emblem-icon"><i class="' +
							  escapeHtml(cert.badgeIcon || 'fas fa-shield-alt') +
							  '"></i></span>' +
							  '<span class="cert-emblem-code">' +
							  escapeHtml(cert.badgeCode) +
							  '</span>' +
							  (cert.badgeLabel || cert.issuer
									? '<span class="cert-emblem-issuer">' +
									  escapeHtml(cert.badgeLabel || cert.issuer) +
									  '</span>'
									: '') +
							  '</div>' +
							  '</div>'
							: '';

				var titleHtml = cert.verifyUrl
					? '<a href="' +
					  escapeHtml(cert.verifyUrl) +
					  '" target="_blank" rel="noopener noreferrer">' +
					  escapeHtml(cert.title) +
					  '</a>'
					: escapeHtml(cert.title);

				var actionItems = [];
				if (cert.embedUrl) {
					actionItems.push(
						'<li><button type="button" class="button small icon solid fa-expand" data-lightbox-embed="' +
							escapeHtml(cert.embedUrl) +
							'" data-lightbox-title="' +
							escapeHtml(cert.title) +
							'" data-lightbox-caption="' +
							escapeHtml((cert.issuer ? cert.issuer + ' · ' : '') + (cert.date || '')) +
							'">Expand</button></li>'
					);
				}
				if (cert.verifyUrl) {
					actionItems.push(
						'<li><a href="' +
							escapeHtml(cert.verifyUrl) +
							'" class="button small icon solid fa-certificate" target="_blank" rel="noopener noreferrer">' +
							escapeHtml(cert.verifyLabel || 'Verify Credential') +
							'</a></li>'
					);
				}
				var actionsHtml = actionItems.length
					? '<ul class="actions special card-actions">' + actionItems.join('') + '</ul>'
					: '';

				return (
					'<article class="portfolio-card cert-card reveal-item" style="--stagger:' +
					Math.min(idx, 8) +
					';">' +
					'<header class="card-header">' +
					'<div class="project-meta-row">' +
					'<span class="date">' +
					escapeHtml(cert.date || '') +
					'</span>' +
					(cert.category
						? '<span class="category-chip">' +
						  escapeHtml(getCategoryLabel(cert.category)) +
						  '</span>'
						: '') +
					'</div>' +
					'<h2>' +
					titleHtml +
					'</h2>' +
					(cert.issuer
						? '<p class="card-subtitle">' + escapeHtml(cert.issuer) + '</p>'
						: '') +
					'</header>' +
					mediaHtml +
					(cert.description
						? '<div class="card-body"><p class="card-summary">' +
						  escapeHtml(cert.description) +
						  '</p></div>'
						: '') +
					(actionsHtml ? '<div class="card-footer">' + actionsHtml + '</div>' : '') +
					'</article>'
				);
			})
			.join('');
	}

	function getBlogPosts() {
		return (DATA.blog && DATA.blog.posts) || [];
	}

	function findBlogPost(slug) {
		if (!slug) return null;
		var posts = getBlogPosts();
		for (var i = 0; i < posts.length; i++) {
			if (posts[i].slug === slug) return posts[i];
		}
		return null;
	}

	function getBlogCategoryLabel(cat) {
		if (cat === 'ctf') return 'CTF Write-up';
		if (cat === 'appsec') return 'Web AppSec';
		if (cat === 'article') return 'Article';
		if (cat === 'notes') return 'Notes';
		return getCategoryLabel(cat);
	}

	function estimateReadTime(post) {
		if (post.readTime) return post.readTime;
		var words = (post.summary || '').split(/\s+/).length;
		(post.sections || []).forEach(function (block) {
			if (block.text) words += block.text.split(/\s+/).length;
			if (block.items) {
				block.items.forEach(function (it) {
					words += String(it).split(/\s+/).length;
				});
			}
			if (block.code) words += Math.round(block.code.split(/\s+/).length * 0.5);
		});
		var mins = Math.max(1, Math.round(words / 200));
		return mins + ' min read';
	}

	function renderBlogSections(sections) {
		if (!sections || !sections.length) return '';
		return sections
			.map(function (block) {
				if (block.type === 'heading') {
					return '<h3 class="article-heading">' + escapeHtml(block.text || '') + '</h3>';
				}
				if (block.type === 'paragraph') {
					return '<p class="article-paragraph">' + escapeHtml(block.text || '') + '</p>';
				}
				if (block.type === 'list' && block.items && block.items.length) {
					return (
						'<ul class="card-highlights article-list">' +
						block.items
							.map(function (item) {
								return '<li>' + escapeHtml(item) + '</li>';
							})
							.join('') +
						'</ul>'
					);
				}
				if (block.type === 'code') {
					return (
						'<div class="article-code-block">' +
						'<div class="article-code-header">' +
						'<span class="article-code-meta">' +
						escapeHtml(block.caption || block.language || 'Code') +
						(block.caption && block.language
							? ' <span class="code-lang-tag">' + escapeHtml(block.language) + '</span>'
							: '') +
						'</span>' +
						'<button type="button" class="code-copy-btn" data-copy-code="true">' +
						'<i class="far fa-copy" aria-hidden="true"></i> Copy' +
						'</button>' +
						'</div>' +
						'<pre><code>' +
						escapeHtml(block.code || '') +
						'</code></pre>' +
						'</div>'
					);
				}
				if (block.type === 'callout') {
					return (
						'<aside class="article-callout">' +
						(block.title
							? '<strong class="callout-title">' + escapeHtml(block.title) + '</strong>'
							: '') +
						'<p>' +
						escapeHtml(block.text || '') +
						'</p>' +
						'</aside>'
					);
				}
				if (block.type === 'image' && block.src) {
					return (
						'<figure class="article-figure">' +
						'<img src="' +
						escapeHtml(block.src) +
						'" alt="' +
						escapeHtml(block.alt || block.caption || '') +
						'" loading="lazy" />' +
						(block.caption
							? '<figcaption>' + escapeHtml(block.caption) + '</figcaption>'
							: '') +
						'</figure>'
					);
				}
				return '';
			})
			.join('');
	}

	function buildBlogList(posts, activeFilter) {
		var filtered =
			activeFilter === 'all'
				? posts
				: posts.filter(function (post) {
						return post.category === activeFilter;
				  });

		if (!filtered.length) {
			return (
				'<div class="empty-state">' +
				'<p>Write-ups and articles coming soon.</p>' +
				'</div>'
			);
		}

		return filtered
			.map(function (post, idx) {
				var externalHref = post.url || post.externalUrl || '';
				var isExternal = Boolean(externalHref);
				var postHref = isExternal ? externalHref : '#blog/' + encodeURIComponent(post.slug || '');
				var linkAttrs = isExternal
					? ' target="_blank" rel="noopener noreferrer"'
					: ' data-blog-slug="' + escapeHtml(post.slug || '') + '"';
				var sourceLabel = post.source || post.platform || '';
				var buttonLabel = isExternal
					? post.externalLabel || (sourceLabel ? 'Read on ' + sourceLabel : 'Read Post')
					: 'Read Post';
				var showReadTime = !isExternal || Boolean(post.readTime);

				var thumbHtml = post.image
					? '<a href="' +
					  escapeHtml(postHref) +
					  '" class="blog-row-thumb"' +
					  linkAttrs +
					  '>' +
					  '<img src="' +
					  escapeHtml(post.image) +
					  '" alt="' +
					  escapeHtml(post.title) +
					  '" loading="lazy" />' +
					  '</a>'
					: '';

				return (
					'<article class="blog-row reveal-item" style="--stagger:' +
					Math.min(idx, 8) +
					';">' +
					thumbHtml +
					'<div class="blog-row-main">' +
					'<div class="blog-meta-row">' +
					(post.category
						? '<span class="category-chip">' +
						  escapeHtml(getBlogCategoryLabel(post.category)) +
						  '</span>'
						: '') +
					(sourceLabel
						? '<span class="lang-chip">' + escapeHtml(sourceLabel) + '</span>'
						: '') +
					(post.date
						? '<span class="blog-meta-text">' + escapeHtml(post.date) + '</span>'
						: '') +
					(showReadTime
						? '<span class="blog-meta-dot" aria-hidden="true">&middot;</span>' +
						  '<span class="blog-meta-text">' +
						  escapeHtml(estimateReadTime(post)) +
						  '</span>'
						: '') +
					'</div>' +
					'<h3><a href="' +
					escapeHtml(postHref) +
					'"' +
					linkAttrs +
					'>' +
					escapeHtml(post.title || '') +
					'</a></h3>' +
					(post.summary ? '<p class="blog-summary">' + escapeHtml(post.summary) + '</p>' : '') +
					'<div class="edu-row-footer">' +
					renderTags(post.tags) +
					'<div class="edu-action">' +
					'<a href="' +
					escapeHtml(postHref) +
					'" class="button small' +
					(isExternal ? ' icon solid fa-external-link-alt' : '') +
					'"' +
					linkAttrs +
					'>' +
					escapeHtml(buttonLabel) +
					'</a>' +
					'</div>' +
					'</div>' +
					'</div>' +
					'</article>'
				);
			})
			.join('');
	}

	function buildBlogArticle(post) {
		var posts = getBlogPosts();
		var currentIndex = -1;
		for (var i = 0; i < posts.length; i++) {
			if (posts[i].slug === post.slug) {
				currentIndex = i;
				break;
			}
		}

		var newerPost = currentIndex > 0 ? posts[currentIndex - 1] : null;
		var olderPost = currentIndex >= 0 && currentIndex < posts.length - 1 ? posts[currentIndex + 1] : null;

		var navHtml =
			newerPost || olderPost
				? '<nav class="article-pager" aria-label="Adjacent posts">' +
				  (newerPost
						? '<a href="#blog/' +
						  encodeURIComponent(newerPost.slug) +
						  '" class="article-pager-link" data-blog-slug="' +
						  escapeHtml(newerPost.slug) +
						  '"><span class="pager-dir">&larr; Newer Post</span><strong>' +
						  escapeHtml(newerPost.title) +
						  '</strong></a>'
						: '<span></span>') +
				  (olderPost
						? '<a href="#blog/' +
						  encodeURIComponent(olderPost.slug) +
						  '" class="article-pager-link is-next" data-blog-slug="' +
						  escapeHtml(olderPost.slug) +
						  '"><span class="pager-dir">Older Post &rarr;</span><strong>' +
						  escapeHtml(olderPost.title) +
						  '</strong></a>'
						: '<span></span>') +
				  '</nav>'
				: '';

		var coverHtml = post.image
			? '<div class="article-cover">' +
			  '<img src="' +
			  escapeHtml(post.image) +
			  '" alt="' +
			  escapeHtml(post.title) +
			  '" loading="eager" />' +
			  '</div>'
			: '';

		return (
			'<article class="blog-article-view">' +
			'<div class="article-topbar">' +
			'<button type="button" class="button small icon solid fa-arrow-left" data-blog-back="true">All Posts</button>' +
			'</div>' +
			'<header class="article-header">' +
			'<div class="blog-meta-row">' +
			'<span class="category-chip">' +
			escapeHtml(getBlogCategoryLabel(post.category)) +
			'</span>' +
			(post.platform ? '<span class="lang-chip">' + escapeHtml(post.platform) + '</span>' : '') +
			'<span class="blog-meta-text">' +
			escapeHtml(post.date || '') +
			'</span>' +
			'<span class="blog-meta-dot" aria-hidden="true">&middot;</span>' +
			'<span class="blog-meta-text">' +
			escapeHtml(estimateReadTime(post)) +
			'</span>' +
			'</div>' +
			'<h2>' +
			escapeHtml(post.title || '') +
			'</h2>' +
			(post.summary ? '<p class="article-lead">' + escapeHtml(post.summary) + '</p>' : '') +
			renderTags(post.tags) +
			'</header>' +
			coverHtml +
			'<div class="article-content">' +
			renderBlogSections(post.sections || []) +
			'</div>' +
			navHtml +
			'</article>'
		);
	}

	function buildBlogScene() {
		var blogData = DATA.blog || { filters: [], posts: [] };
		var posts = blogData.posts || [];
		var activePost = findBlogPost(state.activePostSlug);

		if (activePost) {
			return '<div class="blog-stage" id="blog-stage">' + buildBlogArticle(activePost) + '</div>';
		}

		var activeFilter = state.filters.blog;

		return (
			'<div class="blog-stage" id="blog-stage">' +
			'<article class="post featured scene-intro-block">' +
			'<header class="major">' +
			'<span class="date">' +
			escapeHtml(blogData.eyebrow || 'Write-ups & Notes') +
			'</span>' +
			'<h2>' +
			escapeHtml(blogData.title || 'Blog & CTF Write-ups') +
			'</h2>' +
			'<p class="featured-summary">' +
			escapeHtml(blogData.subtitle || '') +
			'</p>' +
			'</header>' +
			'</article>' +
			renderFilterBar('blog', blogData.filters, posts, activeFilter) +
			'<section class="blog-list" data-grid-scene="blog">' +
			buildBlogList(posts, activeFilter) +
			'</section>' +
			'</div>'
		);
	}

	function renderBlogSubView(slug, updateHash) {
		state.activePostSlug = slug || null;
		var post = findBlogPost(state.activePostSlug);
		var blogStage = document.getElementById('blog-stage');

		if (updateHash !== false) {
			var nextHash = post ? '#blog/' + encodeURIComponent(post.slug) : '#blog';
			if (window.location.hash !== nextHash) {
				if (window.history && window.history.pushState) {
					window.history.pushState({ tab: 'blog', postSlug: state.activePostSlug }, '', nextHash);
				} else {
					window.location.hash = nextHash;
				}
			}
		}

		document.title = post
			? post.title + ' | ' + (PROFILE.siteTitleSuffix || 'Luis Ortiz')
			: getTabConfig('blog').pageTitle;

		if (!blogStage) {
			switchScene('blog', { updateHash: false });
			return;
		}

		var swapContent = function () {
			var parent = blogStage.parentElement;
			if (!parent) return;
			parent.innerHTML = buildBlogScene();
			observeRevealItems(parent);
			scrollToNavIfNeeded(true);
		};

		if (prefersReducedMotion()) {
			swapContent();
			return;
		}

		blogStage.classList.add('is-swapping');
		window.setTimeout(function () {
			swapContent();
		}, 170);
	}

	function buildSceneHtml(tabId) {
		if (tabId === 'projects') return buildProjectsScene();
		if (tabId === 'certs') return buildCertsScene();
		if (tabId === 'blog') return buildBlogScene();
		return buildWhoamiScene();
	}

	/* ------------------------------------------------------------------------
	 * Navigation Indicator, Header Morph & Scroll Reveal
	 * ---------------------------------------------------------------------- */

	function updateNavState(tabId) {
		var allTabLinks = document.querySelectorAll('[data-tab-target]');
		allTabLinks.forEach(function (link) {
			var isMatch = link.getAttribute('data-tab-target') === tabId;
			link.setAttribute('aria-selected', isMatch ? 'true' : 'false');
			link.setAttribute('tabindex', isMatch ? '0' : '-1');
			if (link.parentElement) {
				link.parentElement.classList.toggle('active', isMatch);
			}
		});

		positionNavIndicator();
	}

	function positionNavIndicator() {
		var navLinks = document.querySelector('#nav ul.links');
		var indicator = document.getElementById('nav-active-indicator');
		if (!navLinks || !indicator) return;

		var activeItem = navLinks.querySelector('li.active');
		if (!activeItem) {
			indicator.style.opacity = '0';
			return;
		}

		var left = activeItem.offsetLeft;
		var width = activeItem.offsetWidth;
		indicator.style.width = width + 'px';
		indicator.style.transform = 'translateX(' + left + 'px)';
		indicator.style.opacity = '1';
	}

	function updateHeaderLogo(tabId, animate) {
		var logo = document.querySelector('#header .logo');
		var config = getTabConfig(tabId);
		if (!logo) return;

		document.title = config.pageTitle || PROFILE.name || 'Luis Ortiz';

		if (!animate || prefersReducedMotion()) {
			logo.textContent = config.headerTitle || config.label;
			return;
		}

		logo.classList.add('is-swapping');
		window.setTimeout(function () {
			logo.textContent = config.headerTitle || config.label;
			logo.classList.remove('is-swapping');
		}, 170);
	}

	function observeRevealItems(container) {
		if (state.revealObserver) {
			state.revealObserver.disconnect();
		}

		var items = container.querySelectorAll('.reveal-item');
		if (!items.length) return;

		if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
			items.forEach(function (el) {
				el.classList.add('is-visible');
			});
			return;
		}

		state.revealObserver = new IntersectionObserver(
			function (entries) {
				entries.forEach(function (entry) {
					if (entry.isIntersecting) {
						entry.target.classList.add('is-visible');
						state.revealObserver.unobserve(entry.target);
					}
				});
			},
			{
				rootMargin: '0px 0px -40px 0px',
				threshold: 0.06
			}
		);

		items.forEach(function (el) {
			var rect = el.getBoundingClientRect();
			if (rect.top < window.innerHeight + 120) {
				el.classList.add('is-visible');
			} else {
				state.revealObserver.observe(el);
			}
		});
	}

	function closeMobileNavPanel() {
		if (document.body.classList.contains('is-navPanel-visible')) {
			document.body.classList.remove('is-navPanel-visible');
		}
	}

	function scrollToNavIfNeeded(forceScrollToNav) {
		var nav = document.getElementById('nav');
		var header = document.getElementById('header');
		var anchor = header || nav;
		if (!anchor) return;

		var headerRect = anchor.getBoundingClientRect();
		var navVisible = Boolean(nav && nav.offsetParent !== null);
		var refRect = navVisible ? nav.getBoundingClientRect() : headerRect;
		var targetTop = Math.max(0, window.pageYOffset + headerRect.top + 12);

		// Scroll cleanly to #header/#nav if user clicked from far below the tabs,
		// or if jumping from the intro hero to a secondary tab.
		if (forceScrollToNav || refRect.top < -40 || refRect.top > window.innerHeight * 0.65) {
			window.scrollTo({
				top: targetTop,
				behavior: prefersReducedMotion() ? 'auto' : 'smooth'
			});
		}
	}

	/* ------------------------------------------------------------------------
	 * Animated Scene Switcher
	 * ---------------------------------------------------------------------- */

	function switchScene(targetTabId, options) {
		options = options || {};
		var config = getTabConfig(targetTabId);
		var nextId = config.id;
		var stage = document.getElementById('scene-stage');
		if (!stage) return;

		closeMobileNavPanel();

		// Clicking already-active tab: scroll gently to header/top.
		if (nextId === state.activeTab && !options.initial) {
			if (nextId === 'whoami') {
				window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
			} else {
				scrollToNavIfNeeded(true);
			}
			return;
		}

		var prevIndex = getTabIndex(state.activeTab);
		var nextIndex = getTabIndex(nextId);
		var direction = nextIndex >= prevIndex ? 'forward' : 'backward';

		state.activeTab = nextId;

		if (options.updateHash !== false) {
			var nextHash = '#' + nextId;
			if (window.location.hash !== nextHash) {
				if (window.history && window.history.pushState) {
					window.history.pushState({ tab: nextId }, '', nextHash);
				} else {
					window.location.hash = nextHash;
				}
			}
		}

		updateNavState(nextId);
		updateHeaderLogo(nextId, !options.initial);

		// Initial mount or reduced motion: swap immediately without directional animation.
		if (options.initial || prefersReducedMotion()) {
			stage.innerHTML =
				'<div class="scene-pane is-active" id="scene-' +
				escapeHtml(nextId) +
				'" role="tabpanel">' +
				buildSceneHtml(nextId) +
				'</div>';
			observeRevealItems(stage);
			if (options.scrollToContent) {
				window.setTimeout(function () {
					scrollToNavIfNeeded(true);
				}, 180);
			}
			return;
		}

		// Clean up any in-flight leaving panes if user clicks rapidly.
		var staleLeaving = stage.querySelectorAll('.scene-pane.is-leaving');
		staleLeaving.forEach(function (node) {
			if (node.parentNode) node.parentNode.removeChild(node);
		});

		var currentPane = stage.querySelector('.scene-pane.is-active');
		var startHeight = currentPane ? currentPane.offsetHeight : stage.offsetHeight;
		stage.style.height = startHeight + 'px';
		stage.classList.add('is-animating');

		// Prepare incoming pane off-offset.
		var incomingPane = document.createElement('div');
		incomingPane.className = 'scene-pane is-entering dir-' + direction;
		incomingPane.id = 'scene-' + nextId;
		incomingPane.setAttribute('role', 'tabpanel');
		incomingPane.innerHTML = buildSceneHtml(nextId);
		stage.appendChild(incomingPane);

		// Measure target height before starting transition.
		var endHeight = incomingPane.offsetHeight;

		// Force style flush so transitions trigger reliably.
		void incomingPane.offsetWidth;

		// Trigger smooth height + directional crossfade simultaneously.
		stage.style.height = endHeight + 'px';

		if (currentPane) {
			currentPane.classList.remove('is-active');
			currentPane.classList.add('is-leaving', 'dir-' + direction);
		}

		incomingPane.classList.remove('is-entering');
		incomingPane.classList.add('is-active');
		observeRevealItems(incomingPane);

		// Bring #nav into clear view if needed.
		scrollToNavIfNeeded(nextId !== 'whoami' && window.pageYOffset < 160);

		window.setTimeout(function () {
			if (currentPane && currentPane.parentNode) {
				currentPane.parentNode.removeChild(currentPane);
			}
			incomingPane.classList.remove('dir-forward', 'dir-backward');
			stage.style.height = '';
			stage.classList.remove('is-animating');
			observeRevealItems(incomingPane);
		}, 430);
	}

	/* ------------------------------------------------------------------------
	 * In-Scene Category Filtering with Smooth Grid Transition
	 * ---------------------------------------------------------------------- */

	function applyFilter(sceneId, filterValue) {
		if (state.filters[sceneId] === filterValue) return;
		state.filters[sceneId] = filterValue;

		// Update pill active state.
		var buttons = document.querySelectorAll('[data-filter-scene="' + sceneId + '"]');
		buttons.forEach(function (btn) {
			var match = btn.getAttribute('data-filter-value') === filterValue;
			btn.classList.toggle('is-active', match);
			btn.setAttribute('aria-pressed', match ? 'true' : 'false');
		});

		var grid = document.querySelector('[data-grid-scene="' + sceneId + '"]');
		if (!grid) return;

		var renderCards = function () {
			if (sceneId === 'whoami') {
				return buildWhoamiBody(filterValue);
			}
			if (sceneId === 'projects') {
				return buildProjectCards((DATA.projects || {}).items || [], filterValue);
			}
			if (sceneId === 'blog') {
				return buildBlogList(getBlogPosts(), filterValue);
			}
			return buildCertCards((DATA.certifications || {}).items || [], filterValue);
		};

		if (prefersReducedMotion()) {
			grid.innerHTML = renderCards();
			observeRevealItems(grid);
			return;
		}

		grid.classList.add('is-filtering');
		window.setTimeout(function () {
			grid.innerHTML = renderCards();
			void grid.offsetWidth;
			grid.classList.remove('is-filtering');
			observeRevealItems(grid);
		}, 170);
	}

	/* ------------------------------------------------------------------------
	 * Certificate / Image Lightbox Modal
	 * ---------------------------------------------------------------------- */

	function ensureLightbox() {
		var modal = document.getElementById('cert-lightbox');
		if (modal) return modal;

		modal = document.createElement('div');
		modal.id = 'cert-lightbox';
		modal.className = 'lightbox-overlay';
		modal.setAttribute('role', 'dialog');
		modal.setAttribute('aria-modal', 'true');
		modal.setAttribute('aria-hidden', 'true');
		modal.innerHTML =
			'<div class="lightbox-dialog">' +
			'<button type="button" class="lightbox-close" aria-label="Close preview">&times;</button>' +
			'<figure class="lightbox-figure">' +
			'<img class="lightbox-img" src="" alt="" />' +
			'<iframe class="lightbox-embed" src="" title="Credential preview" frameborder="0" allowfullscreen></iframe>' +
			'<figcaption class="lightbox-meta">' +
			'<strong class="lightbox-title"></strong>' +
			'<span class="lightbox-caption"></span>' +
			'</figcaption>' +
			'</figure>' +
			'</div>';

		document.body.appendChild(modal);
		return modal;
	}

	function openLightbox(src, title, caption, isEmbed) {
		var modal = ensureLightbox();
		var img = modal.querySelector('.lightbox-img');
		var embed = modal.querySelector('.lightbox-embed');
		var titleEl = modal.querySelector('.lightbox-title');
		var captionEl = modal.querySelector('.lightbox-caption');

		if (isEmbed) {
			img.style.display = 'none';
			img.removeAttribute('src');
			embed.style.display = 'block';
			embed.src = src;
			embed.title = title || 'Credential preview';
		} else {
			embed.style.display = 'none';
			embed.removeAttribute('src');
			img.style.display = 'block';
			img.src = src;
			img.alt = title || '';
		}

		titleEl.textContent = title || '';
		captionEl.textContent = caption || '';

		modal.setAttribute('aria-hidden', 'false');
		modal.classList.add('is-open');
		document.body.classList.add('has-lightbox');

		var closeBtn = modal.querySelector('.lightbox-close');
		if (closeBtn) closeBtn.focus();
	}

	function closeLightbox() {
		var modal = document.getElementById('cert-lightbox');
		if (!modal || !modal.classList.contains('is-open')) return;
		var embed = modal.querySelector('.lightbox-embed');
		if (embed) embed.removeAttribute('src');
		modal.classList.remove('is-open');
		modal.setAttribute('aria-hidden', 'true');
		document.body.classList.remove('has-lightbox');
	}

	/* ------------------------------------------------------------------------
	 * Event Wiring & Boot
	 * ---------------------------------------------------------------------- */

	function bindEvents() {
		document.addEventListener('click', function (event) {
			// Tab link clicks (desktop #nav and mobile #navPanel).
			var tabLink = event.target.closest('[data-tab-target]');
			if (tabLink) {
				event.preventDefault();
				var targetTab = tabLink.getAttribute('data-tab-target');
				if (targetTab === 'blog' && state.activeTab === 'blog' && state.activePostSlug) {
					renderBlogSubView(null, true);
					return;
				}
				if (targetTab !== 'blog') {
					state.activePostSlug = null;
				} else {
					state.activePostSlug = null;
				}
				switchScene(targetTab, { updateHash: true });
				return;
			}

			// Blog post open clicks.
			var blogLink = event.target.closest('[data-blog-slug]');
			if (blogLink) {
				event.preventDefault();
				var slug = blogLink.getAttribute('data-blog-slug');
				if (state.activeTab !== 'blog') {
					state.activePostSlug = slug;
					switchScene('blog', { updateHash: false });
					if (window.history && window.history.pushState) {
						window.history.pushState({ tab: 'blog', postSlug: slug }, '', '#blog/' + encodeURIComponent(slug));
					}
					var opened = findBlogPost(slug);
					if (opened) {
						document.title = opened.title + ' | ' + (PROFILE.siteTitleSuffix || 'Luis Ortiz');
					}
				} else {
					renderBlogSubView(slug, true);
				}
				return;
			}

			// Blog "All Posts" back button.
			var blogBack = event.target.closest('[data-blog-back]');
			if (blogBack) {
				event.preventDefault();
				renderBlogSubView(null, true);
				return;
			}

			// Code block copy button inside blog articles.
			var copyBtn = event.target.closest('[data-copy-code]');
			if (copyBtn) {
				var block = copyBtn.closest('.article-code-block');
				var codeEl = block ? block.querySelector('code') : null;
				if (codeEl && navigator.clipboard && navigator.clipboard.writeText) {
					navigator.clipboard.writeText(codeEl.textContent || '').then(function () {
						copyBtn.innerHTML = '<i class="fas fa-check" aria-hidden="true"></i> Copied';
						window.setTimeout(function () {
							copyBtn.innerHTML = '<i class="far fa-copy" aria-hidden="true"></i> Copy';
						}, 1600);
					});
				}
				return;
			}

			// Header logo click returns to whoami top smoothly.
			var headerLogo = event.target.closest('#header .logo');
			if (headerLogo) {
				event.preventDefault();
				switchScene('whoami', { updateHash: true });
				window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
				return;
			}

			// Filter pill clicks.
			var filterBtn = event.target.closest('[data-filter-scene]');
			if (filterBtn) {
				applyFilter(
					filterBtn.getAttribute('data-filter-scene'),
					filterBtn.getAttribute('data-filter-value')
				);
				return;
			}

			// Lightbox trigger clicks (image or credential iframe embed).
			var embedTrigger = event.target.closest('[data-lightbox-embed]');
			if (embedTrigger) {
				openLightbox(
					embedTrigger.getAttribute('data-lightbox-embed'),
					embedTrigger.getAttribute('data-lightbox-title'),
					embedTrigger.getAttribute('data-lightbox-caption'),
					true
				);
				return;
			}

			var trigger = event.target.closest('[data-lightbox-src]');
			if (trigger) {
				openLightbox(
					trigger.getAttribute('data-lightbox-src'),
					trigger.getAttribute('data-lightbox-title'),
					trigger.getAttribute('data-lightbox-caption'),
					false
				);
				return;
			}

			// Lightbox close button or backdrop click.
			if (
				event.target.closest('.lightbox-close') ||
				event.target.classList.contains('lightbox-overlay')
			) {
				closeLightbox();
			}
		});

		// Keyboard navigation for tabs, lightbox triggers, & Escape for lightbox.
		document.addEventListener('keydown', function (event) {
			if (event.key === 'Escape') {
				closeLightbox();
				return;
			}

			if (
				(event.key === 'Enter' || event.key === ' ') &&
				document.activeElement &&
				document.activeElement.hasAttribute('data-lightbox-src')
			) {
				event.preventDefault();
				openLightbox(
					document.activeElement.getAttribute('data-lightbox-src'),
					document.activeElement.getAttribute('data-lightbox-title'),
					document.activeElement.getAttribute('data-lightbox-caption')
				);
				return;
			}

			var focusedTab = document.activeElement && document.activeElement.closest('[data-tab-target]');
			if (focusedTab && (event.key === 'ArrowRight' || event.key === 'ArrowLeft')) {
				event.preventDefault();
				var idx = getTabIndex(state.activeTab);
				var nextIdx =
					event.key === 'ArrowRight'
						? (idx + 1) % TABS.length
						: (idx - 1 + TABS.length) % TABS.length;
				var nextTab = TABS[nextIdx];
				switchScene(nextTab.id, { updateHash: true });
				var nextEl = document.querySelector('#nav [data-tab-target="' + nextTab.id + '"]');
				if (nextEl) nextEl.focus();
			}
		});

		// Browser Back / Forward support.
		function syncFromHash() {
			var route = parseHashRoute() || { tab: 'whoami', postSlug: null };
			if (route.tab !== state.activeTab) {
				state.activePostSlug = route.postSlug;
				switchScene(route.tab, { updateHash: false });
				if (route.tab === 'blog' && route.postSlug) {
					var p = findBlogPost(route.postSlug);
					if (p) document.title = p.title + ' | ' + (PROFILE.siteTitleSuffix || 'Luis Ortiz');
				}
			} else if (route.tab === 'blog' && route.postSlug !== state.activePostSlug) {
				renderBlogSubView(route.postSlug, false);
			}
		}

		window.addEventListener('popstate', syncFromHash);
		window.addEventListener('hashchange', syncFromHash);

		window.addEventListener('resize', function () {
			positionNavIndicator();
		});
	}

	function init() {
		var initialRoute = parseHashRoute() || { tab: 'whoami', postSlug: null };
		state.activeTab = initialRoute.tab;
		state.activePostSlug = initialRoute.postSlug;

		renderIntro();
		renderNav();
		renderCopyright();
		bindEvents();

		switchScene(initialRoute.tab, {
			initial: true,
			updateHash: false,
			scrollToContent: initialRoute.tab !== 'whoami'
		});

		if (initialRoute.tab === 'blog' && initialRoute.postSlug) {
			var initialPost = findBlogPost(initialRoute.postSlug);
			if (initialPost) {
				document.title = initialPost.title + ' | ' + (PROFILE.siteTitleSuffix || 'Luis Ortiz');
			}
		}

		// Reposition sliding tab indicator once layout & web fonts finish loading.
		window.setTimeout(positionNavIndicator, 150);
		window.addEventListener('load', positionNavIndicator);
		if (document.fonts && document.fonts.ready) {
			document.fonts.ready.then(positionNavIndicator);
		}
	}

	if (document.getElementById('scene-stage')) {
		init();
	} else {
		document.addEventListener('DOMContentLoaded', init);
	}
})();
