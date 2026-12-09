class PangenomeMarkerPlugin {
  name = 'PangenomeMarkerPlugin'
  version = '1.0'

  install(pluginManager) {
    const React = pluginManager.jbrequire('react')
    const autorun = pluginManager.jbrequire('mobx').autorun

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
              if ((queryAssemblyShort !== 'B73v5' && trackId === `B73v5_pangenome_markers`) ||
                  (queryAssemblyShort === 'B73v5' && trackId === `${featAssemblyShort}_pangenome_markers`)) {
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
            if ((queryAssemblyShort !== 'B73v5' && trackId === `B73v5_pangenome_markers`) ||
                (queryAssemblyShort === 'B73v5' && trackId === `${featAssemblyShort}_pangenome_markers`)) {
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
      // Get alias field from feature; it could be a string or array
      let aliases = feature.alias || []
      const session = pluginManager.rootModel.session
      const featAssemblyShort = feature.__jbrowsefmt.Assembly;
      
      // Normalize to array
      if (typeof aliases === 'string') {
        aliases = [aliases]
      }

      let genomeOptions = []
      const searchableGenomes = feature.genomes
      if (Array.isArray(searchableGenomes)) {
        searchableGenomes.forEach((genome) => {
          const version = (genome === "B73") ? "5.0" : "1.0"
          genomeOptions.push("Zm-"+genome+"-REFERENCE-NAM-"+version)
        })
      }
      else { 
         //Only one genome listed with this feature
         const version = (searchableGenomes === "B73") ? "5.0" : "1.0"
         genomeOptions.push("Zm-"+searchableGenomes+"-REFERENCE-NAM-"+version)
      }
      
      let [markerName, setMarkerName] = React.useState(aliases[0]||'')
      let [queryAssembly, setQueryAssembly] = React.useState(genomeOptions[0]||'')
      let queryAssemblyShort = (queryAssembly.split("-")[1]).replace('B73', 'B73v5')
      let genomeObj = pluginManager.rootModel.assemblyManager.get(queryAssembly)
      
      return React.createElement('div', null, [
        React.createElement(
          'h4',
           null,
          'View this pangenome marker on another NAM genome browser.',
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
                { htmlFor: 'selectMarker' },
                'Select marker: ',
              )
            ),
            React.createElement(
              'td',
              null,
              React.createElement(
                 'select',
                 {
                   markerName,
                   id: 'selectMarker',
                   onChange: async event => {
                     setMarkerName(event.target.value)
                     console.log('markerName menu change = ', markerName)
                   }
                 },
                 aliases.map(option =>
                   React.createElement('option', { key: option }, option),
                 ),
               ),
            ),
          ),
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
                
                const refAssembly = queryAssemblyShort === 'B73v5'
                  ? `Zm-${featAssemblyShort}-REFERENCE-NAM-1.0`
                  : 'Zm-B73-REFERENCE-NAM-5.0'
                const refAssemblyShort = refAssembly.split('-')[1].replace('B73', 'B73v5')
                const refRegion = refView.getSelectedRegions()[0]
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
                              `${queryAssemblyShort}_pangenome_markers`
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
                      input: markerName, 
                      assembly: genomeObj
                    });
              } else {
                  //View is already a synteny one, so just refresh the queryView
                    queryView.navToSearchString({ 
                      input: markerName, 
                      assembly: genomeObj
                    });
                    queryView.showTrack(`${queryAssemblyShort}_gene_models_official`)
                    queryView.showTrack(`${queryAssemblyShort}_pangenome_markers`)
                    if (synView.levels[0].tracks.length === 0) {
                      synView.showTrack(`${refAssemblyShort}_to_${queryAssemblyShort}_pif`)
                    }
              }
              // Wait for the queryView to be ready before attempting zoom & highlight
                const disposer = autorun(() => {
                  if (queryView.initialized) {
                    //Sometimes the queryView is still initializing even after the initialized check, so need to add a timeout 
                    setTimeout(() => { 
                      console.log("attempting to zoom and highlight")
                      const featRegion = queryView.getSelectedRegions()
                      console.log("featRegion = ", featRegion)
                      console.log("refView.bpPerPx = ", refView.bpPerPx)
                      queryView.zoomTo(refView.bpPerPx)
                      queryView.setHighlight([{ start: featRegion[0].start, end: featRegion[0].end, refName: featRegion[0].refName }]) 
                      disposer() // stop the autorun
                    }, 500)
                        
                  }
                })
                refView.setHighlight([{ start: feature.start, end: feature.end, refName: feature.refName }])
              }
            },
            'GO!'
          ),
        )
      ])
    }
    
    const validIds = ['B73v5_pangenome_markers', 'B97_pangenome_markers']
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
  ;(typeof self !== 'undefined' ? self : window).JBrowsePluginPangenomeMarkerPlugin = {
    default: PangenomeMarkerPlugin,
  }
