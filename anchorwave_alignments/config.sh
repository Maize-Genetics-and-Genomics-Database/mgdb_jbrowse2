# Paths used by all steps. Edit these, then run each step from this folder.

# Folder with the files downloaded from MaizeGDB (uncompressed):
#   <assembly>.fa  and  <assembly>_<annotation version>.gff3  (e.g. Zm-B73-REFERENCE-NAM-5.0_Zm00001eb.1.gff3)
DOWNLOAD_DIR=/path/to/downloads

# Folder that step 00 fills with links named <assembly>.fa and <assembly>.gff3
INPUT_DIR=/path/to/inputs

# Working/output folder; steps create subfolders here
WORK_DIR=/path/to/work

# anchorwave-maf-swap.py from the AnchorWave repository (scripts/ folder); runs under Python 2.7
MAF_SWAP=/path/to/AnchorWave/scripts/anchorwave-maf-swap.py

# Threads for minimap2 in step 1
THREADS=10
