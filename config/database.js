import pg from 'pg';

const {Pool} = pg;

const connectionString = process.env.DATABASE_URL;
const isLocal =
    !connectionString ||
    /localhost|127\.0\.0\.1/.test(connectionString);

const pool = new Pool({
    connectionString,
    ssl: isLocal ? false : {rejectUnauthorized: false}
});

export default pool;
