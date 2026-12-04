# MaizeGDB JBrowse 2

Configuration, plugins and data-preparation workflows for the [MaizeGDB JBrowse 2 genome browsers]([JBROWSE2_URL]). MaizeGDB hosts JBrowse 2 instances for 43 *Zea* assemblies, each with gene annotation and pairwise whole-genome alignment (synteny) tracks against every other assembly.

If you use these resources, please cite: [manuscript citation, NAR Genomics and Bioinformatics, 2026] and this repository ([Zenodo DOI]).

## Contents

| Folder | What it holds |
| --- | --- |
| [`anchorwave_alignments/`](anchorwave_alignments/) | Workflow for the AnchorWave whole-genome alignments and their conversion to PAF for JBrowse 2 synteny tracks (and optional liftOver chain files) |
| [`plugins/`](plugins/) | Source for MaizeGDB's custom JBrowse 2 plugins (see [Plugins](#plugins)) |
| [`config/`](config/) | [JBrowse 2 configuration used on the MaizeGDB site, or a template of it] |
| [`manifest/`](manifest/) | Manifest linking each input assembly and annotation (name, accession, download location, checksum) to the browser resources made from it |

## Assemblies and data

Each assembly's genome FASTA and gene annotation are available from the MaizeGDB download site. Alignment files are grouped by assembly: each assembly's folder holds its PAF files with every other assembly, with that assembly named first in each file name. Accessions, annotation versions and checksums are in the [manifest](manifest/).

### NAM founders (26)

| Line | Assembly | MaizeGDB | Assembly and annotation | Alignment files |
| --- | --- | --- | --- | --- |
| B73 | `Zm-B73-REFERENCE-NAM-5.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-B73-REFERENCE-NAM-5.0) | [files](https://download.maizegdb.org/Zm-B73-REFERENCE-NAM-5.0/) | [PAF]([PAF_URL]/Zm-B73-REFERENCE-NAM-5.0_reference_paf/) |
| B97 | `Zm-B97-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-B97-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-B97-REFERENCE-NAM-1.0/) | [PAF]([PAF_URL]/Zm-B97-REFERENCE-NAM-1.0_reference_paf/) |
| CML103 | `Zm-CML103-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-CML103-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-CML103-REFERENCE-NAM-1.0/) | [PAF]([PAF_URL]/Zm-CML103-REFERENCE-NAM-1.0_reference_paf/) |
| CML228 | `Zm-CML228-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-CML228-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-CML228-REFERENCE-NAM-1.0/) | [PAF]([PAF_URL]/Zm-CML228-REFERENCE-NAM-1.0_reference_paf/) |
| CML247 | `Zm-CML247-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-CML247-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-CML247-REFERENCE-NAM-1.0/) | [PAF]([PAF_URL]/Zm-CML247-REFERENCE-NAM-1.0_reference_paf/) |
| CML277 | `Zm-CML277-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-CML277-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-CML277-REFERENCE-NAM-1.0/) | [PAF]([PAF_URL]/Zm-CML277-REFERENCE-NAM-1.0_reference_paf/) |
| CML322 | `Zm-CML322-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-CML322-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-CML322-REFERENCE-NAM-1.0/) | [PAF]([PAF_URL]/Zm-CML322-REFERENCE-NAM-1.0_reference_paf/) |
| CML333 | `Zm-CML333-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-CML333-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-CML333-REFERENCE-NAM-1.0/) | [PAF]([PAF_URL]/Zm-CML333-REFERENCE-NAM-1.0_reference_paf/) |
| CML52 | `Zm-CML52-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-CML52-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-CML52-REFERENCE-NAM-1.0/) | [PAF]([PAF_URL]/Zm-CML52-REFERENCE-NAM-1.0_reference_paf/) |
| CML69 | `Zm-CML69-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-CML69-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-CML69-REFERENCE-NAM-1.0/) | [PAF]([PAF_URL]/Zm-CML69-REFERENCE-NAM-1.0_reference_paf/) |
| HP301 | `Zm-HP301-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-HP301-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-HP301-REFERENCE-NAM-1.0/) | [PAF]([PAF_URL]/Zm-HP301-REFERENCE-NAM-1.0_reference_paf/) |
| Il14H | `Zm-Il14H-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-Il14H-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-Il14H-REFERENCE-NAM-1.0/) | [PAF]([PAF_URL]/Zm-Il14H-REFERENCE-NAM-1.0_reference_paf/) |
| Ki11 | `Zm-Ki11-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-Ki11-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-Ki11-REFERENCE-NAM-1.0/) | [PAF]([PAF_URL]/Zm-Ki11-REFERENCE-NAM-1.0_reference_paf/) |
| Ki3 | `Zm-Ki3-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-Ki3-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-Ki3-REFERENCE-NAM-1.0/) | [PAF]([PAF_URL]/Zm-Ki3-REFERENCE-NAM-1.0_reference_paf/) |
| Ky21 | `Zm-Ky21-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-Ky21-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-Ky21-REFERENCE-NAM-1.0/) | [PAF]([PAF_URL]/Zm-Ky21-REFERENCE-NAM-1.0_reference_paf/) |
| M162W | `Zm-M162W-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-M162W-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-M162W-REFERENCE-NAM-1.0/) | [PAF]([PAF_URL]/Zm-M162W-REFERENCE-NAM-1.0_reference_paf/) |
| M37W | `Zm-M37W-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-M37W-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-M37W-REFERENCE-NAM-1.0/) | [PAF]([PAF_URL]/Zm-M37W-REFERENCE-NAM-1.0_reference_paf/) |
| Mo18W | `Zm-Mo18W-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-Mo18W-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-Mo18W-REFERENCE-NAM-1.0/) | [PAF]([PAF_URL]/Zm-Mo18W-REFERENCE-NAM-1.0_reference_paf/) |
| Ms71 | `Zm-Ms71-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-Ms71-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-Ms71-REFERENCE-NAM-1.0/) | [PAF]([PAF_URL]/Zm-Ms71-REFERENCE-NAM-1.0_reference_paf/) |
| NC350 | `Zm-NC350-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-NC350-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-NC350-REFERENCE-NAM-1.0/) | [PAF]([PAF_URL]/Zm-NC350-REFERENCE-NAM-1.0_reference_paf/) |
| NC358 | `Zm-NC358-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-NC358-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-NC358-REFERENCE-NAM-1.0/) | [PAF]([PAF_URL]/Zm-NC358-REFERENCE-NAM-1.0_reference_paf/) |
| Oh43 | `Zm-Oh43-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-Oh43-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-Oh43-REFERENCE-NAM-1.0/) | [PAF]([PAF_URL]/Zm-Oh43-REFERENCE-NAM-1.0_reference_paf/) |
| Oh7B | `Zm-Oh7B-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-Oh7B-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-Oh7B-REFERENCE-NAM-1.0/) | [PAF]([PAF_URL]/Zm-Oh7B-REFERENCE-NAM-1.0_reference_paf/) |
| P39 | `Zm-P39-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-P39-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-P39-REFERENCE-NAM-1.0/) | [PAF]([PAF_URL]/Zm-P39-REFERENCE-NAM-1.0_reference_paf/) |
| Tx303 | `Zm-Tx303-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-Tx303-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-Tx303-REFERENCE-NAM-1.0/) | [PAF]([PAF_URL]/Zm-Tx303-REFERENCE-NAM-1.0_reference_paf/) |
| Tzi8 | `Zm-Tzi8-REFERENCE-NAM-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-Tzi8-REFERENCE-NAM-1.0) | [files](https://download.maizegdb.org/Zm-Tzi8-REFERENCE-NAM-1.0/) | [PAF]([PAF_URL]/Zm-Tzi8-REFERENCE-NAM-1.0_reference_paf/) |

### PanAnd (wild Zea) (8)

| Line | Assembly | MaizeGDB | Assembly and annotation | Alignment files |
| --- | --- | --- | --- | --- |
| Gigi | `Zd-Gigi-REFERENCE-PanAnd-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zd-Gigi-REFERENCE-PanAnd-1.0) | [files](https://download.maizegdb.org/Zd-Gigi-REFERENCE-PanAnd-1.0/) | [PAF]([PAF_URL]/Zd-Gigi-REFERENCE-PanAnd-1.0_reference_paf/) |
| Momo | `Zd-Momo-REFERENCE-PanAnd-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zd-Momo-REFERENCE-PanAnd-1.0) | [files](https://download.maizegdb.org/Zd-Momo-REFERENCE-PanAnd-1.0/) | [PAF]([PAF_URL]/Zd-Momo-REFERENCE-PanAnd-1.0_reference_paf/) |
| PI615697 | `Zn-PI615697-REFERENCE-PanAnd-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zn-PI615697-REFERENCE-PanAnd-1.0) | [files](https://download.maizegdb.org/Zn-PI615697-REFERENCE-PanAnd-1.0/) | [PAF]([PAF_URL]/Zn-PI615697-REFERENCE-PanAnd-1.0_reference_paf/) |
| RIMHU001 | `Zh-RIMHU001-REFERENCE-PanAnd-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zh-RIMHU001-REFERENCE-PanAnd-1.0) | [files](https://download.maizegdb.org/Zh-RIMHU001-REFERENCE-PanAnd-1.0/) | [PAF]([PAF_URL]/Zh-RIMHU001-REFERENCE-PanAnd-1.0_reference_paf/) |
| TIL01 | `Zv-TIL01-REFERENCE-PanAnd-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zv-TIL01-REFERENCE-PanAnd-1.0) | [files](https://download.maizegdb.org/Zv-TIL01-REFERENCE-PanAnd-1.0/) | [PAF]([PAF_URL]/Zv-TIL01-REFERENCE-PanAnd-1.0_reference_paf/) |
| TIL11 | `Zv-TIL11-REFERENCE-PanAnd-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zv-TIL11-REFERENCE-PanAnd-1.0) | [files](https://download.maizegdb.org/Zv-TIL11-REFERENCE-PanAnd-1.0/) | [PAF]([PAF_URL]/Zv-TIL11-REFERENCE-PanAnd-1.0_reference_paf/) |
| TIL18 | `Zx-TIL18-REFERENCE-PanAnd-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zx-TIL18-REFERENCE-PanAnd-1.0) | [files](https://download.maizegdb.org/Zx-TIL18-REFERENCE-PanAnd-1.0/) | [PAF]([PAF_URL]/Zx-TIL18-REFERENCE-PanAnd-1.0_reference_paf/) |
| TIL25 | `Zx-TIL25-REFERENCE-PanAnd-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zx-TIL25-REFERENCE-PanAnd-1.0) | [files](https://download.maizegdb.org/Zx-TIL25-REFERENCE-PanAnd-1.0/) | [PAF]([PAF_URL]/Zx-TIL25-REFERENCE-PanAnd-1.0_reference_paf/) |

### HiLo (highland/lowland) (7)

| Line | Assembly | MaizeGDB | Assembly and annotation | Alignment files |
| --- | --- | --- | --- | --- |
| CML457 | `Zm-CML457-REFERENCE-HiLo-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-CML457-REFERENCE-HiLo-1.0) | [files](https://download.maizegdb.org/Zm-CML457-REFERENCE-HiLo-1.0/) | [PAF]([PAF_URL]/Zm-CML457-REFERENCE-HiLo-1.0_reference_paf/) |
| CML459 | `Zm-CML459-REFERENCE-HiLo-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-CML459-REFERENCE-HiLo-1.0) | [files](https://download.maizegdb.org/Zm-CML459-REFERENCE-HiLo-1.0/) | [PAF]([PAF_URL]/Zm-CML459-REFERENCE-HiLo-1.0_reference_paf/) |
| CML530 | `Zm-CML530-REFERENCE-HiLo-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-CML530-REFERENCE-HiLo-1.0) | [files](https://download.maizegdb.org/Zm-CML530-REFERENCE-HiLo-1.0/) | [PAF]([PAF_URL]/Zm-CML530-REFERENCE-HiLo-1.0_reference_paf/) |
| PDJ | `Zm-PDJ-REFERENCE-HiLo-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-PDJ-REFERENCE-HiLo-1.0) | [files](https://download.maizegdb.org/Zm-PDJ-REFERENCE-HiLo-1.0/) | [PAF]([PAF_URL]/Zm-PDJ-REFERENCE-HiLo-1.0_reference_paf/) |
| PT | `Zm-PT-REFERENCE-HiLo-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-PT-REFERENCE-HiLo-1.0) | [files](https://download.maizegdb.org/Zm-PT-REFERENCE-HiLo-1.0/) | [PAF]([PAF_URL]/Zm-PT-REFERENCE-HiLo-1.0_reference_paf/) |
| TAB | `Zm-TAB-REFERENCE-HiLo-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-TAB-REFERENCE-HiLo-1.0) | [files](https://download.maizegdb.org/Zm-TAB-REFERENCE-HiLo-1.0/) | [PAF]([PAF_URL]/Zm-TAB-REFERENCE-HiLo-1.0_reference_paf/) |
| ZAP | `Zm-ZAP-REFERENCE-HiLo-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-ZAP-REFERENCE-HiLo-1.0) | [files](https://download.maizegdb.org/Zm-ZAP-REFERENCE-HiLo-1.0/) | [PAF]([PAF_URL]/Zm-ZAP-REFERENCE-HiLo-1.0_reference_paf/) |

### Other maize (2)

| Line | Assembly | MaizeGDB | Assembly and annotation | Alignment files |
| --- | --- | --- | --- | --- |
| A188 | `Zm-A188-REFERENCE-KSU-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-A188-REFERENCE-KSU-1.0) | [files](https://download.maizegdb.org/Zm-A188-REFERENCE-KSU-1.0/) | [PAF]([PAF_URL]/Zm-A188-REFERENCE-KSU-1.0_reference_paf/) |
| Mo17 | `Zm-Mo17-REFERENCE-CAU-1.0` | [genome page](https://www.maizegdb.org/genome/assembly/Zm-Mo17-REFERENCE-CAU-1.0) | [files](https://download.maizegdb.org/Zm-Mo17-REFERENCE-CAU-1.0/) | [PAF]([PAF_URL]/Zm-Mo17-REFERENCE-CAU-1.0_reference_paf/) |

### Whole-genome alignment files

| Data | Format | Location |
| --- | --- | --- |
| Pairwise alignments for JBrowse 2 synteny tracks | PAF | [PAF_URL] (checksums: `JBrowse2_paf_files.md5`) |
| AnchorWave alignments | MAF | [MAF/gVCF download URL] |
| Alignments as gVCF (from MAF, PHG `MAFToGVCFPlugin`) | gVCF | [MAF/gVCF download URL] |
| liftOver chain files | chain | [CHAIN_URL] |

PAF files are named `<query>_<target>.paf`, listing the assemblies in PAF column order. How they were made is described in [`anchorwave_alignments/README.md`](anchorwave_alignments/README.md).

## Plugins

[Placeholder: one subsection per plugin.]

### [Plugin name]

- **What it does:** [one or two sentences, and where it appears on the MaizeGDB site]
- **Source:** [`plugins/<plugin-name>/`](plugins/)
- **Version:** [release tag]; tested with JBrowse 2 [version]
- **Build and install:** [commands, e.g. `yarn install && yarn build`, then add to the JBrowse 2 `config.json` under `plugins`]
- **Configuration:** [example config snippet or link]

## Software versions

| Tool | Version |
| --- | --- |
| JBrowse 2 | [version] |
| AnchorWave | [version] |
| minimap2 | [version] |
| wgatools | [version] |

## Related resources

- [MaizeGDB Pangenome Viewer]([VIEWER_REPO_URL]), which links to these browsers from its results pages
- [MaizeGDB](https://www.maizegdb.org)

## License

[License, e.g. MIT for code; data under the terms stated on the MaizeGDB download site.]

## Contact

[MaizeGDB contact or GitHub issues link]
