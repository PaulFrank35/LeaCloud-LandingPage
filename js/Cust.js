$(function () {
    $(".shadow-ho").hover(function () {
        $(this).removeClass("shadow-3d");
    }, function () {
        $(this).addClass("shadow-3d");
    });

    $(".chang-icon-close").click(function () {
        $(".chang-icon-open").stop(true, false).fadeIn(200);
        $(".chang-icon-close").stop(true, false).fadeOut(200);
    });

    $(".chang-icon-open").click(function () {
        $(".chang-icon-close").stop(true, false).fadeIn(200);
        $(".chang-icon-open").stop(true, false).fadeOut(200);
    });

    $("tr .td-chang-icon-open").click(function () {
        $(this).stop(true, false).css('display', 'none');
        $(this).stop(true, false).parent().siblings().fadeIn(500);
    });
    $("tr .td-chang-icon-close").click(function () {
        $(this).stop(true, false).css('display', 'none');
        $(this).stop(true, false).siblings().children().fadeIn(500);
    });

    $(".td-chang-icon-open").click(function () {
        $(this).stop(true, false).css('display', 'none');
        $(this).stop(true, false).parent().siblings().eq(1).fadeIn(500);
    });
    $(".td-chang-icon-close").click(function () {
        $(this).stop(true, false).css('display', 'none');
        $(this).stop(true, false).siblings().children().fadeIn(500);
    });

    $("#0").click(function () {
        $(".sd, .om").css('display', 'none');
        $(".tfh").stop().fadeIn(800);
    });

    $("#1").click(function () {
        $(".tfh, .om").css('display', 'none');
        $(".sd").stop().fadeIn(800);
    });

    $("#2").click(function () {
        $(".sd, .tfh").css('display', 'none');
        $(".om").stop().fadeIn(800);
    });

    $("#custom-radio-example-1").click(function () {
        $(".cradio-2-input").hide();
        $(".cradio-3-input").hide();
    });

    $("#custom-radio-2").click(function () {
        $(".cradio-3-input").hide();
        $(".cradio-2-input").show();
    });

    $("#custom-radio-3").click(function () {
        $(".cradio-2-input").hide();
        $(".cradio-3-input").show();
    });

    $('.dnsStyle').change(function () {
        $('.ipv').hide();
        $('#' + $(this).val()).show();
    });

    $("#my_select").change(function () {
        var id = $(this).children(":selected").attr("id");
        var img = $(".lcimage");
        img.hide();
        if (id == "type1") {
            img.show();
        }
        if (id == "type2") {
            img.show();
        }
        if (id == "type3") {
            img.show();
        }
        if (id == "type6") {
            $("#name1").hide();
            $("#name2").show();
        } else {
            $("#name1").show();
            $("#name2").hide();
        }
    });

    $(".recheck-btn").click(function () {
        $(".recheck-btn").hide();
        $(".recheck-word").show();
        return false;
    });

    $(".recopy-btn").click(function () {
        $(this).stop(true, false).hide();
        $(this).stop(true, false).siblings().show();
        return false;
    });

    $(".click-bd").click(function () {
        $(".click-add-border").hide();
        let boder = $(this).children(".click-add-border");
        let aria = $(this).attr("aria-expanded");

        if (aria == "false") {
            boder.stop(true, false).show();
        } else {
            boder.stop(true, false).hide();
        }
    });

    $("#ssl_select").change(function () {
        var id = $(this).children(":selected").attr("id");
        if (id == "ssl_full") {
            $(".ssl_s").show();
        } else {
            $(".ssl_s").hide();
        }
    });

    $(".btn_license").click(function () {
        $(this).children().eq(1).toggle();
        $(this).children().eq(2).toggle();
        $(this).toggleClass("btn-primary-2");
        $(this).toggleClass("btn-outline-primary");
    });




    $(".free").click(function () {
        $(".pro").removeClass("pro_active");
        $(".business").removeClass("business_active");
        $(".enterprise").removeClass("enterprise_active");
        $(".plan_select_active").hide();
        $(".pay_undertable").hide();
        $(".payMoney").hide();
        $(".pay_free").show();
        $(this).addClass("free_active");
    });

    $(".pro").click(function () {
        $(".free").removeClass("free_active");
        $(".business").removeClass("business_active");
        $(".enterprise").removeClass("enterprise_active");
        $(".plan_select_active").hide();
        $(".plan_free_active").hide();
        $(".plan_business_active").hide();
        $(".plan_enterprise_active").hide();
        $(".pay_undertable").hide();
        $(".pay_free").hide();
        $(".payMoney").show();
        $(this).addClass("pro_active");
        $(".plan_pro_active").show();
    });

    $(".business").click(function () {
        $(".free").removeClass("free_active");
        $(".pro").removeClass("pro_active");
        $(".enterprise").removeClass("enterprise_active");
        $(".plan_select_active").hide();
        $(".plan_free_active").hide();
        $(".plan_pro_active").hide();
        $(".plan_enterprise_active").hide();
        $(".pay_undertable").hide();
        $(".pay_free").hide();
        $(".payMoney").show();
        $(this).addClass("business_active");
        $(".plan_business_active").show();
    });

    $(".enterprise").click(function () {
        $(".free").removeClass("free_active");
        $(".pro").removeClass("pro_active");
        $(".business").removeClass("business_active");
        $(".payMoney").hide();
        $(".pay_free").hide();
        $(this).addClass("enterprise_active");
        $(".pay_undertable").show();
    });





});
