const properties = document.getElementById('properties-ul');
const propertyButton = document.getElementById('property-button');
let buttonPress = 0;
const li1 = document.createElement("li");
const li2 = document.createElement("li");
const li3 = document.createElement("li");
const li4 = document.createElement("li");
const li5 = document.createElement("li");
const li6 = document.createElement("li");
const li7 = document.createElement("li");
const li8 = document.createElement("li");
const li9 = document.createElement("li");
const li10 = document.createElement("li");

propertyButton.onclick = function(){
    buttonPress++;
    if(buttonPress === 1){
        li1.textContent = 'Atomic radius: 37 pm.';
        li2.textContent = "Ionization energy: 1312 kJ/mol.";
        li3.textContent = "Electron affinity: -72.8 kJ/mol.";
        li4.textContent = "Ionic radius: 154 pm."
        li5.textContent = "Electronegativity: 2.1."

        properties.appendChild(li1);
        properties.appendChild(li2);
        properties.appendChild(li3);
        properties.appendChild(li4);
        properties.appendChild(li5);
        
    }
    else if(buttonPress === 2){
        li6.textContent = "Atomic mass: 1.008 amu.";
        li7.textContent = "Melting point: 13.99 k.";
        li8.textContent = "Boiling point: 20.271 k.";
        li9.textContent = "Hydrogen gas exists as a diatomic molecule.";
        li10.textContent = "Hydrogen is very combustible.";
        properties.appendChild(li6);
        properties.appendChild(li7);
        properties.appendChild(li8);
        properties.appendChild(li9);
        properties.appendChild(li10);
    }
    else{
        window.open('https://youtu.be/dQw4w9WgXcQ?si=yoc0EeGfxfBv4pqc', '_blank');
    }   
}
