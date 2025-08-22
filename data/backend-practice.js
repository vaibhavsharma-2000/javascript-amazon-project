const xhr = new XMLHttpRequest();

xhr.addEventListener('load', () => {  //load is to wait for the response
  console.log(xhr.response); 
});

xhr.open('GET', 'https://supersimplebackend.dev/');
xhr.send();
