'use client';

import { useState } from 'react';
import { db } from '@/lib/firebase';
import { collection, doc, setDoc } from 'firebase/firestore';

export default function AdminForm() {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        id: '',
        nameKo: '', nameEn: '',
        addrKo: '', addrEn: '',
        lat: '', lng: '',
        tags: '',
        summaryKo: '', summaryEn: '',
        linkNaver: '', linkYoutube: '', linkInsta: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const placeId = formData.id || Date.now().toString();
            const placeRef = doc(db, 'places', placeId);

            await setDoc(placeRef, {
                id: placeId,
                name: { ko: formData.nameKo, en: formData.nameEn },
                address: { ko: formData.addrKo, en: formData.addrEn },
                location: {
                    lat: parseFloat(formData.lat),
                    lng: parseFloat(formData.lng)
                },
                tags: formData.tags.split(',').map(t => t.trim()),
                summary: { ko: formData.summaryKo, en: formData.summaryEn },
                links: {
                    naver: formData.linkNaver,
                    youtube: formData.linkYoutube,
                    instagram: formData.linkInsta
                },
                createdAt: new Date().toISOString()
            });

            alert('Place added successfully!');
            setFormData({
                id: '',
                nameKo: '', nameEn: '',
                addrKo: '', addrEn: '',
                lat: '', lng: '',
                tags: '',
                summaryKo: '', summaryEn: '',
                linkNaver: '', linkYoutube: '', linkInsta: ''
            });
        } catch (error) {
            console.error('Error adding place: ', error);
            alert('Failed to add place');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto p-4 bg-white rounded-xl shadow-md my-8">
            <h2 className="text-xl font-bold mb-4">Add Jjajangmyeon Place</h2>
            <form onSubmit={handleSubmit} className="space-y-4">

                {/* ID Field */}
                <div>
                    <label className="block text-sm font-medium">Place ID (Optional, auto-generated if empty)</label>
                    <input name="id" value={formData.id} onChange={handleChange} className="w-full border p-2 rounded" placeholder="e.g. hongkong-banjum-001" />
                </div>

                {/* Name */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium">Name (KO)</label>
                        <input required name="nameKo" value={formData.nameKo} onChange={handleChange} className="w-full border p-2 rounded" placeholder="홍콩반점" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium">Name (EN)</label>
                        <input required name="nameEn" value={formData.nameEn} onChange={handleChange} className="w-full border p-2 rounded" placeholder="HongKong Banjum" />
                    </div>
                </div>

                {/* Address */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium">Address (KO)</label>
                        <input required name="addrKo" value={formData.addrKo} onChange={handleChange} className="w-full border p-2 rounded" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium">Address (EN)</label>
                        <input required name="addrEn" value={formData.addrEn} onChange={handleChange} className="w-full border p-2 rounded" />
                    </div>
                </div>

                {/* Location */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium">Latitude</label>
                        <input required type="number" step="any" name="lat" value={formData.lat} onChange={handleChange} className="w-full border p-2 rounded" placeholder="37.5665" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium">Longitude</label>
                        <input required type="number" step="any" name="lng" value={formData.lng} onChange={handleChange} className="w-full border p-2 rounded" placeholder="126.9780" />
                    </div>
                </div>

                {/* Tags */}
                <div>
                    <label className="block text-sm font-medium">Tags (comma separated)</label>
                    <input name="tags" value={formData.tags} onChange={handleChange} className="w-full border p-2 rounded" placeholder="no-pork, halal, spicy" />
                </div>

                {/* Summary */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium">Summary (KO)</label>
                        <textarea required name="summaryKo" value={formData.summaryKo} onChange={handleChange} className="w-full border p-2 rounded" rows={3} />
                    </div>
                    <div>
                        <label className="block text-sm font-medium">Summary (EN)</label>
                        <textarea required name="summaryEn" value={formData.summaryEn} onChange={handleChange} className="w-full border p-2 rounded" rows={3} />
                    </div>
                </div>

                {/* External Links */}
                <div className="space-y-2 border-t pt-4 mt-4">
                    <h3 className="font-bold text-gray-700">External Links (Optional)</h3>
                    <div>
                        <label className="block text-sm font-medium">Naver Blog URL</label>
                        <input type="url" name="linkNaver" value={formData.linkNaver} onChange={handleChange} className="w-full border p-2 rounded" placeholder="https://blog.naver.com/..." />
                    </div>
                    <div>
                        <label className="block text-sm font-medium">YouTube Video URL</label>
                        <input type="url" name="linkYoutube" value={formData.linkYoutube} onChange={handleChange} className="w-full border p-2 rounded" placeholder="https://youtu.be/..." />
                    </div>
                    <div>
                        <label className="block text-sm font-medium">Instagram URL</label>
                        <input type="url" name="linkInsta" value={formData.linkInsta} onChange={handleChange} className="w-full border p-2 rounded" placeholder="https://instagram.com/..." />
                    </div>
                </div>

                <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white py-2 rounded font-bold hover:bg-blue-700 disabled:bg-gray-400">
                    {loading ? 'Saving...' : 'Add Place'}
                </button>
            </form>
        </div>
    );
}
