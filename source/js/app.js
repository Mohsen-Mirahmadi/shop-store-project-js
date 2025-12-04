const $ = document;
const products = [
    {id : 1 , title : 'SPORT SHOE' , about : 'Lorem ipsum, or lipsum as it is sometimes known' , price : 90 , image : 'images/1.png'},
    {id : 2 , title : 'WOMEN SHOE' , about : 'Lorem ipsum, or lipsum as it is sometimes known' , price : 97 , image : 'images/2.png'},
    {id : 3 , title : 'BOOTS' , about : 'Lorem ipsum, or lipsum as it is sometimes known' , price : 34 , image : 'images/3.png'}
]
let divCountainer = $.querySelector('.container')
products.forEach(function(product){
    divCountainer.insertAdjacentHTML('beforeend' , '<div class="product-card"><h1>'+product.title+'</h1>'+product.about+'</p><div class="product-pic" style="background-image: url('+product.image+');"></div><div class="product-info"><div class="product-price">$'+product.price+'</div><a href="product.html?id='+product.id+'" class="product-button">See More</a></div></div>')
})

