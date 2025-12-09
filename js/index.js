const container = document.getElementById('gridContainer')
fetch('https://hp-api.onrender.com/api/characters')
    .then(Response => Response.json())
    .then(data => {


data.forEach(character=> {
            
    const miElemento = document.createElement('div')
    miElemento.classList.add('potter-card')
    miElemento.innerHTML = `
        <img src="${character.image}" alt="" class="potter_image">

        <h4>${character.name}</h4>
        <p>${character.species}</p>
        <p>${2025 - character.yearOfBirth}</p>  
        <h5>${character.house}</h5> 

        `
        container.appendChild(miElemento)
        if(character.house == "Gryffindor"){
            miElemento.style.border = "3px solid red"   
        } else if (character.house == "Slytherin"){
            miElemento.style.border ="3px solid green"                
        } else if (character.house == "Hufflepuff"){
            miElemento.style.border ="3px solid yellow"                
         } else if (character.house == "Ravenclaw"){
            miElemento.style.border ="3px solid blue"
        }

         container.appendChild(miElemento)

    });
    




        
    })


    .catch (error => console.error(error))
    
//1. creamos el elemento dentro de una variable
// 2. Estilizo el elemento recien creado
// 3.Dar contenido al nuevo elemento
//4. Asignar el elemento hijo a un contenedor que lo muestre en la web