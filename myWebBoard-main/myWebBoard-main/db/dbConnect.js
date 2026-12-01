// 환경변수 불러오기
require('dotenv').config();
// mysql2 모듈 불러오기
const mysql = require('mysql2/promise');

// DB 연결 풀 생성
const pool = mysql.createPool({
    host: process.env.DBHOST,
    user: process.env.DBUSER,
    password: process.env.DBPASSWORD,
    database: process.env.DBDATABASE,
    connectionLimit: 5,
});

module.exports = pool;

// 뷰 엔진 설정
app.set(('view engine', 'ejs'));
app.set('views', path.join(__dirname, 'views'));

// 정적 파일 서비스 설정
app.use(express.static(path.join(__dirname, 'public')));

// 바디파서
app.use(express.json()); // application/json 파싱
app.use(express.urlencoded({ extended: true })); // application/x-www-form-urlencoded 파싱

// 라우터 미들웨어 등록
app.use('users', require('./routes/userRouters'));

// 서버 실행
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on port:${PORT}`);
});
// 데이터베이스 연결 풀 생성
const connPool = mysql.createPool(dbConfig);

// 모듈 내보내기
module.exports = connPool;