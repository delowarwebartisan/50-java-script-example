// example one
let content_one=document.querySelector('.cont_one');
let btn1=document.querySelector('.btn1');

btn1.addEventListener('click',function(){
	content_one.innerHTML='Ok you done';
});


// example two
let btn_two=document.querySelector('.btn2');
let btn_three=document.querySelector('.btn3');
let light=document.querySelector('#light');

btn_two.addEventListener('click',function(){
	light.src='img/lighton.png';
});

btn_three.addEventListener('click',function(){
	light.src="img/lightoff.png";
});


// three example
let btn4=document.querySelector('.btn4');
let font_chang=document.querySelector('.font_chan');

btn4.addEventListener('click',function(){
	font_chang.style.fontSize='50px';
});

// example four
console.log('Allah hu akbar');

// example five
let a=5;
let b=7;
let d
let sum=document.querySelector('#summation1');
 d=a+b;
sum.innerHTML='a+b='+d;

// example six

let c
let multi=document.querySelector('#multi1');
 c=a*b;
multi.innerHTML='a*b='+c;

// example seven

let l
let divbit=document.querySelector('#divete');
 l=a/b;
divbit.innerHTML='a/b='+l;

// example eight
a=15;
let e
let modu=document.querySelector('#modulas1');
 e=a%b;
modu.innerHTML='a%b='+e;

// example ninr
let x="Allah hu akbar";
let y=12345;
let z=true;
let f=null;
let g=[1,2,34];

let type=document.querySelector('#type1');
let type2=document.querySelector('#type2');
let type3=document.querySelector('#type3');
let type4=document.querySelector('#type4');
let type5=document.querySelector('#type5');

type.innerHTML = "x = " + x + " → " + typeof x + "<br>";
type2.innerHTML="y="+y+"→"+typeof y+ '<br>';
type3.innerHTML="z="+z+"→"+typeof z+ '<br>';
type4.innerHTML="f="+f+"→"+typeof f+ '<br>';
type5.innerHTML="g="+g+"→"+typeof g+ '<br>';

// example ten
let btn_rand=document.querySelector('#btn_rand');
let math1=document.querySelector('#math1');
let math2=document.querySelector('#math2');
let math3=document.querySelector('#math3');
let math4=document.querySelector('#math4');
let max1=document.querySelector('#max1');
let min1=document.querySelector('#min1');


let random1=Math.random()*10;


btn_rand.addEventListener('click',function(){
	math1.innerHTML=`10. 1 to 10 random number ${random1}`;
});


let randfloor=Math.floor(Math.random()*40+1);
btn_rand.addEventListener('click',function(){
	math2.innerHTML=`11. 1 to 40 random floor number ${randfloor}`;
});


let randceil=Math.ceil(Math.random()*40+1);
btn_rand.addEventListener('click',function(){
	math3.innerHTML=`12. 1 to 40 random ceil number ${randceil}`;
});

let randround=Math.round(Math.random()*40+1);
btn_rand.addEventListener('click',function(){
	math4.innerHTML=`13. 1 to 40 random round number ${randround}`;
});


let roll=[10,25,7,50,27] ;
let max11=Math.max(...roll);
let min11=Math.min(...roll);
btn_rand.addEventListener('click',function(){
	max1.innerHTML=`14. Max number of roll = ${max11}`;
	min1.innerHTML=`15. Min numbervof roll = ${min11}`;
});

// example seventeen
let t_number=[10,11,25,22,64,67,73,78,88,99,3,2];
let even1=document.querySelector('#even1');
let odd1=document.querySelector('#odd1');
let evenNum=[];
let oddNum=[];
let i=0;

for (i; i<t_number.length;i++){
	if (t_number[i]%2===0){
		evenNum.push(t_number[i]);
	} else {
		oddNum.push(t_number[i]);
	}
};
even1.innerHTML=`Even numbers = ${evenNum}`;
odd1.innerHTML=`Odd numbers = ${oddNum}`;

// example seventeen
t_number=[-10,11,-25,22,-64,67,73,78,-88,99,-3,2];
i=0;

let positivNum=document.querySelector('#positive1');
let negativeNum=document.querySelector('#negative1');
let postiveNumber=[];
let nagetiveNumber=[];

for (i; i<t_number.length;i++){
	if (t_number[i]>=0){
		postiveNumber.push(t_number[i]);
	} else{
		nagetiveNumber.push(t_number[i]);
	}
};
positivNum.innerHTML=`positive numbers = ${postiveNumber}`;
negativeNum.innerHTML=`negative numbers = ${nagetiveNumber}`;

// example eighteen
let peoplelist= [
	{name:'Rahim', age:35},
	{name:'Karim', age:17},
	{name:'Sofik', age:75},
	{name:'lima', age:20},
	{name:'Minhaz', age:37},
	{name:'Rofik', age:12},
	{name:'sazzad', age:15}
];
i=0;

let adultage=document.querySelector('#adult1');
let childage=document.querySelector('#child1');
let adultlist=[];
let childlist=[];

for (i;i<peoplelist.length;i++){
	if (peoplelist[i].age>=18){
		adultlist.push(peoplelist[i].name);
	} else{
		childlist.push(peoplelist[i].name);
	}
};
adultage.innerHTML=`positive numbers = ${adultlist}`;
childage.innerHTML=`negative numbers = ${childlist}`;

// example ninteen
let ban=document.querySelector('#ban1');
let eng=document.querySelector('#eng1');
let mat=document.querySelector('#mat1');
let sci=document.querySelector('#sci1');
let ches=document.querySelector('#ches1');
let acc=document.querySelector('#acc1');
let grade
let subject ={
	bangla:75,
	english:60,
	mathe:95,
	science:85,
	chemestry:25,
	accountin:87
};
i=0

function subgrade(grade){
	if(100<=grade>=80){
		 return"A+"
	} else if (grade>=70){
		return"A";
	} else if(grade>=60){
		return"A-";
	}else if(grade>=50){
		return"B";
	}else if(grade>=40){
		return"C";
	}else{
		return"F";
	}
};

ban.innerHTML=`Bangla= ${subgrade(subject.bangla)}`;
eng.innerHTML=`English= ${subgrade(subject.english)}`;
mat.innerHTML=`Math= ${subgrade(subject.mathe)}`;
sci.innerHTML=`secience= ${subgrade(subject.science)}`;
ches.innerHTML=`Chemestry= ${subgrade(subject.chemestry)}`;
acc.innerHTML=`Accounting= ${subgrade(subject.accountin)}`;

// example twenty

let day1=document.querySelector('#day1');
let daynum=new Date().getDay();
let dayname

switch(daynum){
	

	case 0:
	dayname= 'Today sunday';
	break;

    case 1:
	dayname= 'Today monday';
	break;

	 case 2:
	dayname= 'Today tuesday';
	break;

	 case 3:
	dayname= 'Today wednesday';
	break;

	 case 4:
	dayname= 'Today Thursday';
	break;

	 case 5:
	dayname= 'Today friday';
	break;

    case 6:
	dayname= 'Today saturday';
	break;

	Default;
	dayname='invalid day';

	

};

day1.innerHTML=`${dayname}`;

// example twemty one
let ter1=document.querySelector('#ter1')

let A=7;
let B=5;

let result1= A>B?'Yes getter':'no lesthen';

ter1.innerHTML=result1;

// example twenty two
let dem1=document.querySelector('#dem1')
let dem2=document.querySelector('#dem2')

A=5 

B='5';
 let res2= A==B?'yes equal':'not equl';

 dem1.innerHTML=`== result ${res2}`;

 let res3= A===B?'yes equal':'not equal';

 dem2.innerHTML=`=== result ${res3}`;

 // example twenty three
 let vale=document.querySelector('#val1');
 let vale2=document.querySelector('#val2');

 a=null
 let val1=a??' null value';
 b='it is value'
 let val2=b??'it is null value';

 vale.innerHTML=`result is ${val1}`;
 vale2.innerHTML=` ${val2}`;

 // example twenty four
 let valu=document.querySelector('#valu1');
 let valu2=document.querySelector('#valu2');

let user2={name:'delowar', 
			address:{
			city:'chattagram'
		}
	}
 let valu1=user2?.address?.city??' null value';

 let valu11=user2?.job?.title??'it is null value';

 valu.innerHTML=`result is ${valu}`;
 valu2.innerHTML=` ${valu11}`;

 // example twenty five
 let valu4=document.querySelector('#count1');
 
 for (let i=0; i<=10;i++){
 	valu4.innerHTML +=`${i},`;
 }

 // example twenty six
 let valu5=document.querySelector('#count2');
 
 for (let i=10; i>=1;i--){
 	valu5.innerHTML +=`${i},`;
 }

// example twenty seven
 let valu6=document.querySelector('#count3');
 
a=0

 for (let i=1; i<=10;i++){
 	a+=i
 	valu6.innerHTML =`${a},`;
 }

// example twenty eight
 let valu7=document.querySelector('#count4');
 
b=1;
i=1;

 for ( i=1; i<=10;i++){
 	b*=i
 	valu7.innerHTML =`${b},`;
 }

 // example twenty nine
 let valu8=document.querySelector('#count5');
 
let name1='MD Delowar Hossain ';
i=1;

 for ( i=1; i<=5;i++){
 	valu8.innerHTML +=`${name1} <br>`;
 }

 // example thirty
 let valu9=document.querySelector('#count6');
 

i=1;

 while( i<=5){
 	valu9.innerHTML +=`${i} <br>`;
 	i++;
 }

 // example thirty one
 let valu10=document.querySelector('#count7');
 

let fruits=['Apple', 'Mango','Banana'];

for( let fruit of fruits){
 	valu10.innerHTML +=`${fruit} <br>`;
 	
 }

  // example thirty two
 let valu12=document.querySelector('#count8');
 

let birds=['pegion', 'magpie','owl'];

for( let index in birds){
 	valu12.innerHTML =`${birds} <br>`;
 	
 }

   // example thirty three
 let valu13=document.querySelector('#count9');
 

let bids=['pegion', 'magpie','owl'];

for( let index in bids){

	if (bids[index]==='magpie'){
		break;
	}
 	valu13.innerHTML =`${bids[index]} <br>`;
 	
 }

    // example thirty four
 let valu14=document.querySelector('#count10');
 

let bid=['pegion', 'magpie','owl'];

for( let bi of bid){

	if (bi==='magpie'){
		continue;
	}
 	valu14.innerHTML +=`${bi} <br>`;
 	
 }


    // example thirty five
 let valu15=document.querySelector('#count11');
 
a=1;

for(a;a<=10;a++){
	valu15.innerHTML+=`Multiplication of ${a} <br>`;
	b=1;
	for(b;b<=10;b++){

		valu15.innerHTML+=`${a}X${b}=${a*b} <br>`;
	}


}

    // example thirty six
 let array1=document.querySelector('#array1');
 
let arrayitem=['apple', 'Mango', 'banana','orange'];
array1.innerHTML=`${arrayitem}`;

 

    // example thirty seven
 let array2=document.querySelector('#array2');
 
let arrayitem2=['apple', 'Mango', 'banana','orange'];
 arrayitem2.push('pineapple')

array2.innerHTML=`${arrayitem2}`;

 
    // example thirty eight
 let array3=document.querySelector('#array3');
 
let arrayitem3=['apple', 'Mango', 'banana','orange'];
 arrayitem3.pop('')

array3.innerHTML=`${arrayitem3}`;

 
    // example thirty nine
 let array4=document.querySelector('#array4');
 
let arrayitem4=['apple', 'Mango', 'banana','orange'];
 arrayitem4.shift('')

array4.innerHTML=`${arrayitem4}`;


 
    // example forty
 let array5=document.querySelector('#array5');
 
let arrayitem5=['apple', 'Mango', 'banana','orange'];
 arrayitem5.unshift('lichu')

array5.innerHTML=`${arrayitem5}`; 


  // example forty one
 let array6=document.querySelector('#array6');
 
 arrayitem6=arrayitem5.length;

array6.innerHTML=`${arrayitem6}`;

 
// example forty two
 let array7=document.querySelector('#array7');
 
 arrayitem7=arrayitem5.indexOf('apple');

array7.innerHTML=`${arrayitem7}`;

 

// example forty three
 let array8=document.querySelector('#array8');
 
 arrayitem8=arrayitem5.includes('apple');

array8.innerHTML=`${arrayitem8}`;

 
// example forty four
 let array9=document.querySelector('#array9');
  
  boats=[1, 2, 3, 4];

 arraymap=boats.map(function(n){
 	return n*3
 });

array9.innerHTML=`${arraymap}`;

 // example forty five
 let array10=document.querySelector('#array10');
  
  numberbox=[1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

 oddnum=numberbox.filter(function(n){
 	return n%2===0
 });

array10.innerHTML=`${oddnum}`;

 
// example forty six
 let link1=document.querySelector('#link1');
 let src1=document.querySelector('#src1');
 let changsrc=document.querySelector('#changsrc');
  
 
link1.setAttribute('href','https://www.delowarwebartisan.com/');
 

changsrc.addEventListener('click',function(){
	src1.src='img/lighton.png';
})


// example forty seven eight and nine

 let ul1=document.querySelector('#ul1');
 let changsrc2=document.querySelector('#changsrc2');
  
 
changsrc2.addEventListener('click',function(){
	let li=document.createElement('li');
	li.textContent='createElement, appendChild, textcontent';
	ul1.appendChild(li);
})

// example fifty

 let valu111=document.querySelector('#valu111');
 let name11=document.querySelector('#name11');
 let changsrc3=document.querySelector('#changsrc3');
  
 
changsrc3.addEventListener('click',function(){
	let val11=valu111.value;
	name11.innerText=val11;
	valu11.value='';
})

