#!/bin/bash
# Make the input folder used by all later steps: one <assembly>.fa and one <assembly>.gff3
# per assembly in genomes.txt, as symbolic links to the files downloaded from MaizeGDB.
#
# MaizeGDB names annotations <assembly>_<annotation version>.gff3, for example
#   Zm-B73-REFERENCE-NAM-5.0.fa  and  Zm-B73-REFERENCE-NAM-5.0_Zm00001eb.1.gff3
# This step links the annotation as <assembly>.gff3 so both files share one name.
#
# Usage:  bash 00_link_inputs.sh
#   reads DOWNLOAD_DIR (downloaded, uncompressed .fa and .gff3 files) and
#   writes links into INPUT_DIR (both set in config.sh)

set -euo pipefail
source "$(dirname "$0")/config.sh"
mkdir -p "$INPUT_DIR"

while read -r asm; do
    [[ -z "$asm" ]] && continue
    fa="$DOWNLOAD_DIR/$asm.fa"
    gffs=( "$DOWNLOAD_DIR/${asm}"_*.gff3 )
    [[ -s "$fa" ]] || { echo "missing genome FASTA: $fa" >&2; exit 1; }
    [[ ${#gffs[@]} -eq 1 && -s "${gffs[0]}" ]] \
        || { echo "need exactly one annotation matching $DOWNLOAD_DIR/${asm}_*.gff3 (found ${#gffs[@]})" >&2; exit 1; }
    ln -sfn "$(cd "$DOWNLOAD_DIR" && pwd)/$asm.fa" "$INPUT_DIR/$asm.fa"
    ln -sfn "$(cd "$(dirname "${gffs[0]}")" && pwd)/$(basename "${gffs[0]}")" "$INPUT_DIR/$asm.gff3"
    echo "$asm  <-  $(basename "${gffs[0]}")"
done < "$(dirname "$0")/genomes.txt"
