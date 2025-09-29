const data=JSON.parse(localStorage.getItem("notes"))||[];
const showFormBtn = document.querySelector("#showFormBtn");
const overlay = document.querySelector(".overlay");
const addNoteForm = document.querySelector(".form");
showFormBtn.addEventListener('click',()=> {
  
  overlay.classList.add("showOverlay");
  addNoteForm.style.bottom = "0%";
});
overlay.addEventListener('click',()=> {
  console.log("clicked");
  overlay.classList.remove("showOverlay");
  addNoteForm.style.bottom = "-100%";
});
function generateId(len=8){
    const possiblechars="abcdefghijklmnopqrstuvwxyz";
    let id='';
    for(let i=0;i<len;i++){
        id+=possiblechars[Math.floor(Math.random()*possiblechars.length)];
    }
    return id;
}
//update
function update(notes){
    const allNotesSpan=document.querySelector(".btn-gray span:first-child");
    const doneNote=document.querySelector(".btn-green  span:first-child");
    const pendingNote=document.querySelector(".btn-yellow span:first-child");
    allNotesSpan.textContent=notes.length;
    doneNote.textContent=notes.filter(note=>note.status=="done").length;
    pendingNote.textContent=notes.filter(note=>note.status=="pending").length;
    
};
//search
const input=document.querySelector(".search_input");
input.addEventListener("input",()=>{
    const text=input.value;
    const searchData=data.filter((note)=>{
        const regex =new RegExp(text,"i");
        return regex.test(note.text)
    });
    addNote(searchData);
    update(data);

});
// changer status
function setDone(){
    const buttons=document.querySelectorAll('.done');
    buttons.forEach(btn=>{
        btn.addEventListener('click',()=>{
            const noteid=btn.getAttribute('data-id');
            const note=data.find(n=>n.id===noteid);
            if(note){
                note.status=note.status==='done'?'pending':'done';
                localStorage.setItem("notes",JSON.stringify(data));
                addNote(data);
                update(data);
            }
        })
    })
}
function addNewNote(text){ 
    if(text.trim()==="") return null;  
    const newNote={text:text.trim(),creatdat: new Date().toISOString(),status:'pending',id:generateId()}
    data.push(newNote);
    localStorage.setItem("notes",JSON.stringify(data))
    addNote(data)
    update(data)
   
    

}

const addNoteBtn=document.querySelector("#addNoteBtn");
const textarea=document.querySelector('textarea');
addNoteBtn.addEventListener('click',()=>{
    const text=textarea.value.trim();
    if(text==="")
        return;
    addNewNote(text);
    textarea.value = "";
    overlay.classList.remove("showOverlay");
    addNoteForm.style.bottom = "-100%";
    addNote(data);
    update(data);
    



})
const notesContainer=document.querySelector('.notes-container');
function addNote(notes){
    notesContainer.innerHTML="";
    
    notes.forEach((note,index) => {
      const Div = document.createElement("div")
      Div.className = `note ${note.status === "pending" ? "note-pending" : "note-done"}`;
      const p = document.createElement("p")
      p.textContent = note.text
      let btn = document.createElement("button");
      btn.className=`note-color ${note.status}`;
      const span = document.createElement("span")
      span.textContent = note.creatdat
      Div.append(p)
      Div.append(btn)
      Div.append(span)
      btn.addEventListener("click",()=>{
         if (note.status === "pending") {
            data[index].status = "done";
             btn.classList.remove("pending");
            btn.classList.add("done");  
          }else{
            data[index].status = "pending";
            btn.classList.remove("done");
            btn.classList.add("pending");  

          }
           localStorage.setItem('notes',JSON.stringify(data));
            addNote(data);
            update(data)
       
       });
       
     notesContainer.append(Div)
    });

    
}


addNote(data);
update(data);




      







