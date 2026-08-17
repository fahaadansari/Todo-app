let input=document.querySelector('#input');
let button=document.querySelector('#button');
let ul=document.querySelector('#myList');
let tasks=[];
let savedTasks=localStorage.getItem('myTasks');
if(savedTasks){
    tasks=JSON.parse(savedTasks);
   
    tasks.forEach(function(taskText) {
         let li=document.createElement('li');


        let textSpan = document.createElement('span');
        textSpan.textContent = taskText;
li.appendChild(textSpan);
       
        let delBtn=document.createElement('button');
delBtn.textContent='Remove';
delBtn.addEventListener('click',function(e){
    li.remove();
     tasks=tasks.filter(t=>t!==taskText);
        localStorage.setItem('myTasks',JSON.stringify(tasks));
})
li.appendChild(delBtn);
ul.appendChild(li);
    });
}
button.addEventListener('click',function(e){
    if(input.value!==''){
        let textValue=input.value;
        tasks.push(textValue);
        localStorage.setItem('myTasks',JSON.stringify(tasks));
        let li=document.createElement('li');
        let textSpan = document.createElement('span');
textSpan.textContent = textValue;
li.appendChild(textSpan);
        ul.appendChild(li);
        let delBtn=document.createElement('button');
delBtn.textContent='Remove';
delBtn.addEventListener('click',function(e){
    li.remove();
    tasks=tasks.filter(t=>t!==textValue);
        localStorage.setItem('myTasks',JSON.stringify(tasks));
})
li.appendChild(delBtn);
        input.value='';
    }
    else{
        alert("please insert any task to add");
    }
})
