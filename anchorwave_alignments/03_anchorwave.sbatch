#!/bin/bash
#SBATCH --job-name=anchorwave
#SBATCH --time=[HH:MM:SS]            # set for your cluster
#SBATCH --cpus-per-task=1
#SBATCH --mem=[N]G                   # genoAli needs a lot of memory for maize genomes
#SBATCH --output=anchorwave_%a_%j.out
#SBATCH --mail-type=BEGIN,END,FAIL
#
# Whole-genome alignment of one assembly pair with AnchorWave genoAli.
# Task N aligns line N of WORK_DIR/pairs.txt ("<reference> <query>").
#
# Usage:  sbatch --array=1-<number of pairs> 03_anchorwave.sbatch
# Output: WORK_DIR/maf/<reference>_<query>.maf  (plus .f.maf and .anchors)
# Requires: anchorwave, minimap2 (e.g. activate the conda environment first)

set -euo pipefail
source "${SLURM_SUBMIT_DIR:-.}/config.sh"   # SLURM runs a copy of this script, so read config from the submit folder
# module load miniconda; source activate anchorwave     # adjust for your cluster

read -r REF QRY < <(sed -n "${SLURM_ARRAY_TASK_ID}p" "$WORK_DIR/pairs.txt")
OUT="$WORK_DIR/maf/${REF}_${QRY}"
CDS="$WORK_DIR/refs/${REF}_cds.fa"

# Map the reference CDS to the query genome
minimap2 -x splice -t 1 -k 12 -a -p 0.4 -N 20 "$INPUT_DIR/$QRY.fa" "$CDS" > "$OUT.sam"

anchorwave genoAli \
    -i "$INPUT_DIR/$REF.gff3" -as "$CDS" \
    -r "$INPUT_DIR/$REF.fa" -s "$INPUT_DIR/$QRY.fa" \
    -a "$OUT.sam" -ar "$WORK_DIR/refs/${REF}_ref.sam" \
    -n "$OUT.anchors" -IV true \
    -o "$OUT.maf" -f "$OUT.f.maf" -t 1 > "$OUT.log" 2>&1

rm -f "$OUT.sam"
