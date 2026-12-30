#!/usr/bin/env bash
# Downloads the placeholder photography (Unsplash licence) into public/images.
# Delete this script once Mayen's own photography is in place.
set -euo pipefail
cd "$(dirname "$0")/../public/images"
base="https://images.unsplash.com/photo-"

products="
windowpane-suit 1594938298603-c8148c4dae35 .4
navy-two-piece 1617137968427-85924c800a22 .35
camel-blazer 1552374196-1ab2a1c593e8 .4
leather-biker 1487222477894-8943e31ef7b2 .6
rust-bomber 1591047139829-d91aecb6caea .45
cord-collar-denim 1611312449408-fcece27cdbb7 .4
poplin-dress-shirt 1598033129183-c4f50c736f10 .35
cotton-crewneck 1620799140408-edc6dcb6d633 .5
straight-black-jean 1624378439575-d8705ad7ae80 .3
"
get() { curl -sf --retry 2 -m 60 -o "$1" "$2" || echo "failed: $1" >&2; }

while read -r slug id y; do
  [ -z "$slug" ] && continue
  get "products/$slug.jpg" "$base$id?w=1200&h=1600&fit=crop&fm=jpg&q=78" &
  get "products/$slug-detail.jpg" "$base$id?w=1200&h=1600&fit=crop&crop=focalpoint&fp-x=.5&fp-y=$y&fp-z=2&fm=jpg&q=78" &
done <<< "$products"

get editorial/men.jpg "${base}1552374196-1ab2a1c593e8?w=1600&fm=jpg&q=80" &
get editorial/rail.jpg "${base}1558769132-cb1aea458c5e?w=1600&fm=jpg&q=80" &
wait
