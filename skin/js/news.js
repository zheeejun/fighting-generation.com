let newsTid = 'all';
let nowPageNum = 1;
let allPages = 1;

// get value
let getlangVal = document.documentElement.lang === 'en' ? 'en' : 'pt';

getNews('all',1,11,'C',getlangVal);
function getNews(groupName,page,pageNum,device,lang){
    
    let text = '';
    let text_page = '';
    let showPage = 0;
    let showPageArr = [];
    let reaultArr = [];

    $.post("/news/page/"+groupName+"/"+page+"/"+pageNum+"/"+device+"/"+lang, function(result) {
        if(result){
            const getResult = JSON.parse(result);
          
            reaultArr = getResult.show;
            reaultArr.forEach(function(item, i){
                text += '<li><a href="'+item['a_url']+'" target="_blank"><span class="newsTitle">'+item['subject']+'</span><span class="newsDate">'+getResult.show[i]['subject_date']+'</span></a></li>';
            });
            $('#newsListUL').html(text);

            if(getResult.show.length < 10){
                $('.outerBox').css({
                    "height": "0",
                    "padding-bottom": "70%"
                });
            } 
            else $('.outerBox').css("height","auto");
            
            
            showPage = getResult.showPage;
            if(showPage > 1){
                text_page += '<div class="paginationItem paginationPrev"><</div>';
                for(let j=1; j<=showPage; j++){
                    text_page += '<div class="paginationItem paginationItemNum paginationItemNum'+j+'" data-page="'+j+'">'+j+'</div>';
                }
                text_page += '<div class="paginationItem paginationNext">></div>';
            }else{
                showPage = 1;
                text_page += '<div class="paginationItem paginationItemNum active" data-page="1">1</div>';
            }
            
            $('.paginationDiv').html(text_page);


            toNewPages(nowPageNum);
            
            newsTid = groupName;
            allPages = showPage;
            //paginationMethod(showPageArr,text);
            // for(let i = 1; i <= getResult.showPage; i++){
            //     showPageArr.push(i);
            // }


        }else $('#newsListUL').html('<br>');
    }).fail(showUnavailableNews);
}

// function paginationMethod(pageArr,html){
//     console.log(pageArr);
//     console.log(html);
//
//     $('#pagination-container').pagination({
//         dataSource: [1,2],
//         pageSize: 5,
//         callback: function(data, pagination) {
//             // template method of yourself
//             //$('#newsListUL').html(html);
//             $('#newsListUL').html(html);
//         }
//     });
// }
$(".newsListTagImg").on("click",function (){
    $(".newsListTagImg").removeClass('active');
    $(this).addClass('active');
    const tid = $(this).data('name');
    
    getNews(tid,1,11,'C',getlangVal);
    
    $(".paginationItemNum").removeClass('active');
    nowPageNum = 1;
    toNewPages(nowPageNum);
});
$(document).on("click",".paginationItemNum",function(){
    $(".paginationItemNum").removeClass('active');
    $(this).addClass('active');
    const getPage = $(this).data('page');
    $(this).addClass('page');

    getNews(newsTid,getPage,11,'C',getlangVal);
    nowPageNum = getPage;

    toNewPages(nowPageNum);
});
$(document).on("click",".paginationPrev",function(){
    let newNowPageNum = nowPageNum-1;
    
    if(newNowPageNum <= 0) return false;
    
    nowPageNum = newNowPageNum;
    getNews(newsTid,newNowPageNum,11,'C',getlangVal);
});
$(document).on("click",".paginationNext",function(){

    let newNowPageNum = nowPageNum+1;

    if(newNowPageNum > allPages) return false;

    nowPageNum = newNowPageNum;
    getNews(newsTid,newNowPageNum,11,'C',getlangVal);
});

function toNewPages(nowPageNum){
    if(nowPageNum === 1) $('.paginationItemNum1').addClass('active');
    else $('.paginationItemNum'+nowPageNum).addClass('active');
}

function showUnavailableNews() {
    $('#newsListUL').empty().append($('<li>').text(
        getlangVal === 'en' ? 'News is unavailable in this local copy.' : 'As notícias não estão disponíveis nesta cópia local.'
    ));
    $('.paginationDiv').empty();
}
document.addEventListener('languagechange', function () {
    getlangVal = document.documentElement.lang === 'en' ? 'en' : 'pt';
    nowPageNum = 1;
    getNews(newsTid, 1, 11, 'C', getlangVal);
});