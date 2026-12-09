class CBMPlugin {
  name = 'CBMPlugin'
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
              if ((queryAssemblyShort !== 'B73v5' && trackId === `B73v5_cbm`) ||
                  (queryAssemblyShort === 'B73v5' && trackId === `${featAssemblyShort}_cbm`)) {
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
            if ((queryAssemblyShort !== 'B73v5' && trackId === `B73v5_cbm`) ||
                (queryAssemblyShort === 'B73v5' && trackId === `${featAssemblyShort}_cbm`)) {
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
      const featAssemblyShort = feature.__jbrowsefmt.Assembly;

      // Normalize to array
      if (typeof aliases === 'string') {
        aliases = [aliases]
      }

      const genomeOptions = [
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
      let [queryAssembly, setQueryAssembly] = React.useState(genomeOptions[0]||'')
      let queryAssemblyShort = (queryAssembly.split("-")[1]).replace('B73', 'B73v5')
      let genomeObj = pluginManager.rootModel.assemblyManager.get(queryAssembly)
      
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
                   id: 'selectMarkerGenome',
                   onChange: async event => {
                     setQueryAssembly(event.target.value)
                     genomeObj = pluginManager.rootModel.assemblyManager.get(event.target.value)
                     queryAssemblyShort = (event.target.value.split("-")[1]).replace('B73', 'B73v5')
                     
                   }
                 },
                 genomeOptions.map(option =>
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
              
              
              if (!refView) { 
                console.log("Error: refView not found")
                return
              }

              const refAssembly = featAssemblyShort === 'B73v5'
                ? 'Zm-B73-REFERENCE-NAM-5.0'
                : `Zm-${featAssemblyShort}-REFERENCE-NAM-1.0`
              const refAssemblyShort = refAssembly.split('-')[1].replace('B73', 'B73v5')
              const cbmTrack = queryAssemblyShort+"_cbm"

              const refRegion = refView.getSelectedRegions()[0]
              const padding = Math.round((refRegion.end - refRegion.start) / 2)
              const refLoc = `${refRegion.refName}:${refRegion.start}-${refRegion.end}`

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
                        loc: "chr1:1-5,000", //open hard-coded region initially
                        tracks: [
                          `${queryAssemblyShort}_gene_models_official`,
                          cbmTrack
                        ]
                      },
                    },
                  ],
                })
                console.log(`1showing pif track for ${refAssemblyShort} -> ${queryAssemblyShort}`)
                view.showTrack(`${refAssemblyShort}_to_${queryAssemblyShort}_pif`)
                session.removeView(refView)
                refView = view.views[0]
                queryView = view.views[1]
                queryView.navToSearchString({ 
                  input: feature.name, 
                  assembly: genomeObj
                });
              } else {
                  
                if (prevQueryAssemblyShort != queryAssemblyShort) {
                    //New assembly in the queryView, need to clean out the old one
                    const prevQueryTrackList = queryView.tracks.map(t => t.configuration.trackId)
                    prevQueryTrackList.forEach(trackId => {
                      queryView.hideTrack(trackId)
                    });
                    synView.hideTrack(`${refAssemblyShort}_to_${prevQueryAssemblyShort}_pif`)
                }
                
                queryView.navToSearchString({ 
                  input: feature.name, 
                  assembly: genomeObj
                });
                queryView.showTrack(`${queryAssemblyShort}_gene_models_official`)
                queryView.showTrack(cbmTrack)
                if (synView.levels[0].tracks.length === 0) {
                  console.log(`2showing pif track for ${refAssemblyShort} -> ${queryAssemblyShort}`)
                  synView.showTrack(`${refAssemblyShort}_to_${queryAssemblyShort}_pif`)
                }
              }
              // Wait for the queryView to be ready before attempting zoom & highlight
                const disposer = autorun(() => {
                  if (queryView.initialized) {
                    //Sometimes the queryView is still initializing even after the initialized check, so need to add a timeout 
                    setTimeout(() => { 
                      const featRegion = queryView.getSelectedRegions()
                      queryView.zoomTo(refView.bpPerPx)
                      queryView.setHighlight([{ start: featRegion[0].start, end: featRegion[0].end, refName: featRegion[0].refName }]) 
                      disposer() // stop the autorun
                    }, 1000)
                        
                  }
                })
              
                refView.setHighlight([{ start: feature.start, end: feature.end, refName: feature.refName }])
                prevQueryAssemblyShort = queryAssemblyShort
              }
            },
            'GO!'
          ),
        )
      ])
    }

    const validIds = ['B73v5_cbm', 'B97_cbm', 'CML103_cbm', 'CML228_cbm', 'CML247_cbm', 'CML277_cbm', 'CML322_cbm', 'CML333_cbm', 'CML52_cbm', 'CML69_cbm', 'HP301_cbm', 'Il14H_cbm', 'Ki11_cbm', 'Ki3_cbm', 'Ky21_cbm', 'M162W_cbm', 'M37W_cbm', 'Mo18W_cbm', 'Ms71_cbm', 'NC350_cbm', 'NC358_cbm', 'Oh43_cbm', 'Oh7B_cbm', 'P39_cbm', 'Tx303_cbm', 'Tzi8_cbm']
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
  ;(typeof self !== 'undefined' ? self : window).JBrowsePluginCBMPlugin = {
    default: CBMPlugin,
  }
