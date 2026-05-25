


const form=document.getElementById('persona-form');

const correoInput=document.getElementById('correo');

const fechaInput=document.getElementById('fecha');

const correoError=document.getElementById('correo-error');
const fechaError=document.getElementById('fecha-error')

//Validacion del correo
correoInput.addEventListener('input', (e) =>{ //evento mientras escribe

    const correo=e.target.value;

    correoError.textContent=''; // Limpia el mensaje de error

    if(correo === ''){  //Si esta vacio no muestra el error 
        e.target.setCustomValidity('');
        return;
    }

    //caracteres permitidos 
    const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);

    //se valida los carcteres
    if(!correoValido){
        //Primero el caso en el que no es valido
        correoError.textContent='Ingrese un correo valido (ej: usuario@dominio.com)';
        e.target.setCustomValidity('Email invalido');
        e.target.style.borderColor='#ef4444';
    }else{

        correoError.textContent='';
        e.target.setCustomValidity('');
        e.target.style.borderColor='#10b981';
    }
    


})

//Limpia los estilos cuando pierde el foco
correoInput.addEventListener('blur', (e) => {
    if (e.target.value === '') {
        e.target.style.borderColor = '';
    }
});

//Validacion de fecha futura
fechaInput.addEventListener('change', (e)=> {

    const fecha=e.target.value;

    fechaError.textContent='';

    if(fecha===''){
        e.target.setCustomValidity('');
        return;
    }

    

    const hoy=new Date().toISOString().split('T')[0];
    

    if(fecha > hoy){
        fechaError.textContent='No se puede agregar una fecha futura';
        e.target.setCustomValidity('Fecha Invalida');
        e.target.style.borderColor='#ef4444';

    }else{
        fechaError.textContent='';
        e.target.setCustomValidity('');
        e.target.style.borderColor='#10b981';
    }
});

fechaInput.addEventListener('blur', (e) => {
    if (e.target.value === '') {
        e.target.style.borderColor = '';
    }
});


form.addEventListener('submit', (e)=>{

    e.preventDefault();

    if(!form.checkValidity()){
        form.reportValidity();
        return;
    }

    postPersonas();
})

function setStatus(message, type){
    const statusDiv=document.getElementById('status')
    statusDiv.textContent=message;
    statusDiv.className=type;
    statusDiv.classList.add('active');

    if(type!== 'loading'){
        setTimeout(()=>{
            statusDiv.classList.remove('active')
        },4000)
    }
}

async function postPersonas() {
    const form=document.getElementById('persona-form');
    const btnSubir=document.getElementById('btn-subir');
    const btnTexto='Registrar';
    try{
        setStatus('Enviando registro ' , 'loading');

        btnSubir.disabled=true;
        btnSubir.textContent='Enviando'

        const formData= new FormData(form);
        const data={
            nombre: formData.get('nombre'),
            cedula:formData.get('cedula'),
            correoElectronico:formData.get('correoElectronico'),
            fechaNacimiento:formData.get('fechaNacimiento')
        };

        console.log('Enviando datos', data);

        const response = await fetch(, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        if(!response.ok){
            const errorData=await response.json();
            throw new Error(errorData.message || `Error ${response.status}: ${response.statusText}`);
        }

        const resultado=await response.json();
        console.log('Respuesta del servidor: ' , resultado);

        setStatus('Persona registrada', 'success')

        form.reset();

        getPersonas();
    }catch(error){

         console.error('Error en POST:', error);
        setStatus(` Error: ${error.message}`, 'error');
    }finally{
        btnSubir.disabled = false;
        btnSubir.textContent = btnTexto;
    }
    
}