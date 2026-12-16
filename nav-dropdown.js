///dropdown///


(function(){

    var MOBILE = window.matchMedia('(max-width:768px)');



    function closeAll(except){
        document.querySelectorAll('.has-dropdown.is-open').forEach(function(li){
            if(li === except) return;
            li.classList.remove('is-open');
            var b = li.querySelector('.dropdown-toggle');
            if(b) b.setAttribute('aria-expanded','false');
        });
    }

    document.querySelectorAll('.has-dropdown').forEach(function(li){

        var btn = li.querySelector('.dropdown-toggle');


        if(!btn){
            btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'dropdown-toggle';
            btn.setAttribute('aria-label','Toggle submenu');
            var link = li.querySelector(':scope > a');
            if(link) link.insertAdjacentElement('afterend', btn);
            else li.appendChild(btn);
        }

        btn.setAttribute('aria-expanded','false');

        btn.addEventListener('click', function(e){
            e.preventDefault();
            e.stopPropagation();
            var open = !li.classList.contains('is-open');
            closeAll(li);
            li.classList.toggle('is-open', open);
            btn.setAttribute('aria-expanded', String(open));
        });
    });


    document.addEventListener('click', function(e){
        if(e.target.closest('.has-dropdown')) return;
        closeAll(null);
    });


    document.addEventListener('keydown', function(e){
        if(e.key === 'Escape') closeAll(null);
    });

 

    var header = document.querySelector('header');
    if(!header) return;

    var lastY = window.pageYOffset || 0;
    var ticking = false;
    var THRESHOLD = 8; 

    function update(){
        var y = window.pageYOffset || 0;

        if(!MOBILE.matches){
            header.classList.remove('header-hidden');
            lastY = y;
            ticking = false;
            return;
        }

        if(Math.abs(y - lastY) > THRESHOLD){
            if(y > lastY && y > header.offsetHeight){
               
                header.classList.add('header-hidden');
                closeAll(null);
            } else if(y < lastY){
              
                header.classList.remove('header-hidden');
            }
            lastY = y;
        }

        if(y <= 0) header.classList.remove('header-hidden');

        ticking = false;
    }

    window.addEventListener('scroll', function(){
        if(!ticking){
            window.requestAnimationFrame(update);
            ticking = true;
        }
    }, {passive:true});

    window.addEventListener('resize', update);

})();
