#!/bin/bash
# Convert each MAF to PAF for JBrowse 2, validate it, and clean the sequence names.
#
# Naming: in a MAF named <reference>_<query>.maf, the reference is the first sequence of each
# block. In the PAF, the query is in columns 1-4 and the reference in columns 6-9. The output
# is therefore named <query>_<reference>.paf, so the file name lists the assemblies in PAF
# column order.
#
# Usage:  bash 05_maf_to_paf.sh
# Output: WORK_DIR/paf/<query>_<reference>.paf and WORK_DIR/paf/paf_files.md5
# Requires: wgatools

set -euo pipefail
source "$(dirname "$0")/config.sh"
mkdir -p "$WORK_DIR/paf"
cd "$WORK_DIR/maf"

for maf in *_*.maf; do
    [[ "$maf" == *.f.maf ]] && continue
    pair=${maf%.maf}
    REF=${pair%%_*}; QRY=${pair#*_}
    out="$WORK_DIR/paf/${QRY}_${REF}.paf"
    [[ -s "$out" ]] && continue

    wgatools maf2paf "$maf" > "$out.tmp"
    wgatools validate "$out.tmp" -f "$out.valid"
    # Some MAFs (the B73/NAM set) prefix sequence names with "<assembly>.fa."; strip it so
    # names match the JBrowse 2 assemblies (e.g. "Zm-B97-REFERENCE-NAM-1.0.fa.chr1" -> "chr1")
    sed -E 's/[A-Za-z]{2}-[A-Za-z0-9]+-REFERENCE-[A-Za-z]+-[0-9.]+\.fa\.//g' "$out.valid" > "$out"
    rm -f "$out.tmp" "$out.valid"
    echo "wrote $out"
done

cd "$WORK_DIR/paf" && md5sum *.paf > paf_files.md5
