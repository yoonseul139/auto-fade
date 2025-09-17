$(function () {
  $("header li").on("click", function () {
    let i = $(this).index();
    console.log(i);
    $("#container")
      .stop()
      .animate({ "margin-top": `${-i * 100}vh` });
  });
});

/* 
제이쿼리에서 +은 두 가지 의미로 쓰임!
+ :: 덧셈, 문자가 오면 결합을 한다는 의미도 있음
요즘은 결합을 할 때 +를 사용하지 않고 ``(Tab키 위에 있음) `${}`
*/
