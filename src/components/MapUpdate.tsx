import InViewTrigger from './inview.tsx';

const MapUpdate = ({
  lat,
  lon,
  alt,
}: {
  lat: number;
  lon: number;
  alt: number;
}) => {
  return (
    <div>
      <InViewTrigger
        onEnter={() => {
          // @ts-ignore
          window.arcgis.view.goTo({
            position: {
              y: lat,
              x: lon,
              z: alt,
            },
          });
        }}
      />
    </div>
  );
};

export default MapUpdate;
