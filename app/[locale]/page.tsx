import Map from '@/components/map/Map';
import PlaceList from '@/components/map/PlaceList';

export default function HomePage() {
  return (
    <main className="flex-1 relative w-full h-full">
      <Map />
      <PlaceList />
    </main>
  );
}
