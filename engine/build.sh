#!/bin/bash
# uso: engine/build.sh <pasta_do_video>  -> junta engine/v2lib.js + <pasta>/part.js em <pasta>/cenas_<key>.js
E=$(cd "$(dirname "$0")" && pwd); D=$(cd "$1" && pwd); k=$(basename "$D")
cat "$E/v2lib.js" > "$D/cenas_$k.js"; echo >> "$D/cenas_$k.js"; cat "$D/part.js" >> "$D/cenas_$k.js"
