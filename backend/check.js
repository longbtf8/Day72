import * as mariadb from 'mariadb';

async function test() {
  let pool;
  try {
    pool = mariadb.createPool({
      host: '127.0.0.1',
      port: 13306,
      user: 'admin',
      password: 'admin123',
      database: 'homeworkDocker',
      connectionLimit: 5
    });
    const conn = await pool.getConnection();
    console.log('Connected from pool:', conn.threadId);
    conn.release();
  } catch (err) {
    console.error('Pool connection error:', err);
  } finally {
    if (pool) await pool.end();
  }
}
test();
