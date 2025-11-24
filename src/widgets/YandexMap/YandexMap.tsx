'use client';

import { Map, Placemark, YMaps } from '@iminside/react-yandex-maps';

const center: number[] = [41.233171, 69.205967];

export function YandexMap() {
  return (
    <div className='h-full w-full' style={{ touchAction: 'pan-y' }}>
      <YMaps
        query={{
          apikey: process.env.NEXT_PUBLIC_YANDEX_MAP_API_KEY,
          lang: 'ru_RU'
        }}
      >
        <Map
          defaultState={{
            center,
            zoom: 15
          }}
          width='100%'
          height='100%'
          instanceRef={(map) => {
            if (map) {
              map.behaviors.disable('scrollZoom');
            }
          }}
        >
          <Placemark geometry={center} />
        </Map>
      </YMaps>
    </div>
  );
}
