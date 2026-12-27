var wms_layers = [];


        var lyr_ESRIShadedRelief_0 = new ol.layer.Tile({
            'title': 'ESRI Shaded Relief',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_JenisTanahAmpekKoto_1 = new ol.format.GeoJSON();
var features_JenisTanahAmpekKoto_1 = format_JenisTanahAmpekKoto_1.readFeatures(json_JenisTanahAmpekKoto_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JenisTanahAmpekKoto_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JenisTanahAmpekKoto_1.addFeatures(features_JenisTanahAmpekKoto_1);
var lyr_JenisTanahAmpekKoto_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JenisTanahAmpekKoto_1, 
                style: style_JenisTanahAmpekKoto_1,
                popuplayertitle: 'Jenis Tanah Ampek Koto',
                interactive: true,
                title: '<img src="styles/legend/JenisTanahAmpekKoto_1.png" /> Jenis Tanah Ampek Koto'
            });
var lyr_ErodibilitasAmpekKoto_2 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Erodibilitas Ampek Koto<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/ErodibilitasAmpekKoto_2.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [11160912.419381, -43540.077741, 11173276.044282, -30277.665899]
        })
    });

lyr_ESRIShadedRelief_0.setVisible(true);lyr_JenisTanahAmpekKoto_1.setVisible(true);lyr_ErodibilitasAmpekKoto_2.setVisible(true);
var layersList = [lyr_ESRIShadedRelief_0,lyr_JenisTanahAmpekKoto_1,lyr_ErodibilitasAmpekKoto_2];
lyr_JenisTanahAmpekKoto_1.set('fieldAliases', {'fid': 'fid', 'DN': 'DN', 'Jenis Tana': 'Jenis Tana', 'Nilai K': 'Nilai K', });
lyr_JenisTanahAmpekKoto_1.set('fieldImages', {'fid': 'Hidden', 'DN': 'Hidden', 'Jenis Tana': 'TextEdit', 'Nilai K': 'TextEdit', });
lyr_JenisTanahAmpekKoto_1.set('fieldLabels', {'Jenis Tana': 'header label - visible with data', 'Nilai K': 'header label - visible with data', });
lyr_JenisTanahAmpekKoto_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});