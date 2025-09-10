let items=[];
function addingItems() {
    const inputElement= document.getElementById('item');
    const value=inputElement.value;
    inputElement.value='';
    const allelements=document.createElement('div');
    allelements.classList.add('alignincss');
    const displayelmnt=document.querySelector('.itemname');
    if(value){
      items.push(value);
      const checkbocdiv=document.createElement('div');
      const checkbox=document.createElement('input');
      checkbox.type='checkbox';
      checkbocdiv.appendChild(checkbox);
      const checkboxlabeldiv=document.createElement('div');
      const label=document.createElement('label');
      label.textContent=value;
      checkboxlabeldiv.appendChild(label);
      const butndiv=document.createElement('div');
      butndiv.classList.add('trash-butn');
      const binButton=document.createElement('button');
      binButton.classList.add('delete-button');
      const bin=document.createElement('i');
      bin.classList.add('fa-solid', 'fa-trash');
      binButton.appendChild(bin);
      butndiv.appendChild(binButton);
      /*allelements.innerHTML +=`<input type="checkbox" id='mycheckbox'>
      <label for='mycheckbox'>${value}</label>`;*/
      allelements.appendChild(checkbocdiv);
      allelements.appendChild(checkboxlabeldiv);
      allelements.appendChild(butndiv);
      displayelmnt.appendChild(allelements);
      console.log(items.length);
      checkbox.classList.add('checkboxdesign');
      checkbox.addEventListener('change', function(){
        if(this.checked)
        {
          label.classList.add('checkboxstyle');
        }
        else{
          label.classList.remove('checkboxstyle');
        }
      })
      binButton.addEventListener('click',function(){
        displayelmnt.removeChild(allelements);
      })
      
    }
      

    /*for(let i=0;i<items.length;i++){
         
          allelements.innerHTML +=`<p>${items[i]}</p>`;
          console.log(items[i]);
      }*/
      
   
}

//document.getElementById('displayArea').innerHTML=`