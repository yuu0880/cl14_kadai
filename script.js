//画面の中のすべての蝶々と謎の生物を取得
const targets = document.querySelectorAll('.butterfly, .creature');
//全員に同じ処理を設定
targets.forEach(function(item)　{
    //マウスが乗ったらランダムな方向に逃げる
    item.addEventListener('mouseenter', function(){
        //−60pxから＋60pxの間でランダムな数字を作る
        const moveX = Math.floor(Math.random()*120)-60;  //左右の動き
        const moveY = Math.floor(Math.random()*120)-60;  //上下の動き

        //蝶々を動かす
        item.style.transform = 'translate('+moveX+'px,'+moveY+'px) scale(1.2)';
        item.style.transition = 'transform 0.3s ease-out';
    });
})