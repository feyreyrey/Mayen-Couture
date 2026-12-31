#!/usr/bin/env bash
# Downloads the one remaining stock photo (Unsplash licence), used on the Our story page.
# Delete this script once Mayen's own photo is in place.
set -euo pipefail
cd "$(dirname "$0")/../public/images"
curl -sf --retry 2 -m 60 -o editorial/rail.jpg "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1600&fm=jpg&q=80"
