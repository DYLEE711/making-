// express 모듈
const express = require('express');
// path 모듈
const path = require('path');

// 서버 생성
const app = express();
// 포트 설정
const PORT = Number(process.env.PORT) || 3000;

// 뷰 엔진 설정
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// 정적 파일 및 요청 본문 설정
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// 기본 홈페이지
app.get('/', (req, res) => {
    res.render('register');
});

// 서버 실행
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
