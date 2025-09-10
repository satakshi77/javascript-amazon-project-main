const xhr= new XMLHttpRequest();

xhr.addEventListener('load',()=>{
    console.log(xhr.response)
});//bring backend response to console
xhr.open('GET','https://supersimplebackend.dev');
xhr.send();