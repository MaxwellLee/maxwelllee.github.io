// WGS84 anchors from © OpenStreetMap contributors (ODbL).
// Way links are retained so each footprint can be checked against the rendered map.
export const futianPlaces = [
  // Compound between the two towers. Door number confirmed in the municipal register:
  // https://meeb.sz.gov.cn/attachment/1/1382/1382735/10999480.pdf#page=25
  // https://www.openstreetmap.org/way/1429863080
  { name: '香景大厦', lat: 22.554851, lon: 114.034110,
    aliases: ['香景', '莲花路2034号', '香景大厦小区', '香景大厦裙楼', 'Xiangjing Dasha'] },
  // https://www.openstreetmap.org/way/1561475837 and /way/1561475838
  // 78.3 m is the existing model's height for each 24-storey tower.
  { name: '香景大厦1栋', lat: 22.554714, lon: 114.033963, height: 78.3,
    aliases: ['香景大厦一栋', '香景大厦1幢', '香景大厦1号楼'] },
  { name: '香景大厦2栋', lat: 22.554987, lon: 114.034256, height: 78.3,
    aliases: ['香景大厦二栋', '香景大厦2幢', '香景大厦2号楼'] },
  // The water polygon is concave. This waypoint lies in the open water.
  // https://www.openstreetmap.org/way/25482483
  // https://www.szft.gov.cn/xxgk/bmtzgg/content/post_13085170.html
  { name: '香蜜湖', lat: 22.548314, lon: 114.027719,
    aliases: ['香蜜湖水库', '香茅场水库', 'Xiangmihu', 'Xiangmi Lake', 'Honey Lake'] },
  // Surface above the separately mapped underground metro station.
  // https://www.openstreetmap.org/way/1301536051
  { name: '香蜜湖站', lat: 22.541617, lon: 114.033991,
    aliases: ['香蜜湖地铁站', '地铁1号线香蜜湖站', 'Xiangmihu Station'] }
];
