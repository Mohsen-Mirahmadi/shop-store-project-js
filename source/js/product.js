const $ = document;
const products = [
    {id : 1 , title : 'SPORT SHOE' , about : 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aperiam atnobis, ipsum quas excepturi sed minus modi officia corrupti, veniamrem tempora, tenetur dicta nesciunt neque! Voluptate consequunturincidunt molestias?' , image : 'images/1.png' } ,
    {id : 2 , title : 'WOMEN SHOE' , about : 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aperiam atnobis, ipsum quas excepturi sed minus modi officia corrupti, veniamrem tempora, tenetur dicta nesciunt neque! Voluptate consequunturincidunt molestias?' , image : 'images/2.png' } ,
    {id : 3 , title : 'BOOTS' , about : 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aperiam atnobis, ipsum quas excepturi sed minus modi officia corrupti, veniamrem tempora, tenetur dicta nesciunt neque! Voluptate consequunturincidunt molestias?' , image : 'images/3.png' } 
]
let locationSearch = location.search
let urlProductID = new URLSearchParams(locationSearch)
let findIdUrl = urlProductID.get('id')
let findProcut = products.find(function(product){
    return product.id == findIdUrl
})
let button = $.querySelector('button')
let body = $.querySelector('body')
button.addEventListener('click' , function(){
    history.back()
})
console.log(findProcut);

 body.insertAdjacentHTML('beforeend' , '<div class="details"><div class="desc"><h1>'+findProcut.title+'</h1><p>'+findProcut.about+'</p></div><div class="image"><img src="'+findProcut.image+'"></div></div>')

