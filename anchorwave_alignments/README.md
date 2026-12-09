# AnchorWave whole-genome alignments for MaizeGDB JBrowse 2

Commands used to make the pairwise whole-genome alignments shown as synteny tracks in the MaizeGDB JBrowse 2 instances. Every pair of assemblies in `genomes.txt` is aligned once with AnchorWave; the reverse direction is derived from that alignment, and both are converted to PAF for JBrowse 2.

## Software

| Tool | Version |
| --- | --- |
| AnchorWave | 1.2.5 |
| minimap2 | 2.25 |
| wgatools | 0.1.0 |
| Python 2.7 + `anchorwave-maf-swap.py` (from the AnchorWave repository, `scripts/`) | [AnchorWave commit or version] |
| UCSC kentutils (optional, step 6) | 302.1.0 |
| JBrowse 2 | 4.3.0 |

## Inputs

For each assembly in `genomes.txt`, the genome FASTA and gene annotation from MaizeGDB (https://download.maizegdb.org/), uncompressed, in one folder (`DOWNLOAD_DIR` in `config.sh`). MaizeGDB names them `<assembly>.fa` and `<assembly>_<annotation version>.gff3`, for example `Zm-B73-REFERENCE-NAM-5.0.fa` and `Zm-B73-REFERENCE-NAM-5.0_Zm00001eb.1.gff3`. Step 00 links each annotation under the assembly name (`Zm-B73-REFERENCE-NAM-5.0.gff3`) so both files share one name; the downloads are not changed. Accessions, annotation versions and checksums are in the manifest (manifest/). Assembly names must not contain underscores, because `_` separates the two assemblies in output file names.

## Steps

Edit `config.sh` first (download folder, input folder, working folder, path to `anchorwave-maf-swap.py`), then run from this folder:

```bash
bash 00_link_inputs.sh                 # links <assembly>.fa and <assembly>.gff3 into INPUT_DIR
bash 01_prepare_references.sh          # CDS and self-mapping for every assembly
bash 02_make_pairs.sh                  # writes WORK_DIR/pairs.txt and prints the sbatch command
sbatch --array=1-<N> 03_anchorwave.sbatch   # one AnchorWave genoAli job per pair
bash 04_swap_maf.sh                    # reverse direction of every alignment
bash 05_maf_to_paf.sh                  # PAF for JBrowse 2, one folder per assembly, plus JBrowse2_paf_files.md5
bash 06_chain_files.sh                 # optional: chain files for liftOver
```

Steps 01, 02, 04 and 05 skip outputs that already exist, so new assemblies can be added to `genomes.txt` and the steps rerun.

## Settings

- `anchorwave gff2seq` extracts each reference's CDS; `minimap2 -x splice -k 12 -p 0.4 -N 20` maps them to the reference and to the query genome.
- `anchorwave genoAli` with `-IV true` (inversions allowed); other settings are defaults.
- `wgatools maf2paf` converts each MAF to PAF, and `wgatools validate` checks it. Prefixes of the form `<assembly>.fa.` are removed from sequence names so they match the JBrowse 2 assemblies.

## File naming

`<A>_<B>.maf` has A as the reference (first sequence of each block). The PAF files are named `<Q>_<R>_validated_formatted_rename.paf` and grouped in one folder per assembly (`<Q>_reference_paf/`), matching the published files. The names list the assemblies in PAF column order: Q is the query (columns 1-4) and R the target (columns 6-9). Checksums for all files are in `JBrowse2_paf_files.md5`. To check one file, compare a sequence length in column 2 with the first assembly's FASTA index:

```bash
f=WORK_DIR/paf/<Q>_reference_paf/<Q>_<R>_validated_formatted_rename.paf
head -1 $f | cut -f1,2
grep -P "^$(head -1 $f | cut -f1)\t" INPUT_DIR/<Q>.fa.fai | cut -f1,2   # should match
```
