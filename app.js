function myCalC(val) {
        input.value += val
    
    }
    
    function calCulater(val) {
    var input = document.getElementById('input')
     if(val == '=' && input.value !== ""){
        input.value = eval(input.value)
     }   
}

function clearAll(val) {
        var input = document.getElementById('input')
        input.value = val
        if( val == 'AC'){
                input.value= ""
            }
        
        }
        
        function clearOne(val) {
                var input = document.getElementById('input')
                if(val == "C"){
                        input.value= input.value.slice(0, -1)
                
                    }
                
                }
                
                
