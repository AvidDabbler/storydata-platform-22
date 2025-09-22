import type { Layers } from "../../tina/__generated__/types";


export type MapSectionsProps = {
  mapStart: MapUpdate;
  mapSections: SectionType[];
  layers: Layers[];
};

export type SectionType = {
  title?: string;
  content: string;
  mapUpdate?: MapUpdate;
  layerFilter?: LayerFilter[];
};

export type LayerFilter = {
  name: string;
  filter: string;
};

export type MapUpdate = {
  lat: string;
  lon: string;
  alt: string;
};
