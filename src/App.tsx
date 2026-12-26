import { createContext, useContext, useEffect, useRef, useState, type ChangeEvent, type MouseEvent, type ReactNode } from "react";
import { useTranslation } from "react-i18next";

import i18n, {
    defaultLocale,
    isSupportedLocale,
    localeNames,
    supportedLocales,
    type Locale,
    type PageId,
} from "./i18n";

type InfoSection = {
    title: string;
    body: string;
};

type RouteState = {
    locale: Locale;
    page: PageId;
};

const supportEmail = "yuzhen23@icloud.com";

const parseRoute = (pathname: string): RouteState => {
    const segments = pathname.replace(/\/+$/, "").split("/").filter(Boolean);
    const locale = isSupportedLocale(segments[0]) ? segments[0] : defaultLocale;
    const pageSegment = locale === defaultLocale && segments[0] !== defaultLocale ? segments[0] : segments[1];

    if (pageSegment === "support" || pageSegment === "privacy") {
        return { locale, page: pageSegment };
    }

    return { locale, page: "marketing" };
};

const localizedPath = (locale: Locale, page: PageId) => {
    if (page === "marketing") {
        return `/${locale}/`;
    }

    return locale === defaultLocale ? `/${page}` : `/${locale}/${page}`;
};

const localizedHomePath = (locale: Locale) => localizedPath(locale, "marketing");

const SupportNavigation = createContext<(href: string) => void>(() => {});

const SupportLink = ({ locale, className, children }: { locale: Locale; className: string; children: ReactNode }) => {
    const navigate = useContext(SupportNavigation);
    const href = localizedPath(locale, "support");

    const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
            return;
        }
        event.preventDefault();
        navigate(href);
    };

    return <a href={href} className={className} onClick={handleClick}>{children}</a>;
};

const absoluteUrl = (path: string) => `${window.location.origin}${path}`;

const setManagedLink = (rel: string, href: string) => {
    let link = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"][data-i18n-managed="true"]`);

    if (!link) {
        link = document.createElement("link");
        link.rel = rel;
        link.dataset.i18nManaged = "true";
        document.head.appendChild(link);
    }

    link.href = href;
};

const usePageMetadata = (locale: Locale, page: PageId) => {
    const { t } = useTranslation();

    useEffect(() => {
        document.documentElement.lang = locale;
        document.documentElement.dir = "ltr";
        document.title = t(`meta.${page}.title`);

        const description = t(`meta.${page}.description`);
        let descriptionMeta = document.head.querySelector<HTMLMetaElement>('meta[name="description"]');

        if (!descriptionMeta) {
            descriptionMeta = document.createElement("meta");
            descriptionMeta.name = "description";
            document.head.appendChild(descriptionMeta);
        }

        descriptionMeta.content = description;
        setManagedLink("canonical", absoluteUrl(localizedPath(locale, page)));

        document.head
            .querySelectorAll<HTMLLinkElement>('link[rel="alternate"][data-i18n-managed="true"]')
            .forEach((link) => link.remove());

        supportedLocales.forEach((alternateLocale) => {
            const link = document.createElement("link");
            link.rel = "alternate";
            link.hreflang = alternateLocale;
            link.href = absoluteUrl(localizedPath(alternateLocale, page));
            link.dataset.i18nManaged = "true";
            document.head.appendChild(link);
        });

        const defaultLink = document.createElement("link");
        defaultLink.rel = "alternate";
        defaultLink.hreflang = "x-default";
        defaultLink.href = absoluteUrl(page === "marketing" ? "/" : localizedPath(defaultLocale, page));
        defaultLink.dataset.i18nManaged = "true";
        document.head.appendChild(defaultLink);
    }, [locale, page, t]);
};

const App = () => {
    const [route, setRoute] = useState(() => parseRoute(window.location.pathname));
    const focusSupport = useRef(false);

    useEffect(() => {
        const syncRoute = () => {
            focusSupport.current = false;
            setRoute(parseRoute(window.location.pathname));
        };
        window.addEventListener("popstate", syncRoute);
        return () => window.removeEventListener("popstate", syncRoute);
    }, []);

    useEffect(() => {
        if (focusSupport.current && route.page === "support") {
            focusSupport.current = false;
            window.scrollTo(0, 0);
            document.getElementById("support-heading")?.focus({ preventScroll: true });
        }
    }, [route]);

    const navigateToSupport = (href: string) => {
        if (href === window.location.pathname + window.location.search + window.location.hash) {
            return;
        }
        window.history.pushState(null, "", href);
        focusSupport.current = true;
        setRoute(parseRoute(window.location.pathname));
    };

    useEffect(() => {
        if (i18n.language !== route.locale) {
            void i18n.changeLanguage(route.locale);
        }
    }, [route.locale]);

    usePageMetadata(route.locale, route.page);

    return (
        <SupportNavigation.Provider value={navigateToSupport}>
            {route.page === "support" ? <SupportPage {...route} /> :
                route.page === "privacy" ? <PrivacyPage {...route} /> :
                    <MarketingPage {...route} />}
        </SupportNavigation.Provider>
    );
};

type ProductCopy = {
    platform: string;
    description: string;
    features: readonly string[];
};

const products = ["replay", "footage"] as const;
const productNames = { replay: "DriveReplay", footage: "DriveFootage" };
const productLinks = {
    replay: "https://apps.apple.com/app/id6786538932",
    footage: "https://apps.apple.com/app/id6803574122",
};

const MarketingPage = ({ locale, page }: RouteState) => {
    const { t } = useTranslation();

    return (
        <main className="min-h-screen bg-[#f7f8fb] text-slate-950">
            <SiteHeader locale={locale} page={page} />
            <section className="mx-auto max-w-7xl px-4 pb-12 pt-14 sm:px-6 sm:pt-20 lg:px-8">
                <p className="text-sm font-semibold uppercase tracking-widest text-red-600">{t("products.eyebrow")}</p>
                <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-tight sm:text-6xl">{t("products.headline")}</h1>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">{t("products.intro")}</p>
            </section>
            <section id="demo" className="mx-auto grid max-w-7xl gap-6 px-4 pb-16 sm:px-6 lg:grid-cols-2 lg:px-8" aria-label={t("products.eyebrow")}>
                {products.map((id) => {
                    const copy = t(`products.${id}`, { returnObjects: true }) as ProductCopy;
                    const isMac = id === "replay";
                    return (
                        <article key={id} className="flex min-w-0 flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50">
                            <div className={`flex h-40 items-center justify-center ${isMac ? "bg-slate-900 text-white" : "bg-emerald-50 text-emerald-700"}`}>
                                {isMac ? (
                                    <svg aria-hidden="true" width="136" height="104" viewBox="0 0 136 104" fill="none">
                                        <rect x="17" y="10" width="102" height="65" rx="5" stroke="currentColor" strokeWidth="3"/>
                                        <path d="M6 84h124l-9 9H15L6 84Z" stroke="currentColor" strokeWidth="3" strokeLinejoin="round"/>
                                        <path d="M35 28h66M35 46h28M73 46h28M35 56h28M73 56h28" stroke="currentColor" strokeOpacity=".55" strokeWidth="3" strokeLinecap="round"/>
                                    </svg>
                                ) : (
                                    <svg aria-hidden="true" width="136" height="104" viewBox="0 0 136 104" fill="none">
                                        <rect x="47" y="8" width="75" height="88" rx="9" stroke="currentColor" strokeWidth="3"/>
                                        <path d="M60 25h48M60 38h48M77 84h14" stroke="currentColor" strokeOpacity=".55" strokeWidth="3" strokeLinecap="round"/>
                                        <rect x="14" y="28" width="42" height="68" rx="8" fill="#ecfdf5" stroke="currentColor" strokeWidth="3"/>
                                        <path d="M25 43h20M25 56h20M29 84h12" stroke="currentColor" strokeOpacity=".55" strokeWidth="3" strokeLinecap="round"/>
                                    </svg>
                                )}
                            </div>
                            <div className="flex flex-1 flex-col p-6 sm:p-8">
                                <span className="w-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold tracking-wide text-slate-700">{copy.platform}</span>
                                <h2 className="mt-4 text-3xl font-semibold tracking-tight">{productNames[id]}</h2>
                                <p className="mt-3 leading-7 text-slate-600">{copy.description}</p>
                                <ul className="mt-6 flex-1 space-y-3 text-sm text-slate-700">
                                    {copy.features.map((feature) => <li key={feature} className="flex items-start gap-3"><span className="font-semibold text-emerald-700" aria-hidden="true">✓</span><span>{feature}</span></li>)}
                                </ul>
                                <a href={productLinks[id]} className="mt-8 inline-flex min-h-12 items-center justify-center rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-red-500" aria-label={`${t("products.store")} — ${productNames[id]}`}>{t("products.store")} <span aria-hidden="true" className="ml-2">↗</span></a>
                            </div>
                        </article>
                    );
                })}
            </section>
            <section className="border-t border-slate-200 bg-white">
                <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                    <p className="text-sm leading-6 text-slate-600">{t("shared.affiliation")}</p>
                    <div className="mt-5 flex flex-wrap gap-5 text-sm font-semibold text-slate-900">
                        <SupportLink locale={locale} className="underline underline-offset-4">{t("nav.support")}</SupportLink>
                        <a href={localizedPath(locale, "privacy")} className="underline underline-offset-4">{t("nav.privacy")}</a>
                    </div>
                </div>
            </section>
            <SiteFooter locale={locale} showFiling={locale === "zh-CN"} />
        </main>
    );
};

const SupportPage = ({ locale, page }: RouteState) => {
    const { t } = useTranslation();
    const troubleshooting = t("support.troubleshooting", { returnObjects: true }) as string[];
    const supportDetails = t("support.details", { returnObjects: true }) as string[];

    return (
        <main className="min-h-screen bg-[#f7f8fb] text-slate-950">
            <SiteHeader locale={locale} page={page} />

            <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
                <p className="text-sm font-semibold text-red-600">{t("support.eyebrow")}</p>
                <h1 id="support-heading" tabIndex={-1} className="mt-3 text-4xl font-semibold leading-tight sm:text-5xl">{t("support.title")}</h1>
                <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg">{t("support.intro")}</p>
            </section>

            <section className="border-y border-slate-200 bg-white">
                <div className="mx-auto grid max-w-5xl gap-6 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:px-8">
                    <InfoPanel title={t("support.troubleshootingTitle")}>
                        <ul className="space-y-3 text-sm leading-6 text-slate-600">
                            {troubleshooting.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                    </InfoPanel>
                    <InfoPanel title={t("support.detailsTitle")}>
                        <ul className="space-y-3 text-sm leading-6 text-slate-600">
                            {supportDetails.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                    </InfoPanel>
                </div>
            </section>

            <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
                <div className="border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/70">
                    <p className="text-sm font-semibold text-slate-950">{t("shared.contact")}</p>
                    <a
                        href={`mailto:${supportEmail}`}
                        className="mt-3 inline-block break-all text-lg font-semibold text-red-600 underline decoration-red-200 underline-offset-4 hover:text-red-700"
                    >
                        {supportEmail}
                    </a>
                    <p className="mt-4 text-sm leading-6 text-slate-600">{t("shared.affiliation")}</p>
                </div>
            </section>

            <SiteFooter locale={locale} />
        </main>
    );
};

const PrivacyPage = ({ locale, page }: RouteState) => {
    const { t } = useTranslation();
    const privacySections = t("privacy.sections", { returnObjects: true }) as InfoSection[];

    return (
        <main className="min-h-screen bg-[#f7f8fb] text-slate-950">
            <SiteHeader locale={locale} page={page} />

            <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
                <p className="text-sm font-semibold text-red-600">{t("privacy.eyebrow")}</p>
                <h1 className="mt-3 text-4xl font-semibold leading-tight sm:text-5xl">{t("privacy.title")}</h1>
                <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg">{t("privacy.intro")}</p>
            </section>

            <section className="border-y border-slate-200 bg-white">
                <div className="mx-auto grid max-w-5xl gap-6 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:px-8">
                    {privacySections.map((section) => (
                        <InfoPanel key={section.title} title={section.title}>
                            <p className="text-sm leading-6 text-slate-600">{section.body}</p>
                        </InfoPanel>
                    ))}
                </div>
            </section>

            <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
                <div className="border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/70">
                    <p className="text-sm font-semibold text-slate-950">{t("shared.contact")}</p>
                    <p className="mt-3 text-sm leading-6 text-slate-600">
                        {t("privacy.contactPrefix")}{" "}
                        <a
                            href={`mailto:${supportEmail}`}
                            className="break-all font-semibold text-red-600 underline decoration-red-200 underline-offset-4 hover:text-red-700"
                        >
                            {supportEmail}
                        </a>
                        .
                    </p>
                    <p className="mt-4 text-sm leading-6 text-slate-600">{t("shared.affiliation")}</p>
                </div>
            </section>

            <SiteFooter locale={locale} />
        </main>
    );
};

const InfoPanel = ({ title, children }: { title: string; children: ReactNode }) => (
    <article className="border border-slate-200 bg-[#fbfcfe] p-6">
        <h2 className="text-xl font-semibold text-slate-950">{title}</h2>
        <div className="mt-5">{children}</div>
    </article>
);

const SiteHeader = ({ locale, page }: RouteState) => {
    const { t } = useTranslation();

    const handleLocaleChange = (event: ChangeEvent<HTMLSelectElement>) => {
        const nextLocale = event.target.value;

        if (isSupportedLocale(nextLocale)) {
            window.location.href = localizedPath(nextLocale, page);
        }
    };

    return (
        <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
            <nav className="mx-auto flex min-h-16 max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
                <a href={localizedHomePath(locale)} className="text-base font-semibold text-slate-950">
                    {t("shared.brand")}
                </a>
                <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-slate-600 sm:gap-5">
                    <a href={page === "marketing" ? "#demo" : `${localizedHomePath(locale)}#demo`} className="transition hover:text-slate-950">
                        {t("nav.demo")}
                    </a>
                    <SupportLink locale={locale} className="transition hover:text-slate-950">
                        {t("nav.support")}
                    </SupportLink>
                    <a href={localizedPath(locale, "privacy")} className="transition hover:text-slate-950">
                        {t("nav.privacy")}
                    </a>
                    <label className="sr-only" htmlFor="language-switcher">
                        {t("nav.languageLabel")}
                    </label>
                    <select
                        id="language-switcher"
                        value={locale}
                        onChange={handleLocaleChange}
                        className="max-w-full border border-slate-300 bg-white px-2 py-1 text-sm font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-red-500"
                    >
                        {supportedLocales.map((supportedLocale) => (
                            <option key={supportedLocale} value={supportedLocale}>
                                {localeNames[supportedLocale]}
                            </option>
                        ))}
                    </select>
                </div>
            </nav>
        </header>
    );
};

const SiteFooter = ({ locale, showFiling = false }: { locale: Locale; showFiling?: boolean }) => {
    const { t } = useTranslation();

    return (
        <footer className="border-t border-slate-200 bg-white">
            <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
                <p>{t("footer.copyright")}</p>
                <div className="flex flex-wrap gap-5">
                    <a href={localizedHomePath(locale)} className="hover:text-slate-950">
                        {t("footer.marketing")}
                    </a>
                    <SupportLink locale={locale} className="hover:text-slate-950">
                        {t("footer.support")}
                    </SupportLink>
                    <a href={localizedPath(locale, "privacy")} className="hover:text-slate-950">
                        {t("footer.privacy")}
                    </a>
                </div>
            </div>
            {showFiling && (
                <p className="px-4 pb-6 text-center text-sm text-slate-600">
                    {t("footer.filingLabel")}{" "}
                    <a href="https://beian.miit.gov.cn/" className="underline underline-offset-4 hover:text-slate-950">
                        粤ICP备2025497857号-1
                    </a>
                </p>
            )}
        </footer>
    );
};

export default App;
