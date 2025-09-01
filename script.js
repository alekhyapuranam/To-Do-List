let items=[];
function addingItems() {
    const inputElement= document.getElementById('item');
    const value=inputElement.value;
    inputElement.value='';
    const allelements=document.createElement('div');
    const displayelmnt=document.getElementById('itemname');
    if(value){
      items.push(value);
      const checkbox=document.createElement('input');
      checkbox.type='checkbox';
      const label=document.createElement('label');
      label.textContent=value;
      /*allelements.innerHTML +=`<input type="checkbox" id='mycheckbox'>
      <label for='mycheckbox'>${value}</label>`;*/
      allelements.appendChild(checkbox);
      allelements.appendChild(label);
      displayelmnt.appendChild(allelements);
      console.log(items.length);
      checkbox.addEventListener('change', function(){
        if(this.checked)
        {
          label.classList.add('checkboxstyle');
        }
        else{
          label.classList.remove('checkboxstyle');
        }
      })
      
      
    }
      

    /*for(let i=0;i<items.length;i++){
         
          allelements.innerHTML +=`<p>${items[i]}</p>`;
          console.log(items[i]);
      }*/
      
   
}

//document.getElementById('displayArea').innerHTML=`