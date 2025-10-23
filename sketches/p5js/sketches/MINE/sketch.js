// JOLIGONES - DESSIN 33

// ----------------------------------------------------
let NP=480,PI=Math.PI;
let K=400,AN=19*PI/60,RA=.996;
let L=20;

let RRR=0.10*NP;
let X = 0/*(NP-RR)/2*/,Y=(NP-RRR)/2; // ERREUR BOUQUIN ? MODIFICATION DE Y 
// ----------------------------------------------------
function setup() 
{
  INIT2(900);
  
  //LPRINT(`M${X},${Y}`);
  for (let J = 2; J < L; J++){
    let AA=0,RR=0.10*NP;
    X = 0;
    Y = 0/*(NP-RRR)/2 */+ (J*10);
    for (let I = 0; /*I < K*/NP > X; I++) 
    {
      X = (X+RR*cos(AN));
      Y = (Y+RR*sin(AA))+(2*J);
      if(NP > X){
        LPRINT(`D${int(X)},${int(1.7*Y)}`);
      }
      AA=AA+AN, RR=RR*AN;
    }
  }
  
  TRACE2();
}