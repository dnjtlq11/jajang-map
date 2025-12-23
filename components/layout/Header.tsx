import { useTranslations } from 'next-intl';
import LanguageSwitcher from './LanguageSwitcher';

export default function Header() {
    const t = useTranslations('HomePage');

    return (
        <header className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-3 bg-gradient-to-b from-black/60 to-transparent pointer-events-none">
            <div className="pointer-events-auto">
                <h1 className="text-white font-bold text-xl drop-shadow-md select-none">
                    {t('title')}
                </h1>
            </div>
            <div className="pointer-events-auto">
                <LanguageSwitcher />
            </div>
        </header>
    );
}
