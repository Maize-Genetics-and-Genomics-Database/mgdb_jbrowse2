#!/bin/bash
# List every pair of assemblies to align, one "<reference> <query>" pair per line.
# Each pair is aligned once (step 3); step 4 makes the reverse direction from it.
# Pairs whose MAF already exists are skipped, so the list can be rebuilt after adding genomes.
#
# Usage:  bash 02_make_pairs.sh
# Output: WORK_DIR/pairs.txt

set -euo pipefail
source "$(dirname "$0")/config.sh"
mkdir -p "$WORK_DIR/maf"

mapfile -t G < <(grep -v '^$' "$(dirname "$0")/genomes.txt")
: > "$WORK_DIR/pairs.txt"
for ((i = 0; i < ${#G[@]}; i++)); do
    for ((j = i + 1; j < ${#G[@]}; j++)); do
        ref=${G[i]}; qry=${G[j]}
        [[ -s "$WORK_DIR/maf/${ref}_${qry}.maf" || -s "$WORK_DIR/maf/${qry}_${ref}.maf" ]] && continue
        echo "$ref $qry" >> "$WORK_DIR/pairs.txt"
    done
done
echo "$(wc -l < "$WORK_DIR/pairs.txt") pairs to align -> $WORK_DIR/pairs.txt"
echo "submit with:  sbatch --array=1-$(wc -l < "$WORK_DIR/pairs.txt") 03_anchorwave.sbatch"
