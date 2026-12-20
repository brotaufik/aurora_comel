export const modes = {count:{title:'Jom mengira',icon:'🍎',desc:'Sentuh, kira dan pilih!',color:'peach'},number:{title:'Kenal nombor',icon:'🔢',desc:'Cari nombor yang disebut.',color:'lavender'},add:{title:'Tambah ceria',icon:'✨',desc:'Gabungkan dan kira semua.',color:'mint'}};
export function question(mode, age, round=0, rng=Math.random) {
 const max=age===4?5:10;
 const random=(a,b)=>a+Math.floor(rng()*(b-a+1));
 let answer=random(1,max),a=0,b=0;
 if(mode==='add'){answer=random(2,max);a=random(1,answer-1);b=answer-a;}
 const set=new Set([answer]); while(set.size<3)set.add(random(mode==='add'?2:1,max));
 const choices=[...set]; for(let i=choices.length-1;i>0;i--){const j=random(0,i);[choices[i],choices[j]]=[choices[j],choices[i]];}
 return {mode,answer,a,b,choices,round,prompt:mode==='count'?'Berapa biji epal?':mode==='number'?`Cari nombor ${answer}`:`${a} tambah ${b} jadi berapa?`};
}
