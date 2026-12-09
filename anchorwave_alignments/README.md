# AnchorWave whole-genome alignments for MaizeGDB JBrowse 2

Commands used to make the pairwise whole-genome alignments shown as synteny tracks in the MaizeGDB JBrowse 2 instances. Every pair of assemblies in `genomes.txt` is aligned once with AnchorWave; the reverse direction is derived from that alignment, and both are converted to PAF for JBrowse 2.

## Software

| Tool | Version |
| --- | --- |
| AnchorWave | [version] |
| minimap2 | [version] |
| wgatools | [version] |
| Python 2.7 + `anchorwave-maf-swap.py` (from the AnchorWave repository, `scripts/`) | [AnchorWave commit or version] |
| UCSC kent tools (optional, step 6) | [version] |
| JBrowse 2 | [version] |

## Inputs

For each assembly in `genomes.txt`, a genome FASTA and gene annotation from MaizeGDB ([download URL]), named `<assembly>.fa` and `<assembly>.gff3`, for example `Zm-B97-REFERENCE-NAM-1.0.fa`. Accessions, annotation versions and checksums are in the manifest ([link]). Assembly names must not contain underscores, because `_` separates the two assemblies in output file names.

## Steps

Edit `config.sh` first (input folder, working folder, path to `anchorwave-maf-swap.py`), then run from this folder:

```bash
bash 01_prepare_references.sh          # CDS and self-mapping for every assembly
bash 02_make_pairs.sh                  # writes WORK_DIR/pairs.txt and prints the sbatch command
sbatch --array=1-<N> 03_anchorwave.sbatch   # one AnchorWave genoAli job per pair
bash 04_swap_maf.sh                    # reverse direction of every alignment
bash 05_maf_to_paf.sh                  # PAF for JBrowse 2, plus paf_files.md5
bash 06_chain_files.sh                 # optional: chain files for liftOver
```

Steps 01, 02, 04 and 05 skip outputs that already exist, so new assemblies can be added to `genomes.txt` and the steps rerun.

## Settings

- `anchorwave gff2seq` extracts each reference's CDS; `minimap2 -x splice -k 12 -p 0.4 -N 20` maps them to the reference and to the query genome.
- `anchorwave genoAli` with `-IV true` (inversions allowed); other settings are defaults.
- `wgatools maf2paf` converts each MAF to PAF, and `wgatools validate` checks it. Prefixes of the form `<assembly>.fa.` are removed from sequence names so they match the JBrowse 2 assemblies.

## File naming

`<A>_<B>.maf` has A as the reference (first sequence of each block). `<Q>_<R>.paf` lists the assemblies in PAF column order: Q is the query (columns 1-4) and R the target (columns 6-9). To check one file, compare a sequence length in column 2 with the first assembly's FASTA index:

```bash
head -1 WORK_DIR/paf/<Q>_<R>.paf | cut -f1,2
grep -P "^$(head -1 WORK_DIR/paf/<Q>_<R>.paf | cut -f1)\t" INPUT_DIR/<Q>.fa.fai | cut -f1,2   # should match
```
