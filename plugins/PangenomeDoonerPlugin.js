/** Name: PangenomeDoonerPlugin.js
 *  Author: John Portwood
 *  Purpose: Create an extra panel in feature details window for the Dooner Ds tracks
 *           that opens syntenic views between genomes that are included in this dataset
 *
 * TODO: After the search index for JB2 is built, change the querying of insertions so that it's done by name instead of the positions in the feature details window. Some positions are given as "orthologal hits" which means there are multiple hits, and these links are currently broken. Switching the search to query by insertion name will fix this
 */
class PangenomeDoonerPlugin {
  name = 'PangenomeDoonerPlugin'
  version = '1.0'

  install(pluginManager) {
    const React = pluginManager.jbrequire('react')
    let prevQueryAssemblyShort = ""

    /** 
     * Find and return the view objects and any subviews currently in display
     */
    function findRelevantViews(session, refAssemblyShort) {
      for (const view of session.views) {
        if (view.type === 'LinearSyntenyView') {
          for (const [i, subview] of view.views.entries()) {
            for (const track of subview.tracks) {
              const trackId = track.configuration.trackId
              if (trackId === `${refAssemblyShort}_doonerDs`) {
                return {
                  refView: subview,
                  queryView: view.views[i ^ 1], // ^ is XOR bit operand (eg: 0 ^ 1 = 1 and 1 ^ 1 = 0)
                  synView: view,
                  trackList: subview.tracks.map(t => t.configuration.trackId),
                  viewType: 'LinearSyntenyView',
                }
              }
            }
          }
        } 
        else if (view.type === 'LinearGenomeView') {
          for (const track of view.tracks) {
            const trackId = track.configuration.trackId
            if (trackId === `${refAssemblyShort}_doonerDs`) {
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
      const keys = Object.keys(feature)
      const refAssembly = feature.__jbrowsefmt.Assembly;
      const refAssemblyShort = refAssembly.split('-')[1].replace('B73', 'B73v5')
      let coords_1, coords_2, queryAssembly_1, queryAssembly_2, queryAssemblyShort_1, queryAssemblyShort_2 = ""
      if (refAssembly == "Zm-B73-REFERENCE-NAM-5.0") {
          coords_1 = feature.za188_best_hit
          coords_2 = feature.zw22_best_hit
          queryAssemblyShort_1 = "A188"
          queryAssemblyShort_2 = "W22"
          queryAssembly_1 = "Zm-A188-REFERENCE-KSU-1.0"
          queryAssembly_2 = "Zm-W22-REFERENCE-NRGENE-2.0"
      }
      else if (refAssembly == "Zm-A188-REFERENCE-KSU-1.0") {
          coords_1 = feature.zb3_best_hit
          coords_2 = feature.zw22_best_hit
          queryAssemblyShort_1 = "B73v5"
          queryAssemblyShort_2 = "W22"
          queryAssembly_1 = "Zm-B73-REFERENCE-NAM-5.0"
          queryAssembly_2 = "Zm-W22-REFERENCE-NRGENE-2.0"
      }
      else { //W22
          coords_1 = feature.zb73_best_hit
          coords_2 = feature.za188_best_hit
          queryAssemblyShort_1 = "B73v5"
          queryAssemblyShort_2 = "A188"
          queryAssembly_1 = "Zm-B73-REFERENCE-NAM-5.0"
          queryAssembly_2 = "Zm-A188-REFERENCE-KSU-1.0"
      }
    
      return React.createElement('div', null,
        React.createElement('center', null,
          React.createElement('span', null, 'View this SNP on the '),
          React.createElement('br', null),
          React.createElement('a', {
            href: '#!',
            onClick: event => {
              event.preventDefault()

              let {
                refView,
                queryView,
                synView,
                trackList,
                viewType
              } = findRelevantViews(session, refAssemblyShort)
              
              if (!refView) { 
                console.log("refView not found")
                return
              }
              
              const doonerTrack = queryAssemblyShort_1+"_doonerDs"
              const coordsSplit = coords_1.split(':')
              const posSplit = coordsSplit[1].split('..')
              const refRegion = refView.getSelectedRegions()[0]
              const padding = Math.round((refRegion.end - refRegion.start) / 2)
              const queryChr = coordsSplit[0]
              const queryStart = parseInt(posSplit[0])
              const queryEnd = parseInt(posSplit[1])
              const queryLoc = `${queryChr}:${queryStart - padding}-${queryEnd + padding}`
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
                        assembly: queryAssembly_1,
                        loc: queryLoc,
                        tracks: [
                          `${queryAssemblyShort_1}_gene_models_official`,
                          doonerTrack
                        ]
                      },
                    },
                  ],
                })
                view.showTrack(`${refAssemblyShort}_to_${queryAssemblyShort_1}_pif`)
                session.removeView(refView)
                refView = view.views[0]
                queryView = view.views[1]
              } else { 
                //Refreshing a synteny view
                if (prevQueryAssemblyShort != queryAssemblyShort_1) {
                    //New assembly in the queryView, need to clean out the old one
                    const prevQueryTrackList = queryView.tracks.map(t => t.configuration.trackId)
                    prevQueryTrackList.forEach(trackId => {
                      queryView.hideTrack(trackId)
                    });
                    synView.hideTrack(`${refAssemblyShort}_to_${prevQueryAssemblyShort}_pif`)
                }
                
                const newLoc = {
                  assemblyName: queryAssembly,
                  refName: queryChr,
                  start: queryStart - padding,
                  end: queryEnd + padding,
                }
                
                queryView.navToLocations([newLoc])
                queryView.showTrack(`${queryAssemblyShort_1}_gene_models_official`)
                queryView.showTrack(doonerTrack)
                if (synView.levels[0].tracks.length === 0) { 
                  synView.showTrack(`${refAssemblyShort}_to_${queryAssemblyShort_1}_pif`)
                }
              }

              refView.setHighlight([{ start: feature.start, end: feature.end, refName: feature.refName }])
              queryView.setHighlight([{ start: queryStart, end: queryEnd, refName: queryChr }])
              prevQueryAssemblyShort = queryAssemblyShort_1
            }
          }, `${queryAssembly_1} genome browser.`),
          React.createElement('br', null),
          React.createElement('br', null),
          React.createElement('span', null, 'View this SNP on the '),
          React.createElement('br', null),
          React.createElement('a', {
            href: '#!',
            onClick: event => {
              event.preventDefault()
              console.log("2nd link clicked")
              let {
                refView,
                queryView,
                synView,
                trackList,
                viewType
              } = findRelevantViews(session, refAssemblyShort)
              
              if (!refView) { 
                console.log("refView not found")
                return
              }
              const doonerTrack = queryAssemblyShort_2+"_doonerDs"
              const coordsSplit = coords_2.split(':')
              const posSplit = coordsSplit[1].split('..')
              const refRegion = refView.getSelectedRegions()[0]
              const padding = Math.round((refRegion.end - refRegion.start) / 2)
              const queryChr = coordsSplit[0]
              const queryStart = parseInt(posSplit[0])
              const queryEnd = parseInt(posSplit[1])
              const queryLoc = `${queryChr}:${queryStart - padding}-${queryEnd + padding}`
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
                        assembly: queryAssembly_2,
                        loc: queryLoc,
                        tracks: [
                          `${queryAssemblyShort_2}_gene_models_official`,
                          doonerTrack
                        ]
                      },
                    },
                  ],
                })
                view.showTrack(`${refAssemblyShort}_to_${queryAssemblyShort_2}_pif`)
                session.removeView(refView)
                refView = view.views[0]
                queryView = view.views[1]
              } else { 
                //Refreshing a synteny view
                if (prevQueryAssemblyShort != queryAssemblyShort_2) {
                    //New assembly in the queryView, need to clean out the old one
                    const prevQueryTrackList = queryView.tracks.map(t => t.configuration.trackId)
                    prevQueryTrackList.forEach(trackId => {
                      queryView.hideTrack(trackId)
                    });
                    synView.hideTrack(`${refAssemblyShort}_to_${prevQueryAssemblyShort}_pif`)
                }
                
                const newLoc = {
                  assemblyName: queryAssembly,
                  refName: queryChr,
                  start: queryStart - padding,
                  end: queryEnd + padding,
                }
                
                queryView.navToLocations([newLoc])
                queryView.showTrack(`${queryAssemblyShort_2}_gene_models_official`)
                queryView.showTrack(doonerTrack)
                if (synView.levels[0].tracks.length === 0) { 
                  console.log(`showing pif track for ${refAssemblyShort} -> ${queryAssemblyShort_2}`)
                  synView.showTrack(`${refAssemblyShort}_to_${queryAssemblyShort_2}_pif`)
                }
              }

              refView.setHighlight([{ start: feature.start, end: feature.end, refName: feature.refName }])
              queryView.setHighlight([{ start: queryStart, end: queryEnd, refName: queryChr }])
              prevQueryAssemblyShort = queryAssemblyShort_2
            }
          }, `${queryAssembly_2} genome browser.`)
        )
      )
    }

    const validIds = ['B73v5_doonerDs', 'A188_doonerDs', 'W22_doonerDs']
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

;(typeof self !== 'undefined' ? self : window).JBrowsePluginPangenomeDoonerPlugin = {
  default: PangenomeDoonerPlugin,
}