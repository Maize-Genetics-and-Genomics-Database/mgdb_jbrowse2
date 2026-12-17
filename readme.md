# MaizeGDB JBrowse 2

Configuration, plugins and data-preparation workflows for the [MaizeGDB JBrowse 2 genome browsers](https://maizegdb.org/genomebrowser). MaizeGDB hosts JBrowse 2 instances for 43 *Zea* assemblies, each with gene annotation and pairwise whole-genome alignment (synteny) tracks against every other assembly.

## Contents

| Folder | What it holds |
| --- | --- |
| [`anchorwave_alignments/`](anchorwave_alignments/) | Workflow for the AnchorWave whole-genome alignments and their conversion to PAF for JBrowse 2 synteny tracks |
| [`plugins/`](plugins/) | Source for MaizeGDB's custom JBrowse 2 plugins (see [Plugins](#plugins)) |
| [`manifest/`](manifest/) | Manifest linking each input assembly and annotation (genome ID, genomic fasta file, annotation, download location, checksums) to the browser resources made from it |

## Assemblies and data

Each assembly's genome FASTA and gene annotation are available from the MaizeGDB download site. Genome ID, genomic fasta file, annotation, download location, checksums are in the [manifest](manifest/).

The pairwise alignment (PAF) files for all assemblies are in the [MaizeGDB public Box folder](https://iastate.app.box.com/v/maizegdb-public/folder/362581919048). Alignment files are grouped by assembly: each assembly's folder (`<assembly>_reference_paf`) holds its PAF files with every other assembly, with that assembly named first in each file name.

### NAM founders (26)

| Line | Assembly | MaizeGDB | Assembly and annotation |
| --- | --- | --- | --- |
| B73 | `Zm-B73-REFERENCE-NAM-5.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-B73-REFERENCE-NAM-5.0) | [files](https://download.maizegdb.org/Zm-B73-REFERENCE-NAM-5.0/) |
| B97 | `Zm-B97-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-B97-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-B97-REFERENCE-NAM-1.0/) |
| CML103 | `Zm-CML103-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-CML103-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-CML103-REFERENCE-NAM-1.0/) |
| CML228 | `Zm-CML228-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-CML228-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-CML228-REFERENCE-NAM-1.0/) |
| CML247 | `Zm-CML247-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-CML247-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-CML247-REFERENCE-NAM-1.0/) |
| CML277 | `Zm-CML277-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-CML277-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-CML277-REFERENCE-NAM-1.0/) |
| CML322 | `Zm-CML322-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-CML322-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-CML322-REFERENCE-NAM-1.0/) |
| CML333 | `Zm-CML333-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-CML333-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-CML333-REFERENCE-NAM-1.0/) |
| CML52 | `Zm-CML52-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-CML52-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-CML52-REFERENCE-NAM-1.0/) |
| CML69 | `Zm-CML69-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-CML69-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-CML69-REFERENCE-NAM-1.0/) |
| HP301 | `Zm-HP301-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-HP301-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-HP301-REFERENCE-NAM-1.0/) |
| Il14H | `Zm-Il14H-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-Il14H-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-Il14H-REFERENCE-NAM-1.0/) |
| Ki11 | `Zm-Ki11-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-Ki11-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-Ki11-REFERENCE-NAM-1.0/) |
| Ki3 | `Zm-Ki3-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-Ki3-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-Ki3-REFERENCE-NAM-1.0/) |
| Ky21 | `Zm-Ky21-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-Ky21-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-Ky21-REFERENCE-NAM-1.0/) |
| M162W | `Zm-M162W-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-M162W-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-M162W-REFERENCE-NAM-1.0/) |
| M37W | `Zm-M37W-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-M37W-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-M37W-REFERENCE-NAM-1.0/) |
| Mo18W | `Zm-Mo18W-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-Mo18W-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-Mo18W-REFERENCE-NAM-1.0/) |
| Ms71 | `Zm-Ms71-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-Ms71-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-Ms71-REFERENCE-NAM-1.0/) |
| NC350 | `Zm-NC350-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-NC350-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-NC350-REFERENCE-NAM-1.0/) |
| NC358 | `Zm-NC358-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-NC358-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-NC358-REFERENCE-NAM-1.0/) |
| Oh43 | `Zm-Oh43-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-Oh43-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-Oh43-REFERENCE-NAM-1.0/) |
| Oh7B | `Zm-Oh7B-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-Oh7B-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-Oh7B-REFERENCE-NAM-1.0/) |
| P39 | `Zm-P39-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-P39-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-P39-REFERENCE-NAM-1.0/) |
| Tx303 | `Zm-Tx303-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-Tx303-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-Tx303-REFERENCE-NAM-1.0/) |
| Tzi8 | `Zm-Tzi8-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-Tzi8-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-Tzi8-REFERENCE-NAM-1.0/) |

### PanAnd (wild Zea) (8)

| Line | Assembly | MaizeGDB | Assembly and annotation |
| --- | --- | --- | --- |
| Gigi | `Zd-Gigi-REFERENCE-PanAnd-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zd-Gigi-REFERENCE-PanAnd-1.0) | [files](https://download.maizegdb.org/Zd-Gigi-REFERENCE-PanAnd-1.0/) |
| Momo | `Zd-Momo-REFERENCE-PanAnd-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zd-Momo-REFERENCE-PanAnd-1.0) | [files](https://download.maizegdb.org/Zd-Momo-REFERENCE-PanAnd-1.0/) |
| PI615697 | `Zn-PI615697-REFERENCE-PanAnd-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zn-PI615697-REFERENCE-PanAnd-1.0) | [files](https://download.maizegdb.org/Zn-PI615697-REFERENCE-PanAnd-1.0/) |
| RIMHU001 | `Zh-RIMHU001-REFERENCE-PanAnd-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zh-RIMHU001-REFERENCE-PanAnd-1.0) | [files](https://download.maizegdb.org/Zh-RIMHU001-REFERENCE-PanAnd-1.0/) |
| TIL01 | `Zv-TIL01-REFERENCE-PanAnd-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zv-TIL01-REFERENCE-PanAnd-1.0) | [files](https://download.maizegdb.org/Zv-TIL01-REFERENCE-PanAnd-1.0/) |
| TIL11 | `Zv-TIL11-REFERENCE-PanAnd-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zv-TIL11-REFERENCE-PanAnd-1.0) | [files](https://download.maizegdb.org/Zv-TIL11-REFERENCE-PanAnd-1.0/) |
| TIL18 | `Zx-TIL18-REFERENCE-PanAnd-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zx-TIL18-REFERENCE-PanAnd-1.0) | [files](https://download.maizegdb.org/Zx-TIL18-REFERENCE-PanAnd-1.0/) |
| TIL25 | `Zx-TIL25-REFERENCE-PanAnd-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zx-TIL25-REFERENCE-PanAnd-1.0) | [files](https://download.maizegdb.org/Zx-TIL25-REFERENCE-PanAnd-1.0/) |

### HiLo (highland/lowland) (7)

| Line | Assembly | MaizeGDB | Assembly and annotation |
| --- | --- | --- | --- |
| CML457 | `Zm-CML457-REFERENCE-HiLo-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-CML457-REFERENCE-HiLo-1.0) | [files](https://download.maizegdb.org/Zm-CML457-REFERENCE-HiLo-1.0/) |
| CML459 | `Zm-CML459-REFERENCE-HiLo-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-CML459-REFERENCE-HiLo-1.0) | [files](https://download.maizegdb.org/Zm-CML459-REFERENCE-HiLo-1.0/) |
| CML530 | `Zm-CML530-REFERENCE-HiLo-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-CML530-REFERENCE-HiLo-1.0) | [files](https://download.maizegdb.org/Zm-CML530-REFERENCE-HiLo-1.0/) |
| PDJ | `Zm-PDJ-REFERENCE-HiLo-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-PDJ-REFERENCE-HiLo-1.0) | [files](https://download.maizegdb.org/Zm-PDJ-REFERENCE-HiLo-1.0/) |
| PT | `Zm-PT-REFERENCE-HiLo-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-PT-REFERENCE-HiLo-1.0) | [files](https://download.maizegdb.org/Zm-PT-REFERENCE-HiLo-1.0/) |
| TAB | `Zm-TAB-REFERENCE-HiLo-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-TAB-REFERENCE-HiLo-1.0) | [files](https://download.maizegdb.org/Zm-TAB-REFERENCE-HiLo-1.0/) |
| ZAP | `Zm-ZAP-REFERENCE-HiLo-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-ZAP-REFERENCE-HiLo-1.0) | [files](https://download.maizegdb.org/Zm-ZAP-REFERENCE-HiLo-1.0/) |

### Other maize (2)

| Line | Assembly | MaizeGDB | Assembly and annotation |
| --- | --- | --- | --- |
| A188 | `Zm-A188-REFERENCE-KSU-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-A188-REFERENCE-KSU-1.0) | [files](https://download.maizegdb.org/Zm-A188-REFERENCE-KSU-1.0/) |
| Mo17 | `Zm-Mo17-REFERENCE-CAU-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-Mo17-REFERENCE-CAU-1.0) | [files](https://download.maizegdb.org/Zm-Mo17-REFERENCE-CAU-1.0/) |

### Whole-genome alignment files

| Data | Format | Location |
| --- | --- | --- |
| Pairwise alignments for JBrowse 2 synteny tracks | PAF | [MaizeGDB public Box folder](https://iastate.app.box.com/v/maizegdb-public/folder/362581919048) |


PAF files are named `<query>_<target>_validated_formatted_rename.paf`, listing the assemblies in PAF column order. How they were made is described in [`anchorwave_alignments/README.md`](anchorwave_alignments/README.md).

## Plugins

[Placeholder: one subsection per plugin.]

### [Plugin name]

- **What it does:** [one or two sentences, and where it appears on the MaizeGDB site]
- **Source:** [`plugins/`](plugins/)
- **Version:** [release tag]; tested with JBrowse 2 4.3.0
- **Build and install:** [commands, e.g. `yarn install && yarn build`, then add to the JBrowse 2 `config.json` under `plugins`]
- **Configuration:** [example config snippet or link]

## Software versions

| Tool | Version |
| --- | --- |
| JBrowse 2 | 4.3.0 |
| AnchorWave | 1.2.5 |
| minimap2 | 2.25 |
| wgatools | 0.1.0 |

## Related resources

- [MaizeGDB Pangenome Viewer](https://pangenome-viewer.maizegdb.org/), which links to these browsers from its results pages
- [MaizeGDB](https://www.maizegdb.org)

## Citation

If you use the MaizeGDB Pangenome Viewer in your research, please cite:

Portwood et al, 2027. Visualizing and integrating linear and graph pangenomes at the Maize Genetics and Genomics Database. *bioRxiv* (2026). https://www.biorxiv.org/content/10.64898/2026.08.31.748368v1.full (preprint)

Software archive: [Zenodo DOI for this release]

## License

[License, e.g. MIT for code; data under the terms stated on the MaizeGDB download site.]

## Contact

[MaizeGDB contact or GitHub issues link]
