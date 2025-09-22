import { clsx } from 'clsx';
import ArcGIS3DMap from './Arcmap';
import MapUpdate from './MapUpdate';

type MapUpdate = {
  lat: number;
  lon: number;
  alt: number;
};

type SectionType = {
  title?: string;
  content: string;
  mapUpdate?: MapUpdate;
};

const MapSections = ({
  lat,
  lon,
  alt,
  mapSections,
}: {
  lat: number;
  lon: number;
  alt: number;
  mapSections: SectionType[];
}) => {
  return (
    <div className={clsx('bg-base-300  min-h-[300px] flex bust-out')}>
      <MapUpdate lat={lat} lon={lon} alt={alt} />
      <div className="bg-info py-24 text-base-100 w-full min-h-screen flex flex-col justify-center gap-44 px-6 ">
        {mapSections.map((section) => {
          return (
            <div>
              {section.title ? <h3>{section.title}</h3> : null}
              <p>{section.content}</p>
              <div className="bg-red-600 h-24 top-[calc(100vh - 110px)] absolute"></div>
              {section.mapUpdate ? <MapUpdate {...section.mapUpdate} /> : null}
            </div>
          );
        })}
      </div>
      <div className="sticky h-full max-h-screen w-full bg-purple-900 top-0">
        <ArcGIS3DMap lon={lon} lat={lat} alt={alt} />
      </div>
    </div>
  );
};

export default MapSections;
