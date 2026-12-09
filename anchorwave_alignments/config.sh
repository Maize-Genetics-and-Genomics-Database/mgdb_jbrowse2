# Paths used by all steps. Edit these, then run each step from this folder.

# Folder with <assembly>.fa and <assembly>.gff3 for every assembly in genomes.txt
INPUT_DIR=/path/to/assemblies

# Working/output folder; steps create subfolders here
WORK_DIR=/path/to/work

# anchorwave-maf-swap.py from the AnchorWave repository (scripts/ folder); runs under Python 2.7
MAF_SWAP=/path/to/AnchorWave/scripts/anchorwave-maf-swap.py

# Threads for minimap2 in step 1
THREADS=10
