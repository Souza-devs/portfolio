import * as THREE from 'three';
// Shared palette for the hero and the studio. Hex values are display (sRGB) colors.
export function styleAvatar(mesh){
 const name=mesh.name.toLowerCase().replace(/[\s_]/g,'');
 const color=name.startsWith('hair')?0x171619:name.startsWith('brow')?0x191718:name.startsWith('blackeye')?0x050505:/^(face|ear|neck)/.test(name)?0xc99270:/^logo/.test(name)?0xececec:/^drawstring/.test(name)?0x9a9b9f:/^hoodrim/.test(name)?0x292a2e:0x222327;
 mesh.material=new THREE.MeshStandardMaterial({color,roughness:name.startsWith('hair')?.68:name.startsWith('blackeye')?.5:.85,metalness:0});
 mesh.castShadow=true;mesh.receiveShadow=true;
}
