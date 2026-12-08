
//對對碰
let Qus = -1, clicks = 0, team = 1, z_indexCount = 0, score
let t1wAudio = $('#t1w')[0]
let t2wAudio = $('#t2w')[0]
let t3wAudio = $('#t3w')[0]
let t4wAudio = $('#t4w')[0]
let yesAudio = $('#yes')[0]
let noAudio = $('#no')[0]
let bgm = $('#bgm')[0]


$('body').on('click', function () {
    bgm.muted = false;
    bgm.play()
    console.log('bgmOK')
})

$('#t1subtraction').on('click', function () {
    let score = $('.t1 .score').text()
    score--
    if (score >= 0) {
        $('.t1 .score').text(score)
    }
})

$('#t1addition').on('click', function () {
    let score = $('.t1 .score').text()
    score++
    if (score >= 0) {
        $('.gifWrap').css('background-image', 'url(img/t1s.gif)')
        $('.t1 .score').text(score)
    }
    setTimeout(() => {
        yesAudio.play()
        $('.gifWrap').css('background-image', 'url(img/n.gif)')
    }, 2300);
})

$('#t2subtraction').on('click', function () {
    let score = $('.t2 .score').text()
    score--
    if (score >= 0) {
        $('.t2 .score').text(score)
    }
})

$('#t2addition').on('click', function () {
    let score = $('.t2 .score').text()
    score++
    if (score >= 0) {
        $('.gifWrap').css('background-image', 'url(img/t2s.gif)')
        $('.t2 .score').text(score)
    }
    setTimeout(() => {
        yesAudio.play()
        $('.gifWrap').css('background-image', 'url(img/n.gif)')
    }, 2300);
})

$('#t3subtraction').on('click', function () {
    let score = $('.t3 .score').text()
    score--
    if (score >= 0) {
        $('.t3 .score').text(score)
    }
})

$('#t3addition').on('click', function () {
    let score = $('.t3 .score').text()
    score++
    if (score >= 0) {
        yesAudio.play()
        $('.gifWrap').css('background-image', 'url(img/t3s.gif)')
        $('.t3 .score').text(score)
    }
    setTimeout(() => {
        $('.gifWrap').css('background-image', 'url(img/n.gif)')
    }, 2300);
})

$('#t4subtraction').on('click', function () {
    let score = $('.t4 .score').text()
    score--
    if (score >= 0) {
        $('.t4 .score').text(score)
    }
})

$('#t4addition').on('click', function () {
    let score = $('.t4 .score').text()
    score++
    if (score >= 0) {
        yesAudio.play()
        $('.gifWrap').css('background-image', 'url(img/t4s.gif)')
        $('.t4 .score').text(score)
    }
    setTimeout(() => {
        $('.gifWrap').css('background-image', 'url(img/n.gif)')
    }, 2300);
})

$('#t1win').on('click', function () {
    t1wAudio.play()
    $('.gifWrap').css('background-image', 'url(img/t1w.gif)')
})

$('#t2win').on('click', function () {
    t2wAudio.play()
    $('.gifWrap').css('background-image', 'url(img/t2w.gif)')
})

$('#t3win').on('click', function () {
    t3wAudio.play()
    $('.gifWrap').css('background-image', 'url(img/t3w.gif)')
})

$('#t4win').on('click', function () {
    t4wAudio.play()
    $('.gifWrap').css('background-image', 'url(img/t4w.gif)')
})

$('.popbtn').on('click', function () {
    let count = 0;
    const maxAttempts = 100;

    do {
        Qus = Math.floor(Math.random() * 12);
        count++;
    } while (question[Qus] == '0' && count < maxAttempts);

    if (question[Qus] == '0') {
        console.log('沒有找到可用的題目');
    } else {
        $('.poppage').addClass('showPop')
        $('.game').hide()
        $(`.game${Qus}`).css('display', 'flex')
    }
})

$('.xxPop').on('click', function () {
    $('.poppage').removeClass('showPop')
    ansArray = []
})

// 題庫正確數
let question = ['1', '1', '1', '1', '1', '1', '1', '1', '1', '1', '1', '1']
//單字重組
let ansArray = []

// 點選項
$('.qus .cube').on('click', function () {
    const emptyIndex = checkAnsWrap(Qus)
    $(`.game${Qus} .ans .cube:nth-child(${emptyIndex})`).text($(this).text())
    $(this).addClass('choose')
    $(`.game${Qus} .ans .cube`).each(function (index) {
        ansArray[index] = $(this).text()
    });

    checkAns(ansArray.join(''))
})

// 搜尋第一個答案空格
function checkAnsWrap(q) {
    let emptyIndex = -1;
    $(`.game${q} .ans .cube`).each(function (index) {
        if ($(this).text().trim() === '') {
            emptyIndex = index;
            return false;
        }
    });

    return emptyIndex + 1
}

// 點答案
$('.ans .cube').on('click', function () {
    const thisAns = $(this).text()
    const searchIndex = searchquscube(thisAns)
    $(this).text('')
    $(`.game${Qus} .qus .cube:nth-child(${searchIndex})`).removeClass('choose')
    $(`.game${Qus} .ans .cube`).each(function (index) {
        ansArray[index] = $(this).text()
    });

    checkAns(ansArray.join(''))
})

// 搜尋相同內容選項，取得編號
function searchquscube(str) {
    let searchIndex = -1;
    $(`.game${Qus} .qus .cube`).each(function (index) {
        if ($(this).text().trim() === str) {
            searchIndex = index;
            return false;
        }
    });

    return searchIndex + 1
}

function checkAns(ans) {

    if (ans == 'santa' || ans == 'snowman' || ans == 'gift' || ans == 'wave' ||
        ans == 'surfboard' || ans == 'kangaroo' || ans == 'summer' || ans == 'sun') {
        yesAudio.play()
        question[Qus] = '0'
        ansArray = []
    }

}

// 選擇題
$('#Q8A , #Q9A , #Q10A , #Q11B').on('click', function () {
    yesAudio.play()
    question[Qus] = '0'
})