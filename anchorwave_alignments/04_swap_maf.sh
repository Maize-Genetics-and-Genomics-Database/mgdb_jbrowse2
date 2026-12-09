#!/bin/bash
# Make the reverse-direction alignment from each MAF, so every pair is available with either
# assembly as the reference: <A>_<B>.maf  ->  <B>_<A>.maf
#
# Usage:  bash 04_swap_maf.sh
# Requires: Python 2.7 (for anchorwave-maf-swap.py; path set in config.sh)

set -euo pipefail
source "$(dirname "$0")/config.sh"
cd "$WORK_DIR/maf"

for maf in *_*.maf; do
    [[ "$maf" == *.f.maf ]] && continue
    pair=${maf%.maf}
    A=${pair%%_*}; B=${pair#*_}
    [[ -s "${B}_${A}.maf" ]] && continue            # reverse already exists
    python2 "$MAF_SWAP" "$maf" > "${B}_${A}.maf"
    echo "swapped $maf -> ${B}_${A}.maf"
done
