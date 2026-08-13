#!/usr/bin/env bash
# Ensure every /img/v2/<slot>.jpg the site references exists.
# Missing slots fall back to the closest existing v1 photo so the build
# never 404s while better photography is being sourced or generated.
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p public/img/v2

declare -a MAP=(
  "hero:hands-together.jpg"
  "branch-america:team-discussion.jpg"
  "branch-africa:africa-volunteering.jpg"
  "country-united-states:team-office.jpg"
  "country-cameroon:africa-volunteering.jpg"
  "country-ghana:hands-together.jpg"
  "country-kenya:young-programmers.jpg"
  "country-nigeria:collaboration-hands.jpg"
  "country-south-africa:volunteers-donation.jpg"
  "program-my-mental-health:team-discussion.jpg"
  "program-angelminds:hands-together.jpg"
  "program-strangers-care:africa-volunteering.jpg"
  "program-helpme2:collaboration-hands.jpg"
  "program-bridgeminds:collaboration-hands.jpg"
  "program-mindfru:phone-mockup-wide.jpg"
  "get-help:hands-together.jpg"
  "get-involved:volunteers-donation.jpg"
  "donate:volunteers-donation.jpg"
  "founder-leader:team-portrait.jpg"
  "about-hero:africa-volunteering.jpg"
  "strategic-plan-hero:team-discussion.jpg"
  "contact-hero:hands-together.jpg"
)

missing=0
for entry in "${MAP[@]}"; do
  slot="${entry%%:*}"; fallback="${entry##*:}"
  if [ ! -f "public/img/v2/${slot}.jpg" ]; then
    cp "public/img/${fallback}" "public/img/v2/${slot}.jpg"
    echo "FALLBACK ${slot} <- ${fallback}"
    missing=$((missing+1))
  fi
done
echo "done: ${missing} fallbacks installed, $(ls public/img/v2 | wc -l | tr -d ' ') total v2 images"
