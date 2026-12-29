#!/usr/bin/env bash
# Downloads the placeholder photography (Unsplash licence) into public/images.
# Delete this script once Mayen's own photography is in place.
set -euo pipefail
cd "$(dirname "$0")/../public/images"
base="https://images.unsplash.com/photo-"

products="
sable-wrap-coat 1539533018447-63fcce2678e3 .35
ruffle-front-coat 1554412933-514a83d2f3c8 .45
belted-tea-dress 1572804013309-59a88b7e92f1 .35
violet-column-gown 1566174053879-31528523f8ae .5
cape-train-gown 1612336307429-8a898d10e223 .4
corduroy-midi-dress 1585487000160-6ebcfceb0d03 .4
pleated-circle-skirt 1583496661160-fb5886a0aaaa .65
rose-tapered-trouser 1594633312681-425c7b97ccd1 .3
sky-wrap-dress 1539008835657-9e8e9680c956 .4
fringed-open-knit 1434389677669-e08b4cac3105 .5
olive-belted-playsuit 1618932260643-eee4a2f652a6 .5
scarlet-halter-gown 1595777457583-95e059d581b8 .4
windowpane-suit 1594938298603-c8148c4dae35 .4
navy-two-piece 1617137968427-85924c800a22 .35
camel-blazer 1552374196-1ab2a1c593e8 .4
leather-biker 1487222477894-8943e31ef7b2 .6
rust-bomber 1591047139829-d91aecb6caea .45
cord-collar-denim 1611312449408-fcece27cdbb7 .4
poplin-dress-shirt 1598033129183-c4f50c736f10 .35
cotton-crewneck 1620799140408-edc6dcb6d633 .5
straight-black-jean 1624378439575-d8705ad7ae80 .3
black-moto-jacket 1551028719-00167b16eac5 .5
"
get() { curl -sf --retry 2 -m 60 -o "$1" "$2" || echo "failed: $1" >&2; }

while read -r slug id y; do
  [ -z "$slug" ] && continue
  get "products/$slug.jpg" "$base$id?w=1200&h=1600&fit=crop&fm=jpg&q=78" &
  get "products/$slug-detail.jpg" "$base$id?w=1200&h=1600&fit=crop&crop=focalpoint&fp-x=.5&fp-y=$y&fp-z=2&fm=jpg&q=78" &
done <<< "$products"

get editorial/hero.jpg "${base}1554412933-514a83d2f3c8?w=1800&fm=jpg&q=82" &
get editorial/evening.jpg "${base}1550614000-4895a10e1bfd?w=1600&fm=jpg&q=80" &
get editorial/women.jpg "${base}1485968579580-b6d095142e6e?w=1600&fm=jpg&q=80" &
get editorial/men.jpg "${base}1552374196-1ab2a1c593e8?w=1600&fm=jpg&q=80" &
get editorial/rail.jpg "${base}1558769132-cb1aea458c5e?w=1600&fm=jpg&q=80" &
wait
