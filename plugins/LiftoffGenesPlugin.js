class LiftoffGenesPlugin {
  name = 'LiftoffGenesPlugin'
  version = '1.0'

  install(pluginManager) {
    const React = pluginManager.jbrequire('react')
    const autorun = pluginManager.jbrequire('mobx').autorun
    let prevQueryAssemblyShort = ""
    
    /** 
     * Find and return the view objects and any subviews currently in display
     */
    function findRelevantViews(session, queryAssemblyShort, featAssemblyShort) {
      for (const view of session.views) {
        const tmpTrackList = []
        if (view.type === 'LinearSyntenyView') {
          for (const [i, subview] of view.views.entries()) {
            for (const track of subview.tracks) {
              const trackId = track.configuration.trackId
              if ((queryAssemblyShort !== 'B73v5' && trackId === `B73v5_${queryAssemblyShort}_gms`) ||
                  (queryAssemblyShort === 'B73v5' && trackId === `${featAssemblyShort}_gms`)) {
                return {
                  refView: subview,
                  queryView: view.views[i ^ 1], // ^ is XOR bit operand (eg: 0 ^ 1 = 1 and 1 ^ 1 = 0)
                  synView: view,
                  trackList: subview.tracks.map(t => t.configuration.trackId),
                  viewType: 'LinearSyntenyView',
                }
              }
              tmpTrackList.push(track.configuration.trackId)
            }
          }
        } 
        else if (view.type === 'LinearGenomeView') {
          for (const track of view.tracks) {
            const trackId = track.configuration.trackId
            if ((queryAssemblyShort !== 'B73v5' && trackId === `B73v5_${queryAssemblyShort}_gms`) ||
                (queryAssemblyShort === 'B73v5' && trackId === `${featAssemblyShort}_gms`)) {
              return {
                refView: view,
                viewType: 'LinearGenomeView',
                trackList: view.tracks.map(t => t.configuration.trackId),
              }
            }
          }
        }
      }
      return {}
    }

    function ExtraFeaturePanel({ feature }) {
      const session = pluginManager.rootModel.session

      const genomes = {
       'Zm00001e':'Zm-B73-REFERENCE-NAM-5.0',
       'Zm00018a':'Zm-B97-REFERENCE-NAM-1.0',
       'Zm00019a':'Zm-CML52-REFERENCE-NAM-1.0',
       'Zm00020a':'Zm-CML69-REFERENCE-NAM-1.0',
       'Zm00021a':'Zm-CML103-REFERENCE-NAM-1.0',
       'Zm00022a':'Zm-CML228-REFERENCE-NAM-1.0',
       'Zm00023a':'Zm-CML247-REFERENCE-NAM-1.0',
       'Zm00024a':'Zm-CML277-REFERENCE-NAM-1.0',
       'Zm00025a':'Zm-CML322-REFERENCE-NAM-1.0',
       'Zm00026a':'Zm-CML333-REFERENCE-NAM-1.0',
       'Zm00027a':'Zm-HP301-REFERENCE-NAM-1.0',
       'Zm00028a':'Zm-Il14H-REFERENCE-NAM-1.0',
       'Zm00029a':'Zm-Ki3-REFERENCE-NAM-1.0',
       'Zm00030a':'Zm-Ki11-REFERENCE-NAM-1.0',
       'Zm00031a':'Zm-Ky21-REFERENCE-NAM-1.0',
       'Zm00032a':'Zm-M37W-REFERENCE-NAM-1.0',
       'Zm00033a':'Zm-M162W-REFERENCE-NAM-1.0',
       'Zm00034a':'Zm-Mo18W-REFERENCE-NAM-1.0',
       'Zm00035a':'Zm-Ms71-REFERENCE-NAM-1.0',
       'Zm00036a':'Zm-NC350-REFERENCE-NAM-1.0',
       'Zm00037a':'Zm-NC358-REFERENCE-NAM-1.0',
       'Zm00038a':'Zm-Oh7B-REFERENCE-NAM-1.0',
       'Zm00039a':'Zm-Oh43-REFERENCE-NAM-1.0',
       'Zm00040a':'Zm-P39-REFERENCE-NAM-1.0',
       'Zm00041a':'Zm-Tx303-REFERENCE-NAM-1.0',
       'Zm00042a':'Zm-Tzi8-REFERENCE-NAM-1.0'
      }
      let queryAssembly = genomes[feature.id.substring(0,8)]
      let queryAssemblyShort = (queryAssembly.split("-")[1]).replace('B73', 'B73v5')
      let queryAssemblyObj = pluginManager.rootModel.assemblyManager.get(queryAssembly)
      let featAssemblyShort = feature.__jbrowsefmt.Assembly;

      return React.createElement('div', null, [
       React.createElement(
          'center',
          null,
        React.createElement(
          'span',
          null,
          'View ' + feature.id + ' on the '
        ),
        React.createElement(
          'br',
          null,
          null
        ),
        React.createElement(
          'a',
          {
            href: '#!',
            onClick: event => {
              event.preventDefault()
              let {
                refView,
                queryView,
                synView,
                trackList,
                viewType
              } = findRelevantViews(session, queryAssemblyShort, featAssemblyShort)
              if (!refView) return
              const refAssembly = featAssemblyShort === 'B73v5'
                ? 'Zm-B73-REFERENCE-NAM-5.0'
                : `Zm-${featAssemblyShort}-REFERENCE-NAM-1.0`
              const refAssemblyShort = refAssembly.split('-')[1].replace('B73', 'B73v5')
              let queryChr = "", queryStart = "", queryEnd = "", queryLoc = "";
              const refRegion = refView.getSelectedRegions()[0]
              const padding = Math.round((refRegion.end - refRegion.start) / 2)
              const refLoc = `${refRegion.refName}:${refRegion.start}-${refRegion.end}`
              const refZoom = Math.round(refView.bpPerPx)
              if (viewType === 'LinearGenomeView') {
                const view = session.addView('LinearSyntenyView', {
                  type: 'LinearSyntenyView',
                  views: [
                    {
                      type: 'LinearGenomeView',
                      init: {
                        assembly: refAssembly,
                        loc: refLoc,
                        tracks: trackList,
                      },
                    },
                    {
                      type: 'LinearGenomeView',
                      init: {
                        assembly: queryAssembly,
                        loc: "chr1:1-5,000",
                        tracks: [
                          `${queryAssemblyShort}_gene_models_official`
                        ]
                      },
                    },
                  ],
                })
                view.showTrack(`${refAssemblyShort}_to_${queryAssemblyShort}_pif`)
                session.removeView(refView)
                refView = view.views[0]
                queryView = view.views[1]
                queryView.navToSearchString({ 
                  input: feature.id, 
                  assembly: queryAssemblyObj
                });
              }
              else {
                //Updating Synteny view
                if (prevQueryAssemblyShort != queryAssemblyShort) {
                    //New assembly in the queryView, need to clean out the old one
                    const prevQueryTrackList = queryView.tracks.map(t => t.configuration.trackId)
                    prevQueryTrackList.forEach(trackId => {
                      queryView.hideTrack(trackId)
                    });
                    synView.hideTrack(`${refAssemblyShort}_to_${prevQueryAssemblyShort}_pif`)
                }
                queryView.navToSearchString({ 
                  input: feature.id, 
                  assembly: queryAssemblyObj
                });
                queryView.showTrack(`${queryAssemblyShort}_gene_models_official`)
                if (synView.levels[0].tracks.length === 0) {
                  synView.showTrack(`${refAssemblyShort}_to_${queryAssemblyShort}_pif`)
                }
                  
              }
              
              // Wait for the queryView to be ready
              const disposer = autorun(() => {
                if (queryView.initialized) {
                  //Sometimes the queryView is still initializing even after the initialized check, so need to add a timeout 
                  setTimeout(() => { 
                    const geneRegion = queryView.getSelectedRegions()
                    queryView.zoomTo(refView.bpPerPx)
                    queryView.setHighlight([{ start: geneRegion[0].start, end: geneRegion[0].end, refName: geneRegion[0].refName }]) //todo fix this
                    disposer() // stop the autorun
                  }, 1000)
                      
                }
              })
              if (viewType === 'LinearSyntenyView' && synView.levels[0].tracks.length === 0) {
                  synView.showTrack(`${refAssemblyShort}_to_${queryAssemblyShort}_pif`)
              }
              refView.setHighlight([{ start: feature.start, end: feature.end, refName: feature.refName }])
              prevQueryAssemblyShort = queryAssemblyShort
            },
          },
          queryAssembly +' genome browser.',
        ),
       ),
      ])
    }
    const validIds = ['B73v5_B97_gms','B73v5_CML103_gms','B73v5_CML228_gms','B73v5_CML247_gms','B73v5_CML277_gms','B73v5_CML322_gms','B73v5_CML333_gms','B73v5_CML52_gms','B73v5_CML69_gms','B73v5_HP301_gms','B73v5_Il14H_gms','B73v5_Ki11_gms','B73v5_Ki3_gms','B73v5_Ky21_gms','B73v5_M162W_gms','B73v5_M37W_gms','B73v5_Mo18W_gms','B73v5_Ms71_gms','B73v5_NC350_gms','B73v5_NC358_gms','B73v5_Oh43_gms','B73v5_Oh7B_gms','B73v5_P39_gms','B73v5_Tx303_gms','B73v5_Tzi8_gms','B97_B73v5_gms','B97_CML103_gms','B97_CML228_gms','B97_CML247_gms','B97_CML277_gms','B97_CML322_gms','B97_CML333_gms','B97_CML52_gms','B97_CML69_gms','B97_HP301_gms','B97_Il14H_gms','B97_Ki11_gms','B97_Ki3_gms','B97_Ky21_gms','B97_M162W_gms','B97_M37W_gms','B97_Mo18W_gms','B97_Ms71_gms','B97_NC350_gms','B97_NC358_gms','B97_Oh43_gms','B97_Oh7B_gms','B97_P39_gms','B97_Tx303_gms','B97_Tzi8_gms','CML103_B97_gms','CML103_B73v5_gms','CML103_CML228_gms','CML103_CML247_gms','CML103_CML277_gms','CML103_CML322_gms','CML103_CML333_gms','CML103_CML52_gms','CML103_CML69_gms','CML103_HP301_gms','CML103_Il14H_gms','CML103_Ki11_gms','CML103_Ki3_gms','CML103_Ky21_gms','CML103_M162W_gms','CML103_M37W_gms','CML103_Mo18W_gms','CML103_Ms71_gms','CML103_NC350_gms','CML103_NC358_gms','CML103_Oh43_gms','CML103_Oh7B_gms','CML103_P39_gms','CML103_Tx303_gms','CML103_Tzi8_gms','CML228_B97_gms','CML228_CML103_gms','CML228_B73v5_gms','CML228_CML247_gms','CML228_CML277_gms','CML228_CML322_gms','CML228_CML333_gms','CML228_CML52_gms','CML228_CML69_gms','CML228_HP301_gms','CML228_Il14H_gms','CML228_Ki11_gms','CML228_Ki3_gms','CML228_Ky21_gms','CML228_M162W_gms','CML228_M37W_gms','CML228_Mo18W_gms','CML228_Ms71_gms','CML228_NC350_gms','CML228_NC358_gms','CML228_Oh43_gms','CML228_Oh7B_gms','CML228_P39_gms','CML228_Tx303_gms','CML228_Tzi8_gms','CML247_B97_gms','CML247_CML103_gms','CML247_CML228_gms','CML247_B73v5_gms','CML247_CML277_gms','CML247_CML322_gms','CML247_CML333_gms','CML247_CML52_gms','CML247_CML69_gms','CML247_HP301_gms','CML247_Il14H_gms','CML247_Ki11_gms','CML247_Ki3_gms','CML247_Ky21_gms','CML247_M162W_gms','CML247_M37W_gms','CML247_Mo18W_gms','CML247_Ms71_gms','CML247_NC350_gms','CML247_NC358_gms','CML247_Oh43_gms','CML247_Oh7B_gms','CML247_P39_gms','CML247_Tx303_gms','CML247_Tzi8_gms','CML277_B97_gms','CML277_CML103_gms','CML277_CML228_gms','CML277_CML247_gms','CML277_B73v5_gms','CML277_CML322_gms','CML277_CML333_gms','CML277_CML52_gms','CML277_CML69_gms','CML277_HP301_gms','CML277_Il14H_gms','CML277_Ki11_gms','CML277_Ki3_gms','CML277_Ky21_gms','CML277_M162W_gms','CML277_M37W_gms','CML277_Mo18W_gms','CML277_Ms71_gms','CML277_NC350_gms','CML277_NC358_gms','CML277_Oh43_gms','CML277_Oh7B_gms','CML277_P39_gms','CML277_Tx303_gms','CML277_Tzi8_gms','CML322_B97_gms','CML322_CML103_gms','CML322_CML228_gms','CML322_CML247_gms','CML322_CML277_gms','CML322_B73v5_gms','CML322_CML333_gms','CML322_CML52_gms','CML322_CML69_gms','CML322_HP301_gms','CML322_Il14H_gms','CML322_Ki11_gms','CML322_Ki3_gms','CML322_Ky21_gms','CML322_M162W_gms','CML322_M37W_gms','CML322_Mo18W_gms','CML322_Ms71_gms','CML322_NC350_gms','CML322_NC358_gms','CML322_Oh43_gms','CML322_Oh7B_gms','CML322_P39_gms','CML322_Tx303_gms','CML322_Tzi8_gms','CML333_B97_gms','CML333_CML103_gms','CML333_CML228_gms','CML333_CML247_gms','CML333_CML277_gms','CML333_CML322_gms','CML333_B73v5_gms','CML333_CML52_gms','CML333_CML69_gms','CML333_HP301_gms','CML333_Il14H_gms','CML333_Ki11_gms','CML333_Ki3_gms','CML333_Ky21_gms','CML333_M162W_gms','CML333_M37W_gms','CML333_Mo18W_gms','CML333_Ms71_gms','CML333_NC350_gms','CML333_NC358_gms','CML333_Oh43_gms','CML333_Oh7B_gms','CML333_P39_gms','CML333_Tx303_gms','CML333_Tzi8_gms','CML52_B97_gms','CML52_CML103_gms','CML52_CML228_gms','CML52_CML247_gms','CML52_CML277_gms','CML52_CML322_gms','CML52_CML333_gms','CML52_B73v5_gms','CML52_CML69_gms','CML52_HP301_gms','CML52_Il14H_gms','CML52_Ki11_gms','CML52_Ki3_gms','CML52_Ky21_gms','CML52_M162W_gms','CML52_M37W_gms','CML52_Mo18W_gms','CML52_Ms71_gms','CML52_NC350_gms','CML52_NC358_gms','CML52_Oh43_gms','CML52_Oh7B_gms','CML52_P39_gms','CML52_Tx303_gms','CML52_Tzi8_gms','CML69_B97_gms','CML69_CML103_gms','CML69_CML228_gms','CML69_CML247_gms','CML69_CML277_gms','CML69_CML322_gms','CML69_CML333_gms','CML69_CML52_gms','CML69_B73v5_gms','CML69_HP301_gms','CML69_Il14H_gms','CML69_Ki11_gms','CML69_Ki3_gms','CML69_Ky21_gms','CML69_M162W_gms','CML69_M37W_gms','CML69_Mo18W_gms','CML69_Ms71_gms','CML69_NC350_gms','CML69_NC358_gms','CML69_Oh43_gms','CML69_Oh7B_gms','CML69_P39_gms','CML69_Tx303_gms','CML69_Tzi8_gms','HP301_B97_gms','HP301_CML103_gms','HP301_CML228_gms','HP301_CML247_gms','HP301_CML277_gms','HP301_CML322_gms','HP301_CML333_gms','HP301_CML52_gms','HP301_CML69_gms','HP301_B73v5_gms','HP301_Il14H_gms','HP301_Ki11_gms','HP301_Ki3_gms','HP301_Ky21_gms','HP301_M162W_gms','HP301_M37W_gms','HP301_Mo18W_gms','HP301_Ms71_gms','HP301_NC350_gms','HP301_NC358_gms','HP301_Oh43_gms','HP301_Oh7B_gms','HP301_P39_gms','HP301_Tx303_gms','HP301_Tzi8_gms','Il14H_B97_gms','Il14H_CML103_gms','Il14H_CML228_gms','Il14H_CML247_gms','Il14H_CML277_gms','Il14H_CML322_gms','Il14H_CML333_gms','Il14H_CML52_gms','Il14H_CML69_gms','Il14H_HP301_gms','Il14H_B73v5_gms','Il14H_Ki11_gms','Il14H_Ki3_gms','Il14H_Ky21_gms','Il14H_M162W_gms','Il14H_M37W_gms','Il14H_Mo18W_gms','Il14H_Ms71_gms','Il14H_NC350_gms','Il14H_NC358_gms','Il14H_Oh43_gms','Il14H_Oh7B_gms','Il14H_P39_gms','Il14H_Tx303_gms','Il14H_Tzi8_gms','Ki11_B97_gms','Ki11_CML103_gms','Ki11_CML228_gms','Ki11_CML247_gms','Ki11_CML277_gms','Ki11_CML322_gms','Ki11_CML333_gms','Ki11_CML52_gms','Ki11_CML69_gms','Ki11_HP301_gms','Ki11_Il14H_gms','Ki11_B73v5_gms','Ki11_Ki3_gms','Ki11_Ky21_gms','Ki11_M162W_gms','Ki11_M37W_gms','Ki11_Mo18W_gms','Ki11_Ms71_gms','Ki11_NC350_gms','Ki11_NC358_gms','Ki11_Oh43_gms','Ki11_Oh7B_gms','Ki11_P39_gms','Ki11_Tx303_gms','Ki11_Tzi8_gms','Ki3_B97_gms','Ki3_CML103_gms','Ki3_CML228_gms','Ki3_CML247_gms','Ki3_CML277_gms','Ki3_CML322_gms','Ki3_CML333_gms','Ki3_CML52_gms','Ki3_CML69_gms','Ki3_HP301_gms','Ki3_Il14H_gms','Ki3_Ki11_gms','Ki3_B73v5_gms','Ki3_Ky21_gms','Ki3_M162W_gms','Ki3_M37W_gms','Ki3_Mo18W_gms','Ki3_Ms71_gms','Ki3_NC350_gms','Ki3_NC358_gms','Ki3_Oh43_gms','Ki3_Oh7B_gms','Ki3_P39_gms','Ki3_Tx303_gms','Ki3_Tzi8_gms','Ky21_B97_gms','Ky21_CML103_gms','Ky21_CML228_gms','Ky21_CML247_gms','Ky21_CML277_gms','Ky21_CML322_gms','Ky21_CML333_gms','Ky21_CML52_gms','Ky21_CML69_gms','Ky21_HP301_gms','Ky21_Il14H_gms','Ky21_Ki11_gms','Ky21_Ki3_gms','Ky21_B73v5_gms','Ky21_M162W_gms','Ky21_M37W_gms','Ky21_Mo18W_gms','Ky21_Ms71_gms','Ky21_NC350_gms','Ky21_NC358_gms','Ky21_Oh43_gms','Ky21_Oh7B_gms','Ky21_P39_gms','Ky21_Tx303_gms','Ky21_Tzi8_gms','M162W_B97_gms','M162W_CML103_gms','M162W_CML228_gms','M162W_CML247_gms','M162W_CML277_gms','M162W_CML322_gms','M162W_CML333_gms','M162W_CML52_gms','M162W_CML69_gms','M162W_HP301_gms','M162W_Il14H_gms','M162W_Ki11_gms','M162W_Ki3_gms','M162W_Ky21_gms','M162W_B73v5_gms','M162W_M37W_gms','M162W_Mo18W_gms','M162W_Ms71_gms','M162W_NC350_gms','M162W_NC358_gms','M162W_Oh43_gms','M162W_Oh7B_gms','M162W_P39_gms','M162W_Tx303_gms','M162W_Tzi8_gms','M37W_B97_gms','M37W_CML103_gms','M37W_CML228_gms','M37W_CML247_gms','M37W_CML277_gms','M37W_CML322_gms','M37W_CML333_gms','M37W_CML52_gms','M37W_CML69_gms','M37W_HP301_gms','M37W_Il14H_gms','M37W_Ki11_gms','M37W_Ki3_gms','M37W_Ky21_gms','M37W_M162W_gms','M37W_B73v5_gms','M37W_Mo18W_gms','M37W_Ms71_gms','M37W_NC350_gms','M37W_NC358_gms','M37W_Oh43_gms','M37W_Oh7B_gms','M37W_P39_gms','M37W_Tx303_gms','M37W_Tzi8_gms','Mo18W_B97_gms','Mo18W_CML103_gms','Mo18W_CML228_gms','Mo18W_CML247_gms','Mo18W_CML277_gms','Mo18W_CML322_gms','Mo18W_CML333_gms','Mo18W_CML52_gms','Mo18W_CML69_gms','Mo18W_HP301_gms','Mo18W_Il14H_gms','Mo18W_Ki11_gms','Mo18W_Ki3_gms','Mo18W_Ky21_gms','Mo18W_M162W_gms','Mo18W_M37W_gms','Mo18W_B73v5_gms','Mo18W_Ms71_gms','Mo18W_NC350_gms','Mo18W_NC358_gms','Mo18W_Oh43_gms','Mo18W_Oh7B_gms','Mo18W_P39_gms','Mo18W_Tx303_gms','Mo18W_Tzi8_gms','Ms71_B97_gms','Ms71_CML103_gms','Ms71_CML228_gms','Ms71_CML247_gms','Ms71_CML277_gms','Ms71_CML322_gms','Ms71_CML333_gms','Ms71_CML52_gms','Ms71_CML69_gms','Ms71_HP301_gms','Ms71_Il14H_gms','Ms71_Ki11_gms','Ms71_Ki3_gms','Ms71_Ky21_gms','Ms71_M162W_gms','Ms71_M37W_gms','Ms71_Mo18W_gms','Ms71_B73v5_gms','Ms71_NC350_gms','Ms71_NC358_gms','Ms71_Oh43_gms','Ms71_Oh7B_gms','Ms71_P39_gms','Ms71_Tx303_gms','Ms71_Tzi8_gms','NC350_B97_gms','NC350_CML103_gms','NC350_CML228_gms','NC350_CML247_gms','NC350_CML277_gms','NC350_CML322_gms','NC350_CML333_gms','NC350_CML52_gms','NC350_CML69_gms','NC350_HP301_gms','NC350_Il14H_gms','NC350_Ki11_gms','NC350_Ki3_gms','NC350_Ky21_gms','NC350_M162W_gms','NC350_M37W_gms','NC350_Mo18W_gms','NC350_Ms71_gms','NC350_B73v5_gms','NC350_NC358_gms','NC350_Oh43_gms','NC350_Oh7B_gms','NC350_P39_gms','NC350_Tx303_gms','NC350_Tzi8_gms','NC358_B97_gms','NC358_CML103_gms','NC358_CML228_gms','NC358_CML247_gms','NC358_CML277_gms','NC358_CML322_gms','NC358_CML333_gms','NC358_CML52_gms','NC358_CML69_gms','NC358_HP301_gms','NC358_Il14H_gms','NC358_Ki11_gms','NC358_Ki3_gms','NC358_Ky21_gms','NC358_M162W_gms','NC358_M37W_gms','NC358_Mo18W_gms','NC358_Ms71_gms','NC358_NC350_gms','NC358_B73v5_gms','NC358_Oh43_gms','NC358_Oh7B_gms','NC358_P39_gms','NC358_Tx303_gms','NC358_Tzi8_gms','Oh43_B97_gms','Oh43_CML103_gms','Oh43_CML228_gms','Oh43_CML247_gms','Oh43_CML277_gms','Oh43_CML322_gms','Oh43_CML333_gms','Oh43_CML52_gms','Oh43_CML69_gms','Oh43_HP301_gms','Oh43_Il14H_gms','Oh43_Ki11_gms','Oh43_Ki3_gms','Oh43_Ky21_gms','Oh43_M162W_gms','Oh43_M37W_gms','Oh43_Mo18W_gms','Oh43_Ms71_gms','Oh43_NC350_gms','Oh43_NC358_gms','Oh43_B73v5_gms','Oh43_Oh7B_gms','Oh43_P39_gms','Oh43_Tx303_gms','Oh43_Tzi8_gms','Oh7B_B97_gms','Oh7B_CML103_gms','Oh7B_CML228_gms','Oh7B_CML247_gms','Oh7B_CML277_gms','Oh7B_CML322_gms','Oh7B_CML333_gms','Oh7B_CML52_gms','Oh7B_CML69_gms','Oh7B_HP301_gms','Oh7B_Il14H_gms','Oh7B_Ki11_gms','Oh7B_Ki3_gms','Oh7B_Ky21_gms','Oh7B_M162W_gms','Oh7B_M37W_gms','Oh7B_Mo18W_gms','Oh7B_Ms71_gms','Oh7B_NC350_gms','Oh7B_NC358_gms','Oh7B_Oh43_gms','Oh7B_B73v5_gms','Oh7B_P39_gms','Oh7B_Tx303_gms','Oh7B_Tzi8_gms','P39_B97_gms','P39_CML103_gms','P39_CML228_gms','P39_CML247_gms','P39_CML277_gms','P39_CML322_gms','P39_CML333_gms','P39_CML52_gms','P39_CML69_gms','P39_HP301_gms','P39_Il14H_gms','P39_Ki11_gms','P39_Ki3_gms','P39_Ky21_gms','P39_M162W_gms','P39_M37W_gms','P39_Mo18W_gms','P39_Ms71_gms','P39_NC350_gms','P39_NC358_gms','P39_Oh43_gms','P39_Oh7B_gms','P39_B73v5_gms','P39_Tx303_gms','P39_Tzi8_gms','Tx303_B97_gms','Tx303_CML103_gms','Tx303_CML228_gms','Tx303_CML247_gms','Tx303_CML277_gms','Tx303_CML322_gms','Tx303_CML333_gms','Tx303_CML52_gms','Tx303_CML69_gms','Tx303_HP301_gms','Tx303_Il14H_gms','Tx303_Ki11_gms','Tx303_Ki3_gms','Tx303_Ky21_gms','Tx303_M162W_gms','Tx303_M37W_gms','Tx303_Mo18W_gms','Tx303_Ms71_gms','Tx303_NC350_gms','Tx303_NC358_gms','Tx303_Oh43_gms','Tx303_Oh7B_gms','Tx303_P39_gms','Tx303_B73v5_gms','Tx303_Tzi8_gms','Tzi8_B97_gms','Tzi8_CML103_gms','Tzi8_CML228_gms','Tzi8_CML247_gms','Tzi8_CML277_gms','Tzi8_CML322_gms','Tzi8_CML333_gms','Tzi8_CML52_gms','Tzi8_CML69_gms','Tzi8_HP301_gms','Tzi8_Il14H_gms','Tzi8_Ki11_gms','Tzi8_Ki3_gms','Tzi8_Ky21_gms','Tzi8_M162W_gms','Tzi8_M37W_gms','Tzi8_Mo18W_gms','Tzi8_Ms71_gms','Tzi8_NC350_gms','Tzi8_NC358_gms','Tzi8_Oh43_gms','Tzi8_Oh7B_gms','Tzi8_P39_gms','Tzi8_Tx303_gms','Tzi8_B73v5_gms',]
    pluginManager.addToExtensionPoint(
      'Core-extraFeaturePanel',
      (DefaultFeatureExtra, { model }) => {
        return validIds.includes(model.trackId)
          ? { name: 'Pangenome navigator', Component: ExtraFeaturePanel }
          : DefaultFeatureExtra
      }
    )
  }

  configure() {}
}

  // the plugin will be included in both the main thread and web worker, so
  // install plugin to either window or self (webworker global scope)
  ;(typeof self !== 'undefined' ? self : window).JBrowsePluginLiftoffGenesPlugin = {
    default: LiftoffGenesPlugin,
  }
