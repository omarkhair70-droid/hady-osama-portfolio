// Editorial direction for recovered projects. Applies only when the full archive is available.
export type ArtDirection = {
  style: "cinema" | "theatre" | "gallery" | "editorial" | "nocturne" | "monochrome" | "dialogue" | "optical";
  label: string;
  statement: string;
  chapters: {at:number;title:string;note:string}[];
};
const directions: Record<string,ArtDirection> = {
 "254028137": {style:"cinema",label:"A STUDY IN SETS",statement:"Water, stone, movement. Three constructed worlds seen from the other side of the camera.",chapters:[{at:0,title:"Water & stone",note:"01 / THE OPENING"},{at:8,title:"Temple & movement",note:"02 / THE SET"},{at:19,title:"Blue studio",note:"03 / THE COLOR FIELD"},{at:22,title:"The extended edit",note:"04 / ADDITIONAL VIEWS"}]},
 "227711055": {style:"gallery",label:"A STUDY IN MOVEMENT",statement:"Bodies, fabric and light. An expressive theatre of forms, isolated against darkness.",chapters:[{at:0,title:"Movement I",note:"01 / THE BODY"},{at:12,title:"Movement II",note:"02 / GESTURE"},{at:24,title:"Movement III",note:"03 / FORM"},{at:36,title:"Further studies",note:"04 / THE EXTENDED EDIT"}]},
 "237017487": {style:"theatre",label:"A THEATRICAL ENSEMBLE",statement:"One room, a chair, a clock. A succession of characters inhabiting the same space.",chapters:[{at:0,title:"The room",note:"01 / THE SETTING"},{at:6,title:"The ensemble",note:"02 / CHARACTERS"},{at:19,title:"Further portraits",note:"03 / THE EXTENDED EDIT"}]},
 "237506971": {style:"editorial",label:"FASHION / NAGHAM SALEH",statement:"An editorial journey through color, silhouette, street and interior.",chapters:[{at:0,title:"An editorial study",note:"01 / FORM"},{at:6,title:"A change of rhythm",note:"02 / CONTRAST"},{at:13,title:"Further looks",note:"03 / THE EXTENDED EDIT"}]},
 "Dd9bTggjN9z": {style:"nocturne",label:"A CITY IN FOUR MOVEMENTS",statement:"Daylight on the rooftop, geometry inside the stairwell, teal-lit streets after dark. The same city seen through changing light.",chapters:[{at:0,title:"Above the city",note:"01 / DAYLIGHT"},{at:9,title:"The stairwell",note:"02 / GEOMETRY"},{at:17,title:"After dark",note:"03 / NIGHT"},{at:31,title:"Return to the stairwell",note:"04 / PERSPECTIVE"}]},
 "Dfm5ppZiHQi": {style:"monochrome",label:"WEAR YOUR FEELINGS / ARWA ELBASHA",statement:"A study of gesture, shadow and the stories carried by clothing. Black and white leaves room for the body to speak.",chapters:[{at:0,title:"The silhouette",note:"01 / SHADOW & FORM"},{at:6,title:"The gesture",note:"02 / BODY & CLOTHING"},{at:11,title:"The garment",note:"03 / DETAIL"}]},
 "DdrgYezjOCT": {style:"dialogue",label:"ARSENIK × AMIRA ADEEB",statement:"Two podiums, two protagonists, one constructed stage. Portraits and production stills move between individual presence and shared space.",chapters:[{at:0,title:"One side",note:"01 / ARSENIK"},{at:7,title:"The encounter",note:"02 / THE SHARED STAGE"},{at:15,title:"The other side",note:"03 / AMIRA ADEEB"}]},
 "215614703": {style:"optical",label:"A STUDY IN REFRACTION",statement:"Glass changes the relationship between the face and the lens. Color, monochrome and reflected light become part of the portrait.",chapters:[{at:0,title:"Through glass",note:"01 / REFRACTION"},{at:3,title:"Fragments of a face",note:"02 / LIGHT & CONTRAST"},{at:8,title:"Return to color",note:"03 / THE CLOSING"}]}

};
export const directionFor=(id:string,expanded:boolean):ArtDirection|undefined=>expanded?directions[id]:undefined;
