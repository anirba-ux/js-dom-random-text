var main = document.querySelector('main')
var btn = document.querySelector('button')

var arr = ['JS is love','My name is Anirban','Harsh bhaiya ki jay ho','Sheriyans coding school is the best','Failure is the key of success']

btn.addEventListener('click', function () {
    var h1 = document.createElement('h1')
    var x = Math.random()*80
    var y = Math.random()*80
    var r = Math.random()*360
    var scl = Math.random()*3
    var a = Math.floor(Math.random()*arr.length)
    h1.innerHTML = arr[a]
    h1.style.position = 'absolute'
    h1.style.left = x+'%'
    h1.style.top = y+'%'
    h1.style.rotate = r+'deg'
    h1.style.scale = scl
    main.appendChild(h1)

})