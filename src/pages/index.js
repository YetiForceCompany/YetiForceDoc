/**
 * @copyright YetiForce S.A.
 * @license   YetiForce Public License 5.0 (licenses/LicenseEN.txt or yetiforce.com)
 * @author    Mariusz Krzaczkowski <m.krzaczkowski@yetiforce.com>
 */

import React, { useState } from 'react';
import clsx from 'clsx';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { useHistory } from '@docusaurus/router';
import Translate, { translate } from '@docusaurus/Translate';
import styles from './styles.module.css';

function getSections() {
	return [
		{
			icon: 'ti ti-rocket',
			to: '/introduction/',
			title: translate({ id: 'homepage.section.introduction.title', message: 'Introduction' }),
			description: translate({
				id: 'homepage.section.introduction.description',
				message: 'Requirements, download, installation and everything you need to start working with YetiForce.',
			}),
			links: [
				{ to: '/introduction/requirements/', label: translate({ id: 'homepage.link.requirements', message: 'System requirements' }) },
				{ to: '/introduction/installation-manual', label: translate({ id: 'homepage.link.installation', message: 'Installation' }) },
				{ to: '/introduction/security/', label: translate({ id: 'homepage.link.security', message: 'Security' }) },
			],
		},
		{
			icon: 'ti ti-user',
			to: '/user-guides/',
			title: translate({ id: 'homepage.section.user.title', message: 'User guides' }),
			description: translate({
				id: 'homepage.section.user.description',
				message: 'Day-to-day work with the system: interface, modules, mailbox and practical tutorials.',
			}),
			links: [
				{ to: '/user-guides/interface-guide/', label: translate({ id: 'homepage.link.interfaceGuide', message: 'Interface guide' }) },
				{ to: '/user-guides/mailbox/', label: translate({ id: 'homepage.link.mailbox', message: 'Mailbox' }) },
				{ to: '/user-guides/tutorials', label: translate({ id: 'homepage.link.userTutorials', message: 'Tutorials' }) },
			],
		},
		{
			icon: 'ti ti-settings',
			to: '/administrator-guides/',
			title: translate({ id: 'homepage.section.administrator.title', message: 'Administrator guides' }),
			description: translate({
				id: 'homepage.section.administrator.description',
				message: 'Configuration, permissions, automation, integrations and system tools.',
			}),
			links: [
				{ to: '/administrator-guides/permissions/', label: translate({ id: 'homepage.link.permissions', message: 'Permissions' }) },
				{ to: '/administrator-guides/automation/', label: translate({ id: 'homepage.link.automation', message: 'Automation' }) },
				{ to: '/administrator-guides/integration/', label: translate({ id: 'homepage.link.integration', message: 'Integrations' }) },
			],
		},
		{
			icon: 'ti ti-code',
			to: '/developer-guides/',
			title: translate({ id: 'homepage.section.developer.title', message: 'Developer guides' }),
			description: translate({
				id: 'homepage.section.developer.description',
				message: 'API, CLI, system components, environments and performance optimization.',
			}),
			links: [
				{ to: '/developer-guides/api/', label: translate({ id: 'homepage.link.api', message: 'API' }) },
				{ to: '/developer-guides/system-components/', label: translate({ id: 'homepage.link.systemComponents', message: 'System components' }) },
				{ to: '/developer-guides/environments/', label: translate({ id: 'homepage.link.environments', message: 'Environments' }) },
			],
		},
		{
			icon: 'ti ti-world',
			to: '/portal/',
			title: translate({ id: 'homepage.section.portal.title', message: 'Customer Portal' }),
			description: translate({
				id: 'homepage.section.portal.description',
				message: 'A dedicated tool for communication with customers and partners: orders, tickets and API integration.',
			}),
			links: [],
		},
		{
			icon: 'ti ti-users',
			to: '/contributing/',
			title: translate({ id: 'homepage.section.contributing.title', message: 'Community' }),
			description: translate({
				id: 'homepage.section.contributing.description',
				message: 'Contribute code, translations and documentation, report issues and join discussions.',
			}),
			links: [
				{ to: '/contributing/contributing-code', label: translate({ id: 'homepage.link.contributingCode', message: 'Contributing code' }) },
				{ to: '/contributing/languages', label: translate({ id: 'homepage.link.languages', message: 'Translations' }) },
			],
		},
	];
}

function getQuickLinks() {
	return [
		{ icon: 'ti ti-download', to: '/introduction/download', label: translate({ id: 'homepage.quick.download', message: 'Download' }) },
		{ icon: 'ti ti-server', to: '/introduction/requirements/', label: translate({ id: 'homepage.quick.requirements', message: 'Requirements' }) },
		{ icon: 'ti ti-tool', to: '/introduction/installation-manual', label: translate({ id: 'homepage.quick.installation', message: 'Installation' }) },
		{ icon: 'ti ti-history', to: '/introduction/release-notes-changelog', label: translate({ id: 'homepage.quick.changelog', message: 'Changelog' }) },
		{ icon: 'ti ti-api', to: '/developer-guides/api/', label: translate({ id: 'homepage.quick.api', message: 'API' }) },
		{ icon: 'ti ti-terminal-2', to: '/developer-guides/cli/', label: translate({ id: 'homepage.quick.cli', message: 'CLI' }) },
		{ icon: 'ti ti-building-store', to: '/administrator-guides/marketplace/', label: translate({ id: 'homepage.quick.marketplace', message: 'Marketplace' }) },
		{ icon: 'ti ti-help', to: '/administrator-guides/faq/', label: translate({ id: 'homepage.quick.faq', message: 'Administrator FAQ' }) },
	];
}

function getHelpItems() {
	return [
		{
			icon: 'ti ti-bug',
			href: 'https://github.com/YetiForceCompany/YetiForceCRM/issues',
			title: translate({ id: 'homepage.help.issues.title', message: 'Report an issue' }),
			description: translate({ id: 'homepage.help.issues.description', message: 'Found a bug? Report it on GitHub Issues.' }),
		},
		{
			icon: 'ti ti-messages',
			to: '/contributing/issues-and-discussions',
			title: translate({ id: 'homepage.help.discussions.title', message: 'Discussions' }),
			description: translate({ id: 'homepage.help.discussions.description', message: 'Ask questions and share experience with the community.' }),
		},
		{
			icon: 'ti ti-brand-github',
			href: 'https://github.com/YetiForceCompany/YetiForceCRM',
			title: 'GitHub',
			description: translate({ id: 'homepage.help.github.description', message: 'Source code, releases and project development.' }),
		},
	];
}

function HeroSearch() {
	const [query, setQuery] = useState('');
	const history = useHistory();
	const searchUrl = useBaseUrl('/search');
	const label = translate({ id: 'homepage.search.placeholder', message: 'Search the documentation…' });
	const onSubmit = (e) => {
		e.preventDefault();
		const q = query.trim();
		if (q) {
			history.push(`${searchUrl}?q=${encodeURIComponent(q)}`);
		}
	};
	return (
		<form className={styles.search} onSubmit={onSubmit} role="search">
			<i className={clsx('ti ti-search', styles.searchIcon)} aria-hidden="true" />
			<input
				type="search"
				className={styles.searchInput}
				placeholder={label}
				aria-label={label}
				value={query}
				onChange={(e) => setQuery(e.target.value)}
			/>
			<button type="submit" className={styles.searchButton}>
				<Translate id="homepage.search.button">Search</Translate>
			</button>
		</form>
	);
}

function Hero() {
	const { siteConfig } = useDocusaurusContext();
	return (
		<header className={styles.hero}>
			<div className={clsx('container', styles.heroInner)}>
				<img className={styles.heroLogo} src={useBaseUrl('img/logo/yetiforce-logo-claim-white.png')} alt="YetiForce – open to your needs" width="480" height="109" />
				<h1 className={styles.heroTitle}>{translate({ message: siteConfig.title })}</h1>
				<p className={styles.heroSubtitle}>{translate({ message: siteConfig.tagline })}</p>
				<HeroSearch />
				<div className={styles.heroButtons}>
					<Link className={clsx('button button--lg', styles.heroButton, styles.heroButtonPrimary)} to="/introduction/">
						<Translate id="homepage.hero.getStarted">Get Started</Translate>
					</Link>
					<Link className={clsx('button button--lg', styles.heroButton, styles.heroButtonSecondary)} to="/introduction/demos">
						<Translate id="homepage.hero.demo">Try the demo</Translate>
					</Link>
				</div>
			</div>
		</header>
	);
}

function SectionCard({ icon, to, title, description, links }) {
	return (
		<div className={styles.card}>
			<Link to={to} className={styles.cardHeader}>
				<span className={styles.cardIcon}>
					<i className={icon} aria-hidden="true" />
				</span>
				<h3 className={styles.cardTitle}>{title}</h3>
			</Link>
			<p className={styles.cardDescription}>{description}</p>
			{links.length > 0 && (
				<ul className={styles.cardLinks}>
					{links.map((link) => (
						<li key={link.to}>
							<Link to={link.to}>{link.label}</Link>
						</li>
					))}
				</ul>
			)}
			<Link to={to} className={styles.cardMore}>
				<Translate id="homepage.card.more">Explore section</Translate>
				<i className="ti ti-arrow-right" aria-hidden="true" />
			</Link>
		</div>
	);
}

export default function Home() {
	const { siteConfig } = useDocusaurusContext();
	return (
		<Layout
			title={translate({ message: siteConfig.title })}
			description={translate({ message: 'Official documentation/guide of the YetiForce system' })}
		>
			<Hero />
			<main>
				<section className={styles.section}>
					<div className="container">
						<h2 className={styles.sectionTitle}>
							<Translate id="homepage.sections.title">Choose your path</Translate>
						</h2>
						<p className={styles.sectionLead}>
							<Translate id="homepage.sections.lead">Documentation tailored to your role in the system.</Translate>
						</p>
						<div className={styles.cardGrid}>
							{getSections().map((section) => (
								<SectionCard key={section.to} {...section} />
							))}
						</div>
					</div>
				</section>
				<section className={clsx(styles.section, styles.sectionAlt)}>
					<div className="container">
						<h2 className={styles.sectionTitle}>
							<Translate id="homepage.quick.title">Popular topics</Translate>
						</h2>
						<div className={styles.quickGrid}>
							{getQuickLinks().map((item) => (
								<Link key={item.to} to={item.to} className={styles.quickLink}>
									<i className={item.icon} aria-hidden="true" />
									<span>{item.label}</span>
								</Link>
							))}
						</div>
					</div>
				</section>
				<section className={styles.section}>
					<div className="container">
						<h2 className={styles.sectionTitle}>
							<Translate id="homepage.help.title">Need help?</Translate>
						</h2>
						<div className={styles.helpGrid}>
							{getHelpItems().map((item) => (
								<Link key={item.title} to={item.to} href={item.href} className={styles.helpItem}>
									<i className={item.icon} aria-hidden="true" />
									<div>
										<h3>{item.title}</h3>
										<p>{item.description}</p>
									</div>
								</Link>
							))}
						</div>
					</div>
				</section>
			</main>
		</Layout>
	);
}
