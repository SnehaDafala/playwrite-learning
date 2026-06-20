//let arr = [100,30, 40];
//console.log(arr);

//for(let a =0; a<arr.length; a++){
    //let arrValue=arr[a]
    //arrValue= arrValue * arrValue
    //arr[a]=arrValue
//}
//console.log(arr)

//let arr = [10, 20,30];
//for(const b of arr){
   // console.log(b);
//}
//let arr = [100,30, 40];

//-----print the value in array

//let marks =[70, 89, 90]
//math=89
//art=70
//english=90
//console.log(marks[0], marks[1], marks[2])

//---change value in array list

//let marks =[70, 89, 90]
//marks[2]=100;
//marks[0]=100;
//marks[1]=100
//console.log(marks)


//----shift value remove value from start
//let marks =[70, 89, 90]
//marks.shift();
//console.log(marks);


//----pop function remove value fro last

//let marks =[70, 89, 90]
//marks.pop();
//console.log(marks);


//---unshift function add value the start
//let marks =[70, 89, 90]
//marks.unshift(78);
//console.log(marks);

//---shift function add value the start
//let marks =[70, 89, 90]
//marks.shift();
//console.log(marks);


//----slice
//let marks=[0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
//const slicedArr = marks.slice(3, 7);
//console.log(slicedArr);

//--splice---we can remove from middle and add
//let marks=[11, 22, 33, 44, 55, 66, 77, 88, 99];
//marks.splice(3,2);
//console.log(marks);

//let marks=[11, 22, 33, 44, 55, 66, 77, 88, 99];
//marks.splice(3,2, 67, 89, 90,);
//console.log(marks);

//let marks=[11.67, 22, 33, 44, 55, 66, 77, 88, 99];
//marks.splice(3,2, 67, 89, 90,);
//console.log(marks);

////let marks=[11.67, 22, 33, 44, 55, 66, 77, 88, 99];
//marks.splice(3,2, 67, 89, 90,);
//console.log(marks);


//let marks=[11.67, 22, 33, 44, 55, 66, 77, 88, 99];
//marks.splice(3,-2, 67, 89, 90,);
//console.log(marks);

let marks=[11.67, 22, 33, 44, 55, 66, 77, 88, 99];
marks.splice(-3,2, 67, 89, 90,);
console.log(marks);
            