#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

find blog -type f \( -name '*.html' -o -name '*.css' -o -name '*.js' -o -name '*.xml' \) \
  -exec perl -0pi -e 's#(href|src|data-lazy-src)=(["\x27])/(css|js|img)/#$1=$2/blog/$3/#g; s#url\((["\x27])?/(css|js|img)/#url($1/blog/$2/#g' {} +

# Keep both the comment list and the count on the verified custom domain.
find blog -type f -name '*.html' -exec perl -0pi -e '
  next unless /twikoo\.init\(/;
  s{https://twikoo-api-hjln\.vercel\.app/?}{https://comments.yichenguo0904.com/}g;
  s{  const loadTwikoo = \(\) => \{\n.*?^  \}$}{  const loadTwikoo = () => {
    const root = document.getElementById("twikoo-wrap")
    import("/assets/js/blog-comments.js").then(m => {
      m.watchComments(root)
      return m.loadClient()
    }).then(() => {
      if (root.isConnected) runFn()
    }).catch(console.error)
  }}ms;
  die "Unexpected Twikoo markup in $ARGV\n" unless /m\.loadClient\(\)/ && /comments\.yichenguo0904\.com/;
' {} +
