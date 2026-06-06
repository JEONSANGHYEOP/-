// 감람나무과 이상형 월드컵 128강 스크립트 (라운드 표시 및 영역 자동 생성 포함)

const plants = [
    {name: "보스웰리아 엘롱가타", image: "https://cafeptthumb-phinf.pstatic.net/MjAyNjA0MDdfMTk1/MDAxNzc1NTM0OTk5MzI3.LrFlhsGQrkn68SLOwqrGfDSrBiuoXEMEwuUAtcUUK3cg.iglqkpy_uDRbp0kTGBMCV1ipTfix0c1F_hyQ37yZtsog.JPEG/IMG_7850.jpeg?type=w1600"},
    {name: "보스웰리아 소코트라나", image: "https://cafeptthumb-phinf.pstatic.net/MjAyNjAxMjBfMTEy/MDAxNzY4OTE1Nzc5MTEy.Q4mnl8N42yaa7zOjBux0MBEiG2LzIx_rvob7Vng4Lt0g.ZDnSsEpQ3OkGjjZuPKOemyEWvY2qcqN6KurBNhMHUbwg.JPEG/20231116_220340.jpg?type=w1600"},
    {name: "보스웰리아 디오스코리디스", image: "https://cafeptthumb-phinf.pstatic.net/MjAyNjA0MDZfMjc0/MDAxNzc1NDU3NjU2MzQy.neqs9Y2luJwVd9l-nRoqSOHcySK8rPrR2wMuEZOrljwg.QnlwbLWkcHcIHSDDGjE0OvTkq-_w8GaSd4JfkO2GyVsg.JPEG/externalFile.jpg?type=w1600"},
    {name: "보스웰리아 네글렉타", image: "https://cafeptthumb-phinf.pstatic.net/MjAyNjA1MTRfMjY3/MDAxNzc4NzU0MzIwODM0.ZgC6-xEtZ0TorIi_t29mHd2oAZ6XzB00aEprifC_WSMg.YWqfQKxuXQUajTdHQWIV8J8lBIkVDOjCfse-4-LCKoYg.JPEG/IMG%EF%BC%BF4683.jpg?type=w1600"},
    {name: "보스웰리아 포포비아나", image: "images/보스웰리아 포포비아나.jpg"},
    {name: "부르세라 비핀난타", image: "https://cafeptthumb-phinf.pstatic.net/MjAyNTA4MjJfMTEw/MDAxNzU5NDIyMTgxMzU5.FGPFF1IAZS7QWYjgxNpc-EsrkK86UMGYe6ojRBpQunUg.2iUszvO69CiOpwXLSauxRfkAcxeYPN5xrTCDmGnUTeYg.JPEG/20250705_230606.jpg?type=w1600"},
    {name: "부르세라 코팔리페라", image: "https://cafeptthumb-phinf.pstatic.net/MjAyNTEwMDNfMjg4/MDAxNzU5NDIyMTgxMzU5.FGPFF1IAZS7QWYjgxNpc-EsrkK86UMGYe6ojRBpQunUg.2iUszvO69CiOpwXLSauxRfkAcxeYPN5xrTCDmGnUTeYg.JPEG/20250705_230606.jpg?type=w1600"},
    {name: "코미포라 마파이도하", image: "https://cafeptthumb-phinf.pstatic.net/MjAyNTA5MjVfMjQz/MDAxNzU4ODA4MDE5MjIx.IOZUkbxIAsk0zmPIBVdUlGk6btKDmHpJNB2GNFjz0iYg.KGYo24L3pojRiI3vGNbQYU7tRnP-tiUgYMWtLB7dPz8g.JPEG/20240316_232128.jpg?type=w1600"},
    {name: "코미포라 라미", image: "https://cafeptthumb-phinf.pstatic.net/MjAyNTEwMTNfMjk1/MDAxNzYwMzYyMDI2NzM4.u3jxo5XZV1M_daRM66oo-Rqs0cpLMe4sEfZiN125dFUg.PGLoYWpLlyTB4kuHbHJOC0FBP8nWbF0I2Q7kYAgsN6sg.JPEG/20250705_230914.jpg?type=w1600"},
    {name: "코미포라 몬스투로사", image: "https://cafeptthumb-phinf.pstatic.net/MjAyNTA4MTVfMTcz/MDAxNzU1MTg2ODA0OTg5.-QdravOQxw9xfKU17Uc8W6kAbJjYxZL7kTTBtsc72j8g.jwAkqOeVEBJGwOjAAUQpBvFUukynAfxrtM_CvBdeqKwg.JPEG/%EB%AA%AC%EC%8A%A4%ED%88%AC%EB%A1%9C%EC%82%AC.jpg?type=w1600"},
    {name: "보스웰리아 오쿨타", image: "https://cafeptthumb-phinf.pstatic.net/MjAyNjA1MjBfMTA5/MDAxNzc5MjQ5NzAwNzQx.XI5lD9me4Uo5BJfRelwRjQ98xXNZhPFJzvwwOUzupI0g.HBVCsUV2_rhPG-o_ybKp8P6esTntJwf7oP_szLfQ_Y0g.JPEG/new-occulta-plant-ro.jpg?type=w1600"},
    {name: "코미포라 크라우셀리아나", image: "https://cafeptthumb-phinf.pstatic.net/MjAyNTA5MTNfNDEg/MDAxNzU3NzcwODc3MDY1.hVP3MwthSBZwXC4zBebIu9lXJrUbAZFeJYDoCl5T7zIg.Sw9PKS1ddQSFyhfl7i5PQc1UM6LSAu-g5Ck1XVH3a4wg.JPEG/20250705_221024.jpg?type=w1600"},
    {name: "코미포라 홀트지아나", image: "https://cafeptthumb-phinf.pstatic.net/MjAyNjAzMjJfMjY5/MDAxNzc0MTg4MzgwODMy.637bjJ4EijH2pZST_IHI6wc9x96_HMU3fKq-n3LIfXcg.BDLYeITcTqOzs-1tHbisD9fDYjzYeBAvtXXVDIJKbdgg.JPEG/20250705_221410.jpg?type=w1600"},
    {name: "코미포라 오르비쿨라리스", image: "https://cafeptthumb-phinf.pstatic.net/MjAyNjA0MDdfMTk1/MDAxNzc1NTM0OTk5MzI3.LrFlhsGQrkn68SLOwqrGfDSrBiuoXEMEwuUAtcUUK3cg.iglqkpy_uDRbp0kTGBMCV1ipTfix0c1F_hyQ37yZtsog.JPEG/IMG_7850.jpeg?type=w1600"},
    {name: "부르세라 SP", image: "https://cafeptthumb-phinf.pstatic.net/MjAyNjA2MDRfMTk5/MDAxNzgwNTAxODg2NDg4.fnOKIOs_ZiJqmZKpV0-TuX7ZEn95EpUJMQD27DrGZkYg.biIU3EZuEc5ZReSNCzG73NrObVFeo0Qnz0oztFmZQskg.JPEG/1280_20260604_002342.jpg?type=w1600"},
    {name: "보스웰리아 소코트라나X나나", image: "https://cafeptthumb-phinf.pstatic.net/MjAyNjA0MjdfMjgw/MDAxNzc3MjgwMjM3OTc5.Zr0XS7ebZn76t9PGCqLf6CzOsbMieVDxeOBrtCnRtMsg.VDmRQNIeinWe0oa_k80bwG53EIRvGUnrhahLZB5sm6Qg.JPEG/IMG%EF%BC%BF4510.jpg?type=w1600"},
    {name: "보스웰리아 나나", image: "https://cafeptthumb-phinf.pstatic.net/MjAyNjA2MDRfMjEg/MDAxNzgwNTAxODkyMDcx.Vz6XaaQDRjfqvWogcTArb_AHyq2N2IGNLi0B3x4Jj8Eg.Nm9cwT8y_LSs4WrOXSjwkq0HMYZwbAmGGDRAO1ogE-gg.JPEG/1280_20260604_002447.jpg?type=w1600"},
    {name: "코미포라 프렌시스카나", image: "https://cafeptthumb-phinf.pstatic.net/MjAyNjA2MDRfOCAg/MDAxNzgwNTAxODg5MzYy.7HzhYYWT7puQVeuT0u5JVDRUhJAlAHOy-AD4Ul7i6E4g.gdIF2fG2uVBxSBNfUEiiDGtIMAJ1nSJ84C1ad36z3bMg.JPEG/1280_20260604_002154.jpg?type=w1600"},
    {name: "코미포라 삭시콜라", image: "https://cafeptthumb-phinf.pstatic.net/MjAyNjA2MDRfMjM3/MDAxNzgwNTAxODg4MjM2.Dx0WF5ObscLT2sMNuwece1o_iBIvaeGSA7651TY-k78g.m1W6BQCDSVKRQx6KJ2HMG-KdnLdujvpne3BuN49c_BQg.JPEG/1280_20260604_002208.jpg?type=w1600"},
    {name: "코미포라 그락실리폰도사", image: "https://cafeptthumb-phinf.pstatic.net/MjAyNjA2MDRfMTEg/MDAxNzgwNTAxODkzNTMz.9q4RLIRBDNBBBX-cJEK6JNEB7Ulnb5Zg24akclKpFFMg.xDpkCeDTgww_6K7qK2K1SGCjBMZrubHrP-c2jqd8fEwg.JPEG/1280_20260604_002410.jpg?type=w1600"},
    {name: "코미포라 비르가타", image: "https://cafeptthumb-phinf.pstatic.net/MjAyNjA2MDRfMjcx/MDAxNzgwNTAxODkyOTgy.JeTJzaZkwO-pme2hun161zUsugXMW3qiHaeJBX8BKJwg.hpHTGCwWyNHW6n3PUt-zDSRjVexpeLfSblcu136r8Lgg.JPEG/1280_20260604_002534.jpg?type=w1600"},
    {name: "코미포라 아나카디폴리아", image: "https://cafeptthumb-phinf.pstatic.net/MjAyNjA2MDRfMjU1/MDAxNzgwNTAxODk3NTI3.DTpO2Ta7yP4LSwihCRTbPcFRNfaFENCKd6dFWoTIo_wg._1gnoVg2JPEbIClNOPojbbA0zkYyzzSdStmVbfy8Cosg.JPEG/1280_20260604_002821.jpg?type=w1600"},
    {name: "부르세라 에피난타", image: "https://cafeptthumb-phinf.pstatic.net/MjAyNjA2MDRfMjIx/MDAxNzgwNTAxODkwMjI1.UYI32H8e_F0sFQc7WsfbpKxBPTHsFewGyDU9tVQwzi0g.RsjJoaUOqMenjNjJvH7fGUgVuyVACSZtfCjq9w81u1kg.JPEG/1280_20260604_002753.jpg?type=w1600"},
    {name: "부르세라 프라길리스", image: "https://cafeptthumb-phinf.pstatic.net/MjAyNjA0MjFfMzgg/MDAxNzc2NzUzMzUxODA2.8besBSh6xXUK_FFgmrNKx9CtvU_xGzoS-LI0FaiNavMg.gBWwhsjJFM-wjNk85346quZdcNG6GfArp3f3fX9jK74g.JPEG/1280%EF%BC%BF20260326%EF%BC%BF234329.jpg?type=w1600"},
    {name: "부르세라 락시플로라", image: "https://cafeptthumb-phinf.pstatic.net/MjAyNjA0MDZfMjAg/MDAxNzc5NzE4MTUyNTI4.O-WTOqoW1mEZUqCVHQxNTtREi_hdsZGuSrj1SbfiA1Qg.scY3ct4PJZO_fMS8RtnNy-b6G0w3EweOGLe2OR9o0VMg.JPEG/IMG%EF%BC%BF2245.JPG?type=w1600"},
    {name: "부르세라 실비아에", image: "https://cafeptthumb-phinf.pstatic.net/MjAyNjA1MTZfMjQ4/MDAxNzc4OTE2MTM2NTAy.uFadplO-6uWgUq5Zbn-RmvRIdiRfamStsxEpT7PCNy0g.4yNrZjfPD4MYLgPvM5TJ2TOU2Xbv76K6F24yXDdD0jIg.JPEG/IMG_7989.jpeg?type=w1600"},
    {name: "부르세라 파라독사", image: "https://cafeptthumb-phinf.pstatic.net/MjAyNjA1MTlfMjQ5/MDAxNzc5MTc5MzMxNTY5.oQllw0RxFwl5UZtEQWPsZ1841gT42Z7Dd-HNcxXxmRYg.XGDICfc2qs332UazTPA9My9Dkfhu38aAqpymziwqZvkg.JPEG/IMG%EF%BC%BF1980.JPG?type=w1600"},
    {name: "보스웰리아 포포비아나X나나", image: "https://cafeptthumb-phinf.pstatic.net/MjAyNjA2MDRfMTM3/MDAxNzgwNTAxODkxNjUw.T6uTF5KhSTqFdyeKT0ElzY3idoqGiIDxEvgk63rM-mIg.qdKSx1SVB3tMpLejMJAiRKwBx7j1jpGHFBNra5w0_Q8g.JPEG/1280_20260604_002302.jpg?type=w1600"},
    {name: "코미포라 캄페스트리스 헤테로필라", image: "https://cafeptthumb-phinf.pstatic.net/MjAyNTEwMjBfMjM5/MDAxNzYwOTcxNzIyMDMy.-ilUAb9rgGAMnftwLGh63ulWZZHZoEDpnQXAIx-TI4sg.WQf7zwvzU7nv0_40AI7Eke8FbJ1I6P9K7rE9f-K5Uv8g.JPEG/20250705_224027.jpg?type=w1600"},
    {name: "코미포라 물레레", image: "https://cafeptthumb-phinf.pstatic.net/MjAyNjAzMzBfNzUg/MDAxNzc0ODM5MDczNjI4.F-AjS-zkAPoxofDlUzglf4ERnOkXQiwiaBwgzRcfglMg.NmIpIRrzCd5_l9f3SgqpAk8vRsG7vXoN5p5wqJh_mJog.JPEG/KakaoTalk_20260330_114809486.jpg?type=w1600"},
    {name: "코미포라 하베시니카", image: "https://cafeptthumb-phinf.pstatic.net/MjAyNjAzMzBfNTUg/MDAxNzc0ODM5MjU2NjQ4.3D7vNyDUxlKXHMx5SoMOfTN8rJeSLdkx3OmdiNymORkg.F1oZVSAP2edSG7bEi-eqdrGfBqbv--SO4kNhDN_YSuMg.JPEG/KakaoTalk_20260330_114736015.jpg?type=w1600"},
    {name: "코미포라 폴리아세아", image: "https://cafeptthumb-phinf.pstatic.net/MjAyNjAzMzBfODkg/MDAxNzc0ODUyMzQwNDM2.xKwSlrscutXQimrq2WSlsWqoy7Y6MIfXTwAs4Ba8-Lsg.36ZJTNvjAy4TTFK7tUc5sJkEscrEwn14yB230Uyl-nMg.JPEG/KakaoTalk_20260330_151037631.jpg?type=w1600"},
    {name: "코미포라 카타프 소말리아폼", image: "https://cafeptthumb-phinf.pstatic.net/MjAyNjAzMzBfMTUw/MDAxNzc0ODUyNTI1MDIy.hFXGDx3e4u4jaVMtz_nuGkiEvUzhEpIGbZtUYtKOV4gg.auJ1OfzN1ZLKRj62tMSZby3auiI_83AQsKd295QXyF4g.JPEG/KakaoTalk_20260330_151055330.jpg?type=w1600"},
    {name: "코미포라 위티아이", image: "https://cafeptthumb-phinf.pstatic.net/MjAyNjAzMzBfMzAw/MDAxNzc0ODUzCDczODMw.O1Cxow4xewQDUnhXaInmT0g7AE9g8IV0iX_3bfByHIcg.QoquQCkxEQ4j8uqj47EG7AYxkv6lLNi-Wkf9YdA9k_0g.JPEG/KakaoTalk_20260330_151004234.jpg?type=w1600"},
    {name: "코미포라 귀도띠", image: "https://cafeptthumb-phinf.pstatic.net/MjAyNjAzMzBfNDgg/MDAxNzc0ODY1ODE0NDY3.JuBdS7gLlmI3_ihkhmxGa_HZxpiuutZPb3mnCu1UZTIg.uwM2IoVzsGEt53KdcuaLzN2sxB-a-v-edsGWHRtIhmgg.JPEG/IMG%EF%BC%BF8052.jpg?type=w1600"},
    {name: "코미포라 아프리카나", image: "https://cafeptthumb-phinf.pstatic.net/MjAyNjAzMzBfNjQg/MDAxNzc0ODY2MTM4ODk2.I5GK1XeoZ3vvPPRTlWTVQmFsrRI8ud_vEOtbUSx_ggYg.lEn24ZOFhmVyjObwXULx3hC9htxUyLc5PrD4aQtLtD0g.JPEG/IMG%EF%BC%BF8050.jpg?type=w1600"},
    {name: "코미포라 보라넨시스", image: "https://cafeptthumb-phinf.pstatic.net/MjAyNjAzMzBfMTEy/MDAxNzc0ODY2Njc4Mzcx.2Hn_flonPQiAWjR_Q90YR39eRnzkDVKhFgrCxOQti4Qg.5lCGr9YgwFCFGZ8Wr6aT-Z-gQO7UnvQOS5UZnHnSZVAg.JPEG/IMG%EF%BC%BF8045.jpg?type=w1600"},
    {name: "코미포라 미르하", image: "https://cafeptthumb-phinf.pstatic.net/MjAyNjA2MDNfMTAg/MDAxNzgwNDc2MzAzNDM5._cEfB4rTBATHQ9o60igVMqjbB_2G-puC-Ek2AkXd1qkg.KQLUgLdqOKN08acZBPy1ef8s_KATWR6nP4ogJvL7Hbwg.JPEG/1000050229.jpg?type=w1600"},
    {name: "부르세라 모랄렌시스", image: "https://cafeptthumb-phinf.pstatic.net/MjAyNjA1MjVfMjQ2/MDAxNzc5NzE4MTUyNTI4.O-WTOqoW1mEZUqCVHQxNTtREi_hdsZGuSrj1SbfiA1Qg.scY3ct4PJZO_fMS8RtnNy-b6G0w3EweOGLe2OR9o0VMg.JPEG/IMG%EF%BC%BF2245.JPG?type=w1600"}
];

let currentRound = [];  
let nextRound = [];     
let totalRounds = 0;    
let matchIndex = 1; 

initGame();

function initGame() {
    if (!document.getElementById("round-title")) {
        const battleEl = document.getElementById("battle");
        if (battleEl) {
            const titleDiv = document.createElement("h1");
            titleDiv.id = "round-title";
            titleDiv.style.textAlign = "center";
            titleDiv.style.marginBottom = "20px";
            battleEl.parentNode.insertBefore(titleDiv, battleEl);
        }
    }

    let shuffled = [...plants].sort(() => Math.random() - 0.5);
    
    let count = shuffled.length;
    if (count > 64) totalRounds = 128;
    else if (count > 32) totalRounds = 64;
    else if (count > 16) totalRounds = 32;
    else if (count > 8) totalRounds = 16;
    else if (count > 4) totalRounds = 8;
    else if (count > 2) totalRounds = 4;
    else totalRounds = 2;

    currentRound = shuffled;
    nextRound = [];
    matchIndex = 1;
    
    showBattle();
}

function showBattle() {
    const titleEl = document.getElementById("round-title");
    if (titleEl) {
        if (totalRounds === 2) {
            titleEl.innerText = "🏆 결승전 🏆";
        } else {
            const totalMatchesInRound = totalRounds / 2;
            titleEl.innerText = `${totalRounds}강 (${matchIndex}/${totalMatchesInRound})`;
        }
    }

    if (currentRound.length === 1 && nextRound.length === 0) {
        if (titleEl) titleEl.innerText = "이상형 월드컵 종료";
        document.getElementById("battle").innerHTML = "";
        document.getElementById("winner").innerHTML = `
            <h2>🏆 우승 : ${currentRound[0].name}</h2>
            <img src="${currentRound[0].image}" style="width:400px; border-radius:15px;">
            <br><br>
            <button onclick="restartGame()">다시 시작</button>
        `;
        return;
    }

    if (currentRound.length === 0) {
        currentRound = [...nextRound];
        nextRound = [];
        totalRounds = totalRounds / 2; 
        matchIndex = 1; 
        showBattle();
        return;
    }

    if (currentRound.length === 1) {
        nextRound.push(currentRound[0]);
        currentRound.splice(0, 1);
        showBattle();
        return;
    }

    const left = currentRound[0];
    const right = currentRound[1];

    document.getElementById("left").innerHTML = `
        <div class="card" onclick="pick(0)">
            <img src="${left.image}">
            <h3>${left.name}</h3>
        </div>
    `;

    document.getElementById("right").innerHTML = `
        <div class="card" onclick="pick(1)">
            <img src="${right.image}">
            <h3>${right.name}</h3>
        </div>
    `;
}

function pick(side) {
    const winner = (side === 0) ? currentRound[0] : currentRound[1];
    nextRound.push(winner);
    currentRound.splice(0, 2);
    matchIndex++; 
    showBattle();
}

function restartGame() {
    document.getElementById("winner").innerHTML = "";
    document.getElementById("battle").innerHTML = `
        <div id="left"></div>
        <div id="right"></div>
    `;
    initGame();
}