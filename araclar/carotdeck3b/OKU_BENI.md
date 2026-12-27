# CarotDeck 3B modelini yenilemek

Tasarım değişince `CarotDeck_tam_montaj.step` dosyasından `public/3b/carotdeck.glb` yeniden üretilir.

```
npm i --no-save occt-import-js @gltf-transform/core @gltf-transform/functions @gltf-transform/extensions meshoptimizer
node oku.mjs <CarotDeck_tam_montaj.step>   # mesh.json yazar, parçaları sırayla listeler
node glb.mjs                               # carotdeck.glb yazar
```

`glb.mjs` içindeki `KOD` dizisi parçaların montajdaki sırasıdır; parça eklenir ya da çıkarılırsa listeyle karşılaştırın.
Parça adları ve açıklamaları: `src/i18n/carotdeck/`.
