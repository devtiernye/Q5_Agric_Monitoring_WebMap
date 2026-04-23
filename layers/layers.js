var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_MilletProductionArea_1 = new ol.format.GeoJSON();
var features_MilletProductionArea_1 = format_MilletProductionArea_1.readFeatures(json_MilletProductionArea_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MilletProductionArea_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MilletProductionArea_1.addFeatures(features_MilletProductionArea_1);
var lyr_MilletProductionArea_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MilletProductionArea_1, 
                style: style_MilletProductionArea_1,
                popuplayertitle: 'Millet Production Area',
                interactive: true,
                title: '<img src="styles/legend/MilletProductionArea_1.png" /> Millet Production Area'
            });
var format_MaizeProductionArea_2 = new ol.format.GeoJSON();
var features_MaizeProductionArea_2 = format_MaizeProductionArea_2.readFeatures(json_MaizeProductionArea_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MaizeProductionArea_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MaizeProductionArea_2.addFeatures(features_MaizeProductionArea_2);
var lyr_MaizeProductionArea_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MaizeProductionArea_2, 
                style: style_MaizeProductionArea_2,
                popuplayertitle: 'Maize Production Area',
                interactive: true,
                title: '<img src="styles/legend/MaizeProductionArea_2.png" /> Maize Production Area'
            });

lyr_OSMStandard_0.setVisible(true);lyr_MilletProductionArea_1.setVisible(true);lyr_MaizeProductionArea_2.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_MilletProductionArea_1,lyr_MaizeProductionArea_2];
lyr_MilletProductionArea_1.set('fieldAliases', {'field ID': 'field ID', 'crop': 'crop', 'yield': 'yield', 'year': 'year', });
lyr_MaizeProductionArea_2.set('fieldAliases', {'field ID': 'field ID', 'crop': 'crop', 'yield': 'yield', 'year': 'year', });
lyr_MilletProductionArea_1.set('fieldImages', {'field ID': 'Range', 'crop': 'TextEdit', 'yield': 'TextEdit', 'year': 'Range', });
lyr_MaizeProductionArea_2.set('fieldImages', {'field ID': 'Range', 'crop': 'TextEdit', 'yield': 'TextEdit', 'year': 'Range', });
lyr_MilletProductionArea_1.set('fieldLabels', {'field ID': 'header label - always visible', 'crop': 'header label - always visible', 'yield': 'header label - always visible', 'year': 'header label - always visible', });
lyr_MaizeProductionArea_2.set('fieldLabels', {'field ID': 'header label - always visible', 'crop': 'header label - always visible', 'yield': 'header label - always visible', 'year': 'hidden field', });
lyr_MaizeProductionArea_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});