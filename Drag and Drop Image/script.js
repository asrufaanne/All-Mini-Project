const DragArea=document.querySelector(".appbody"),
DragText=DragArea.querySelector("h3"),
button=DragArea.querySelector("button"),
input=DragArea.querySelector("input");

let myfile;

button.onclick=function(){
    input.click()
}

input.addEventListener("change",function(){
    myfile=this.files[0];
    DragArea.classList.add("active");
    showme()
})

DragArea.addEventListener("dragover",function(event){
 event.preventDefault();
 DragArea.classList.add("active")
 DragArea.textContent="Release to upload file";

})

DragArea.addEventListener("dragleave",function(){
    DragArea.classList.remove("active");
     DragArea.textContent="Drag & Drop";
});

DragArea.addEventListener("drop", function(event){
  event.preventDefault();
  myfile=event.dataTransfer.files[0];

  showme()
})

function showme(){
    let filetype=myfile.type;
    let validEx=['image/jpeg','image/jpg','image/png'];

    if(validEx.includes(filetype)){
        let filereader= new FileReader();

    filereader.onload= function (){
        let imageURL=filereader.result;
        let img=`<img src="${imageURL}" alt="">`

        DragArea.innerHTML=img
    }

    filereader.readAsDataURL(myfile);
    }

    else{
        alert("Not valid");
        DragArea.classList.remove("active");
     DragArea.textContent="Drag & Drop";

    }
}