class TFAnnotationsPlugin {
  name = 'TFAnnotationsPlugin'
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
              if ((queryAssemblyShort !== 'B73v5' && trackId === `B73v5_TFs_Grotewold2024`) ||
                  (queryAssemblyShort === 'B73v5' && trackId === `${featAssemblyShort}_TFs_Grotewold2024`)) {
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
            if ((queryAssemblyShort !== 'B73v5' && trackId === `B73v5_TFs_Grotewold2024`) ||
                (queryAssemblyShort === 'B73v5' && trackId === `${featAssemblyShort}_TFs_Grotewold2024`)) {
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

      const assemblyOptions = [
       'Zm-B73-REFERENCE-NAM-5.0',
       'Zm-B97-REFERENCE-NAM-1.0',
       'Zm-CML103-REFERENCE-NAM-1.0',
       'Zm-CML228-REFERENCE-NAM-1.0',
       'Zm-CML247-REFERENCE-NAM-1.0',
       'Zm-CML277-REFERENCE-NAM-1.0',
       'Zm-CML322-REFERENCE-NAM-1.0',
       'Zm-CML333-REFERENCE-NAM-1.0',
       'Zm-CML52-REFERENCE-NAM-1.0',
       'Zm-CML69-REFERENCE-NAM-1.0',
       'Zm-HP301-REFERENCE-NAM-1.0',
       'Zm-Il14H-REFERENCE-NAM-1.0',
       'Zm-Ki11-REFERENCE-NAM-1.0',
       'Zm-Ki3-REFERENCE-NAM-1.0',
       'Zm-Ky21-REFERENCE-NAM-1.0',
       'Zm-M162W-REFERENCE-NAM-1.0',
       'Zm-M37W-REFERENCE-NAM-1.0',
       'Zm-Mo18W-REFERENCE-NAM-1.0',
       'Zm-Ms71-REFERENCE-NAM-1.0',
       'Zm-NC350-REFERENCE-NAM-1.0',
       'Zm-NC358-REFERENCE-NAM-1.0',
       'Zm-Oh43-REFERENCE-NAM-1.0',
       'Zm-Oh7B-REFERENCE-NAM-1.0',
       'Zm-P39-REFERENCE-NAM-1.0',
       'Zm-Tx303-REFERENCE-NAM-1.0',
       'Zm-Tzi8-REFERENCE-NAM-1.0'
      ]
      let [queryAssembly, setAssemblyName] = React.useState(assemblyOptions[0]||'')
      let queryAssemblyShort = (queryAssembly.split("-")[1])
      let queryAssemblyObj = pluginManager.rootModel.assemblyManager.get(queryAssembly)
      const featAssemblyShort = feature.__jbrowsefmt.Assembly;
return React.createElement('div', null, [
        React.createElement(
          'h4',
           null,
          'View ' + feature.name + ' on another NAM genome browser.',
        ),
        React.createElement(
          'table',
          { cellpadding: 5 }, [
          React.createElement(
            'tr',
            null,
            React.createElement(
              'td',
              null,
              React.createElement(
                'label',
                { htmlFor: 'selectGenome' },
                'Select genome: ',
              )
            ),
            React.createElement(
              'td',
              null,
              React.createElement(
                 'select',
                 {
                   queryAssembly,
                   id: 'selectTFGenome',
                   onChange: async event => {
                     setAssemblyName(event.target.value)
                     queryAssemblyObj = pluginManager.rootModel.assemblyManager.get(event.target.value)
                   }
                 },
                 assemblyOptions.map(option =>
                   React.createElement('option', { key: option }, option),
                 ),
               ),
            ),
          ),
        ]),
        React.createElement(
          'br',
          null,
          null
        ),
        React.createElement(
          'center',
          null,
          React.createElement(
            'button',
            {
              id: 'buttonMarker',
              onClick: event => {
                event.preventDefault()
                let {
                  refView,
                  queryView,
                  synView,
                  trackList,
                  viewType
                } = findRelevantViews(session, queryAssemblyShort, featAssemblyShort)
                let querySearch = feature["_"+queryAssemblyShort.toLowerCase()+"_gene_model"]
                if (!refView) return
                
                const refAssembly = (queryAssemblyShort === 'B73v5')
                  ? `Zm-${featAssemblyShort}-REFERENCE-NAM-1.0`
                  : 'Zm-B73-REFERENCE-NAM-5.0'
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
                            `${queryAssemblyShort}_gene_models_official`,
                            `${queryAssemblyShort}_TFs_Grotewold2024`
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
                    input: querySearch, 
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
                  input: querySearch, 
                  assembly: queryAssemblyObj
                });
                queryView.showTrack(`${queryAssemblyShort}_gene_models_official`)
                queryView.showTrack(`${queryAssemblyShort}_TFs_Grotewold2024`)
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
              }
            },
            'GO!'
          ),
        )
      ])
    }
    const validIds = ['B73v5_TFs_Grotewold2024', 'B97_TFs_Grotewold2024', 'CML103_TFs_Grotewold2024', 'CML228_TFs_Grotewold2024', 'CML247_TFs_Grotewold2024', 'CML277_TFs_Grotewold2024', 'CML322_TFs_Grotewold2024', 'CML333_TFs_Grotewold2024', 'CML52_TFs_Grotewold2024', 'CML69_TFs_Grotewold2024', 'HP301_TFs_Grotewold2024', 'Il14H_TFs_Grotewold2024', 'Ki11_TFs_Grotewold2024', 'Ki3_TFs_Grotewold2024', 'Ky21_TFs_Grotewold2024', 'M162W_TFs_Grotewold2024', 'M37W_TFs_Grotewold2024', 'Mo18W_TFs_Grotewold2024', 'Ms71_TFs_Grotewold2024', 'NC350_TFs_Grotewold2024', 'NC358_TFs_Grotewold2024', 'Oh43_TFs_Grotewold2024', 'Oh7B_TFs_Grotewold2024', 'P39_TFs_Grotewold2024', 'Tx303_TFs_Grotewold2024', 'Tzi8_TFs_Grotewold2024']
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
  ;(typeof self !== 'undefined' ? self : window).JBrowsePluginTFAnnotationsPlugin = {
    default: TFAnnotationsPlugin,
  }
