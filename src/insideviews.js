// Matched to the four indoor reference photos, in the portal's local frame.
// The walk start remains on the corresponding floor behind each railing.
{
 const point=(x,z)=>jwAim(1142.45,358.41,7*rad,x,z)
 jwLookout('13-hall','一层门厅',[...point(-.961,4.95),1.773,...point(-1.537,-14.877),.015,66],0)
 jwLookout('13-platform','二层学习平台',[...point(3.647,-25.148),6.628,...point(-7.962,-16.709),-.213,68.1],1)
 jwLookout('13-pingpong','三层乒乓球桌',[...point(5.427,-13.48),10.633,...point(-10.831,-6.679),-.199,73.31],3)
 jwLookout('13-atrium','四层俯看中庭',[...point(1.788,-24.793),14.723,...point(.518,-14.886),-.586,87.62],4)
 // The lens leans over the cap rail. Start walking a small step behind it.
 viewsJW['13-atrium'][2]=point(1.788,-25.142)
}
