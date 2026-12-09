
class PangenomeSNPsPlugin {
  name = 'PangenomeSNPsPlugin'
  version = '1.0'

  install(pluginManager) {
    const React = pluginManager.jbrequire('react')

    function ExtraFeaturePanel({ feature }) {

      let queryAssembly, queryAssemblyShort, featAssemblyShort, coords_key, queryLoc, queryChr, queryStart, queryEnd, curTrackId = "";
      const keys = Object.keys(feature);
      featAssemblyShort = feature.__jbrowsefmt.Assembly;

      //Get the genome that this track is for
      keys.forEach(function(value) {
        if (value.includes("_coords")) {
          coords_key = value;
          queryAssemblyShort = value.split("_")[0].toUpperCase().replace("B73", "B73v5");
          queryAssembly = (queryAssemblyShort == "B73v5") ? "Zm-B73-REFERENCE-NAM-5.0" : "Zm-"+queryAssemblyShort+"-REFERENCE-NAM-1.0";
          console.log("coords_key = ", coords_key);
          console.log("queryAssemblyShort = ", queryAssemblyShort);
        }
      });
      
      return React.createElement('div', null, [
       React.createElement(
          'center',
          null,
        React.createElement(
          'span',
          null,
          'View this SNP on the '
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
              const session = pluginManager.rootModel.session
              
              //refView = current view of the feature that was clicked
              let refView, queryView, synView = {} //session.views[0]
              let curViewType = ""
              let refViewTrackList = []
              let foundView = false
              
              //Get the list of tracks currently open in the refAssembly (for Linear Genome Views) and the queryAssembly (for LinearSyntenyViews)
              for (let i = 0; i < session.views.length; i++) {
                 let tmpTrackList = []
                 let view = session.views[i]
                 if (view.type === "LinearSyntenyView") { //Need to iterate through subviews 
                   for (let i = 0; i < view.views.length; i++) {
                     let subview = view.views[i];
                     subview.tracks.forEach(track => {
                       let trackId = track.configuration.trackId
                       if ((queryAssemblyShort != "B73v5" && trackId == 'gwas_'+queryAssemblyShort+"_snps") ||
                       (queryAssemblyShort == "B73v5" && trackId == featAssemblyShort+"_gwas_snps")) { 
                         refView = subview
                         queryView = (i % 2 == 0) ? view.views[i+1] : view.views[i-1]
                         synView = view
                         curViewType = "LinearSyntenyView"
                         foundView = true
                       }
                       tmpTrackList.push(track.configuration.trackId)
                     })
                     if (foundView) {
                       break
                     }
                   }
                 }
                 else if (view.type === "LinearGenomeView") { 
                   session.views[i].tracks.forEach(track => {
                     let trackId = track.configuration.trackId
                     //if (trackId == 'gwas_'+queryAssemblyShort+"_snps") {
                     if ((queryAssemblyShort != "B73v5" && trackId == 'gwas_'+queryAssemblyShort+"_snps") ||
                       (queryAssemblyShort == "B73v5" && trackId == featAssemblyShort+"_gwas_snps")) { 
                       refView = session.views[i]
                       curViewType = session.views[i].type
                       foundView = true
                     }
                     tmpTrackList.push(track.configuration.trackId)
                   })
                 }
                 if (foundView) {
                   refViewTrackList = tmpTrackList
                   break
                 }
              }
           
              //refAssembly = the assembly of the feature that is clicked
              const refAssembly =  (queryAssemblyShort === "B73v5") ? 
                     'Zm-'+featAssemblyShort+'-REFERENCE-NAM-1.0' : 
                     "Zm-B73-REFERENCE-NAM-5.0"
              const refAssemblyShort = refAssembly.split("-")[1].replace("B73", "B73v5");
              const coords_split = feature[coords_key].split(":");
              const pos_split = coords_split[1].split("_");
              const refStart = refView.getSelectedRegions()[0].start
              const refEnd = refView.getSelectedRegions()[0].end
              const refLoc = refView.getSelectedRegions()[0].refName + ":" + refStart + "-" + refEnd
              const padding = Math.round((parseInt(refEnd) - parseInt(refStart)) / 2)
              queryChr = coords_split[0];
              queryStart = pos_split[0];
              queryEnd = pos_split[1];
              queryLoc = queryChr + ":" + parseInt(queryStart) - padding + "-" + parseInt(queryEnd) + padding;

              let view = {}
              if (curViewType === "LinearGenomeView") {
                view = session.addView('LinearSyntenyView', {
                  type: 'LinearSyntenyView',
                  views: [
                    {
                      type: 'LinearGenomeView',
                      init: {
                        assembly: refAssembly,
                        loc: refLoc,
                        tracks: refViewTrackList,
                      },
                    },
                    {
                      type: 'LinearGenomeView',
                      init: {
                        assembly: queryAssembly,
                        loc: queryLoc,
                        tracks: [queryAssemblyShort+'_gene_models_official', queryAssemblyShort+'_gwas_snps']
                      }
                    },
                  ],
                })
                view.showTrack(refAssemblyShort+'_to_'+queryAssemblyShort+'_pif')
                session.removeView(refView) //remove it since it was replaced by the LinearSyntenyView added above
                refView = view.views[0]
                queryView = view.views[1]
              }
              else { //LinearSyntenyView, update the query subview
                const queryLocString = {
                   assemblyName: queryAssembly,
                   refName: queryChr,
                   start: parseInt(queryStart) - padding,
                   end: parseInt(queryEnd) + padding
                }

                queryView.navToLocations([queryLocString])
                queryView.showTrack(queryAssemblyShort+"_gene_models_official")
                queryView.showTrack(queryAssemblyShort+"_gwas_snps")
                if (synView.levels[0].tracks.length == 0) {
                  synView.showTrack(refAssemblyShort+"_to_"+queryAssemblyShort+"_pif")
                }
              }
              
              refView.setHighlight([{
                start: feature.start,
                end: feature.end,
                refName: feature.refName
              }])
              queryView.setHighlight([{
                start: queryStart,
                end: queryEnd,
                refName: queryChr
              }])
            },
          },
          queryAssembly + ' genome browser.',
        )

       ),
      ])
    }

    pluginManager.addToExtensionPoint(
      'Core-extraFeaturePanel',
      (DefaultFeatureExtra, { model }) => {
        return model.trackId === 'gwas_B97_snps'
          ? { name: 'Pangenome navigator', Component: ExtraFeaturePanel }
          : DefaultFeatureExtra
      },
    )
    
    pluginManager.addToExtensionPoint(
      'Core-extraFeaturePanel',
      (DefaultFeatureExtra, { model }) => {
        return model.trackId === 'B97_gwas_snps'
          ? { name: 'Pangenome navigator', Component: ExtraFeaturePanel }
          : DefaultFeatureExtra
      },
    )
  }

  configure() {}
}

  // the plugin will be included in both the main thread and web worker, so
  // install plugin to either window or self (webworker global scope)
  ;(typeof self !== 'undefined' ? self : window).JBrowsePluginPangenomeSNPsPlugin = {
    default: PangenomeSNPsPlugin,
  }
