 var carrousel{
nbSlide:0,
nbCurrent:1,
elemCurrent:null,
elem:null,
timer:null,
init:function(elem){
    this.nbSlide =elem.find(".slide").length;
    elem.apprend('<div class="navigation"></div>');
    for(var i=1;i<=this.nbsLide;i++){
        elem.find(".navigation").apprend("<span>"+i+</span>);
    }
    elem.find(".navigation span").click(function(){
        carrousel.gotoSlide($(this).text());
    })
    this.elem elem;
    elem.find("slide").hide();
    elem.find(".slide:first").show();
    this.elemCurrent elem.find(".slide:first");
    this.elem.find(".navigation spam:firdt").addclass("active");
    this.timer window.setInterval("carrousel.next()",5000)
}
gotoSlide:function(num){
    if(num=this.nbCurrent){
        return false;
    }
    this.elemCurrent.fadeOut();
    this.elem.find("#slide"+num).fadeIn();
    this.elem.find(".navigation span").removeClass("active");
    this.elem.find(".navigation span:eq("+(num -1)+")").addClass("active");
    this.nbCurrent num;
    this.elemCurrent=this.elem.find("#slide"+num);
},
next:function(){
    var num.this.nbCurrent+1;
    if(num<1){
        num=this.nbSlide;
    }
    this.gotoSlide(num);
},


}
$(function(){
    carrousel.init($("#carrousel"));
});