
$(function(){
  console.log("jQuery is ready!");



  $("#change-text").on("click", function(){
    $("#by-id").text("Text changed with .text() — plain text");
  });

  $("#change-html").on("click", function(){
    $(".by-class").html("<strong>HTML changed with .html()</strong>");
  });

  $("#change-style").on("click", function(){
    $("p").css({"color":"#2b7a78","font-weight":"600"});
  });



  $("#hide-btn").on("click", function(){ $("#visibility-par").hide(); });
  $("#show-btn").on("click", function(){ $("#visibility-par").show(); });
  $("#toggle-btn").on("click", function(){ $("#visibility-par").toggle(400); });


  $("#fade-in").on("click", function(){ $("#fade-img").fadeIn(600); });
  $("#fade-out").on("click", function(){ $("#fade-img").fadeOut(600); });
  $("#fade-toggle").on("click", function(){ $("#fade-img").fadeToggle(600); });


  $("#panel-toggle").on("click", function(){ $("#collapsible-panel").slideToggle(400); });




  let itemCounter = 3;
  $("#add-item").on("click", function(){
    itemCounter++;

    $("#item-list").append("<li>Item " + itemCounter + "</li>");
  });
  $("#remove-item").on("click", function(){
    $("#item-list li:last").remove();
  });


  let imgToggle = 0;
  $("#change-src").on("click", function(){
    imgToggle = 1 - imgToggle;
    const src = imgToggle ? "images/1.jpeg" : "images/2.png";
    $("#changeable-img").attr("src", src);
  });

  $("#change-href").on("click", function(){
    const cur = $("#dynamic-link").attr("href");
    const next = cur.includes("example") ? "https://youtube.com" : "https://google.com";
    $("#dynamic-link").attr("href", next).text(next);
  });


  $("#input-name").on("input", function(){ $("#live-name").text($(this).val()); });
  $("#input-email").on("input", function(){ $("#live-email").text($(this).val()); });


  $("#animate-basic").on("click", function(){

    $("#square").animate({width:"140px",height:"140px",left:"120px"}, 700);
  });

  $("#animate-seq").on("click", function(){

    $("#square").animate({left:"200px"}, 600)
                .animate({top:"120px"}, 600)
                .animate({width:"40px",height:"40px"}, 600)
                .animate({left:"0px",top:"0px",width:"80px",height:"80px"}, 600);
  });

  $("#animate-combined").on("click", function(){

    $("#square").animate({opacity:0.4, width:"200px", height:"200px", left:"160px"}, 900);
  });


  $(".thumb").on("click", function(){
    const large = $(this).data("large");
    $("#preview-img").fadeOut(200, function(){
      $(this).attr("src", large).fadeIn(400);
    });
  });


  $(".thumb").hover(function(){
    $(this).css("transform","scale(1.03)");
  }, function(){
    $(this).css("transform","scale(1)");
  });

});