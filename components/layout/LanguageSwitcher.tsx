'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';

export default function LanguageSwitcher() {
    const locale = useLocale();
    const router = useRouter();
    const pathname = usePathname();

    const toggleLanguage = () => {
        const nextLocale = locale === 'ko' ? 'en' : 'ko';
        // Simple replacement of locale
        // NOTE: This assumes pathname starts with /locale or is /
        // If using next-intl middleware with prefix always, specific logic needed.
        // Our middleware is prefix 'as-needed'. default ko.
        // So / -> ko, /en -> en.
        // Switching from / (ko) to en -> /en
        // Switching from /en (en) to ko -> /

        let path = pathname;
        if (locale === 'en') {
            // currently /en/foo -> /foo
            path = path.replace(/^\/en/, '') || '/';
        } else {
            // currently /foo -> /en/foo
            path = `/en${path === '/' ? '' : path}`;
        }
        router.replace(path);
    };

    return (
        <button
            onClick={toggleLanguage}
            className="px-3 py-1 text-sm font-medium border rounded-full hover:bg-gray-100 transition-colors"
            aria-label="Toggle Language"
        >
            {locale === 'ko' ? 'ENG' : '한글'}
        </button>
    );
}
