'use client';
import { GoogleMap, useJsApiLoader } from '@react-google-maps/api';
import { useState, useCallback, memo } from 'react';

const containerStyle = {
    width: '100%',
    height: '100%'
};

const center = {
    lat: 37.5665,
    lng: 126.9780 // Seoul
};

function MapComponent() {
    const { isLoaded } = useJsApiLoader({
        id: 'google-map-script',
        googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || ''
    });

    const [map, setMap] = useState<google.maps.Map | null>(null);

    const onLoad = useCallback(function callback(map: google.maps.Map) {
        // Optionally fit bounds or just stay at center
        // const bounds = new window.google.maps.LatLngBounds(center);
        // map.fitBounds(bounds);
        setMap(map);
    }, []);

    const onUnmount = useCallback(function callback(map: google.maps.Map) {
        setMap(null);
    }, []);

    if (!isLoaded) {
        // Placeholder while loading script
        return (
            <div className="w-full h-full bg-gray-100 flex items-center justify-center text-gray-400">
                <div className="flex flex-col items-center gap-2">
                    <span className="loading-spinner">Is Loading...</span>
                </div>
            </div>
        )
    }

    return (
        <GoogleMap
            mapContainerStyle={containerStyle}
            center={center}
            zoom={13}
            onLoad={onLoad}
            onUnmount={onUnmount}
            options={{
                disableDefaultUI: true, // Clean look
                zoomControl: false,
                mapTypeControl: false,
                streetViewControl: false,
                fullscreenControl: false,
                clickableIcons: false, // Don't show POI popups easily
            }}
        >
            { /* Child components */}
        </GoogleMap>
    )
}

export default memo(MapComponent)
