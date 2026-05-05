$(function () {
  /*=================================================
  ハンバーガーメニュー
  ===================================================*/
  // ハンバーガーメニューのクリックイベント
  $(".hamburger").on("click", function () {
    // headerにopenクラスが存在する場合
    if ($("header").hasClass("open")) {
      // openクラスを削除
      // openクラスを削除すると、openクラスのCSSがはずれるため、
      // メニューが非表示になる
      $("header").removeClass("open");

      // headerにopenクラスが存在しない場合
    } else {
      // openクラスを追加
      // openクラスを追加すると、openクラスのCSSが適応されるため、
      // メニューが表示される
      $("header").addClass("open");
    }
  });
   $("#nav a").on("click", function () {
     $("header").removeClass("open");
   });
});

$(function () {
  /*=================================================
スクロール時の画像フェード表示
===================================================*/
  // スクロール時のイベント
  $(window).scroll(function () {
    // fadeinクラスに対して順に処理を行う
    $(".fadein").each(function () {
      // スクロールした距離
      let scroll = $(window).scrollTop();
      // fadeinクラスの要素までの距離
      let target = $(this).offset().top;
      // 画面の高さ
      let windowHeight = $(window).height();
      // fadeinクラスの要素が画面下にきてから200px通過した
      // したタイミングで要素を表示
      if (scroll > target - windowHeight + 150) {
        $(this).css("opacity", "1");
        $(this).css("transform", "translateY(20)");
      }
    });
  });
});

$(function () {
    // ページ内スクロール
    $('a[href^="#"]').click(function () {
    const speed = 600;
    let href = $(this).attr("href");
    let target = $(href == "#" || href == "" ? "html" : href);
    let position = target.offset().top;
    $("body,html").animate({ scrollTop: position }, speed, "swing");
    return false;
    });

//   $('a[href^="#"]').click(function () {
//     let href = $(this).attr("href");
//     let target = $(href === "#" || href === "" ? "html" : href);
//     let headerHeight = $(".header").outerHeight(); // 固定ヘッダーの高さ
//     let position = target.offset().top - headerHeight;

//     $("html, body").animate({ scrollTop: position }, 800, "swing");
//     return false;
//   });
});
