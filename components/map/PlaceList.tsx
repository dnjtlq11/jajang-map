'use client';
import { useTranslations } from 'next-intl';

export default function PlaceList() {
    const t = useTranslations('Common');
    // Placeholder styling imitating a bottom sheet
    return (
        <div className="absolute bottom-4 left-4 right-4 bg-white rounded-2xl shadow-xl p-4 z-10 transition-transform">
            <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-4" />
            <h2 className="text-lg font-bold mb-2 text-gray-900">Nearby Jjajangmyeon</h2>
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                {/* Horizontal scroll placeholder list items */}
                {[1, 2, 3].map((i) => (
                    <div key={i} className="flex-shrink-0 w-64 bg-gray-50 border rounded-xl p-3">
                        <div className="w-full h-32 bg-gray-200 rounded-lg mb-2 animate-pulse" />
                        <div className="h-4 w-3/4 bg-gray-200 rounded mb-1 animate-pulse" />
                        <div className="h-3 w-1/2 bg-gray-200 rounded animate-pulse" />
                    </div>
                ))}
            </div>
            <button className="w-full mt-4 py-3 bg-black text-white rounded-xl font-bold">
                {t('search')}
            </button>
        </div>
    )
}
