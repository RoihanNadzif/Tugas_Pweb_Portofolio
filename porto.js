var tablinks = document.getElementsByClassName("tab-links");
    var tabcontents = document.getElementsByClassName("tab-contents");
    function opentab(tabname){
        for(tablink of tablinks){
            tablink.classList.remove("active-link");
        }
        for(tabcontent of tabcontents){
            tabcontent.classList.remove("active-tab");
        }
        event.currentTarget.classList.add("active-link");
        document.getElementById(tabname).classList.add("active-tab");
    }

// If a contact form exists, intercept submit and alert the Message textarea content
(function(){
    var form = document.querySelector('#contact form');
    if(!form) return; // nothing to do
    form.addEventListener('submit', function(e){
        e.preventDefault();
        // try to find textarea by name or tag
        var ta = form.querySelector('textarea[name="Message"]') || form.querySelector('textarea');
        var text = ta ? ta.value.trim() : '';
        alert(text || 'No message provided');
    });
})();

