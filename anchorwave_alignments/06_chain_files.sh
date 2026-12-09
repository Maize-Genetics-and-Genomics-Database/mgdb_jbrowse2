#!/bin/bash
# Optional: make UCSC chain files (for liftOver) from the AnchorWave MAFs.
# Output: WORK_DIR/chain/<query>_to_<reference>.chain
#
# Usage:  bash 06_chain_files.sh
# Requires: wgatools; UCSC kent tools (faToTwoBit, mafToPsl, axtChain)

set -euo pipefail
source "$(dirname "$0")/config.sh"
mkdir -p "$WORK_DIR/2bit" "$WORK_DIR/chain"

while read -r asm; do
    [[ -z "$asm" || -s "$WORK_DIR/2bit/$asm.2bit" ]] && continue
    faToTwoBit "$INPUT_DIR/$asm.fa" "$WORK_DIR/2bit/$asm.2bit"
done < "$(dirname "$0")/genomes.txt"

cd "$WORK_DIR/maf"
for maf in *_*.maf; do
    [[ "$maf" == *.f.maf ]] && continue
    pair=${maf%.maf}
    REF=${pair%%_*}; QRY=${pair#*_}
    out="$WORK_DIR/chain/${QRY}_to_${REF}.chain"
    [[ -s "$out" ]] && continue
    tmp="$WORK_DIR/chain/$pair"
    # Label the two sequences REF and QUERY, and strip "<assembly>.fa." prefixes from names
    wgatools rename --prefixs REF.,QUERY. "$maf" | tail -n +2 \
        | awk 'BEGIN {print "##maf version=1"} {print}' \
        | sed -E 's/[A-Za-z]{2}-[A-Za-z0-9]+-REFERENCE-[A-Za-z]+-[0-9.]+\.fa\.//g' > "$tmp.maf"
    mafToPsl REF QUERY "$tmp.maf" "$tmp.psl"
    axtChain -psl -linearGap=loose "$tmp.psl" "$WORK_DIR/2bit/$QRY.2bit" "$WORK_DIR/2bit/$REF.2bit" "$out"
    rm -f "$tmp.maf" "$tmp.psl"
    echo "wrote $out"
done
