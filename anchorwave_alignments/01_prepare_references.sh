#!/bin/bash
# For each assembly: extract its CDS (anchorwave gff2seq) and map the CDS back to its own
# genome (minimap2). Every assembly can serve as the reference in step 3, so all need this.
#
# Usage:  bash 01_prepare_references.sh
# Outputs (in WORK_DIR/refs/): <assembly>_cds.fa, <assembly>_ref.sam
# Requires: anchorwave, minimap2

set -euo pipefail
source "$(dirname "$0")/config.sh"
mkdir -p "$WORK_DIR/refs"

while read -r asm; do
    [[ -z "$asm" ]] && continue
    cds="$WORK_DIR/refs/${asm}_cds.fa"
    sam="$WORK_DIR/refs/${asm}_ref.sam"
    [[ -s "$sam" ]] && { echo "done already: $asm"; continue; }
    anchorwave gff2seq -i "$INPUT_DIR/$asm.gff3" -r "$INPUT_DIR/$asm.fa" -o "$cds"
    minimap2 -x splice -t "$THREADS" -k 12 -a -p 0.4 -N 20 "$INPUT_DIR/$asm.fa" "$cds" > "$sam"
    echo "prepared $asm"
done < "$(dirname "$0")/genomes.txt"
