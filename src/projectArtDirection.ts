// Editorial direction for recovered projects. Applies only when the full archive is available.
export type ArtDirection = {
  style: "cinema" | "theatre" | "gallery" | "editorial";
  label: string;
  statement: string;
  chapters: {at:number;title:string;note:string}[];
};
const directions: Record<string,ArtDirection> = {
 "254028137": {style:"cinema",label:"A STUDY IN SETS",statement:"Water, stone, movement. Three constructed worlds seen from the other side of the camera.",chapters:[{at:0,title:"Water & stone",note:"01 / THE OPENING"},{at:8,title:"Temple & movement",note:"02 / THE SET"},{at:19,title:"Blue studio",note:"03 / THE COLOR FIELD"},{at:22,title:"The extended edit",note:"04 / ADDITIONAL VIEWS"}]},
 "227711055": {style:"gallery",label:"A STUDY IN MOVEMENT",statement:"Bodies, fabric and light. An expressive theatre of forms, isolated against darkness.",chapters:[{at:0,title:"Movement I",note:"01 / THE BODY"},{at:12,title:"Movement II",note:"02 / GESTURE"},{at:24,title:"Movement III",note:"03 / FORM"},{at:36,title:"Further studies",note:"04 / THE EXTENDED EDIT"}]},
 "237017487": {style:"theatre",label:"A THEATRICAL ENSEMBLE",statement:"One room, a chair, a clock. A succession of characters inhabiting the same space.",chapters:[{at:0,title:"The room",note:"01 / THE SETTING"},{at:6,title:"The ensemble",note:"02 / CHARACTERS"},{at:19,title:"Further portraits",note:"03 / THE EXTENDED EDIT"}]},
 "237506971": {style:"editorial",label:"FASHION / NAGHAM SALEH",statement:"An editorial journey through color, silhouette, street and interior.",chapters:[{at:0,title:"An editorial study",note:"01 / FORM"},{at:6,title:"A change of rhythm",note:"02 / CONTRAST"},{at:13,title:"Further looks",note:"03 / THE EXTENDED EDIT"}]}
};
export const directionFor=(id:string,expanded:boolean):ArtDirection|undefined=>expanded?directions[id]:undefined;
