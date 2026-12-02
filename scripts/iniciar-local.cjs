const fs = require('node:fs');
const path = require('node:path');
const net = require('node:net');
const readline = require('node:readline');
const { Writable } = require('node:stream');
const { randomBytes, createHash } = require('node:crypto');
const { spawn, spawnSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const backend = path.join(root, 'backend');
const frontend = path.join(root, 'frontend');
const database = path.join(root, 'database');
const envFile = path.join(backend, '.env');

const children = [];
let stopping = false;

function stage(message) {
    console.log(`\n[ FARMANORTE ] ${message}`);
}

function askPassword(message) {
    return new Promise((resolve, reject) => {
        const output = new Writable({
            write(chunk, encoding, callback) {
                callback();
            }
        });

        const rl = readline.createInterface({
            input: process.stdin,
            output,
            terminal: true
        });

        process.stdout.write(message);

        rl.question('', answer => {
            rl.close();
            console.log();
            resolve(answer);
        });

        rl.on('SIGINT', () => {
            rl.close();
            reject(new Error('Instalação cancelada.'));
        });
    });
}

function installDependencies(directory) {
    const lock = path.join(directory, 'package-lock.json');

    const hash = createHash('sha256')
        .update(fs.readFileSync(lock))
        .digest('hex');

    const marker = path.join(
        directory,
        'node_modules',
        '.farmanorte-install'
    );

    if (
        fs.existsSync(marker) &&
        fs.readFileSync(marker, 'utf8') === hash
    ) {
        console.log('Dependências já instaladas.');
        return;
    }

    const result = spawnSync(
        'cmd.exe',
        ['/d', '/c', 'npm ci'],
        {
            cwd: directory,
            stdio: 'inherit'
        }
    );

    if (result.error || result.status !== 0) {
        throw new Error('Falha ao instalar dependências.');
    }

    fs.writeFileSync(marker, hash);
}

async function configureDatabase(Client) {
    if (fs.existsSync(envFile)) {
        console.log('Configuração existente encontrada.');
        console.log('O arquivo .env será preservado.');
        return;
    }

    stage('Configurando banco de demonstração');

    console.log('PostgreSQL deve estar instalado e em execução.');
    console.log('Nenhum banco existente será excluído.');

    const adminPassword = await askPassword(
        'Digite a senha do usuário postgres: '
    );

    const dbName = 'farmanorte_demo';
    const dbUser = 'farmanorte_demo_app';

    const dbPassword = randomBytes(24).toString('hex');
    const demoPassword = randomBytes(12).toString('hex');

    const admin = new Client({
        host: '127.0.0.1',
        port: 5432,
        database: 'postgres',
        user: 'postgres',
        password: adminPassword,
        connectionTimeoutMillis: 5000
    });

    try {
        await admin.connect();

        const existingDb = await admin.query(
            'SELECT 1 FROM pg_database WHERE datname = $1',
            [dbName]
        );

        const existingRole = await admin.query(
            'SELECT 1 FROM pg_roles WHERE rolname = $1',
            [dbUser]
        );

        if (existingDb.rowCount || existingRole.rowCount) {
            throw new Error(
                'Já existe um ambiente de demonstração sem .env. ' +
                'Nenhum dado será sobrescrito.'
            );
        }

        await admin.query(`
            CREATE ROLE farmanorte_demo_app
            WITH LOGIN
            NOSUPERUSER
            NOCREATEDB
            NOCREATEROLE
            PASSWORD '${dbPassword}'
        `);

        await admin.query(`
            CREATE DATABASE farmanorte_demo
            OWNER postgres
        `);

        console.log('Banco e usuário criados.');

    } finally {
        await admin.end().catch(() => {});
    }

    const connection = new Client({
        host: '127.0.0.1',
        port: 5432,
        database: dbName,
        user: 'postgres',
        password: adminPassword
    });

    try {
        await connection.connect();

        const schema = fs.readFileSync(
            path.join(database, 'schema.sql'),
            'utf8'
        );

        await connection.query(schema);

        const permissions = fs.readFileSync(
            path.join(database, 'permissions.sql'),
            'utf8'
        )
            .replace(/\bfarmanorte_app\b/g, dbUser)
            .replace(/\bfarmanorte\b/g, dbName);

        await connection.query(permissions);

        console.log('Tabelas e permissões configuradas.');

    } finally {
        await connection.end().catch(() => {});
    }

    const env = [
        'PORT=3000',
        'PGHOST=127.0.0.1',
        'PGPORT=5432',
        `PGDATABASE=${dbName}`,
        `PGUSER=${dbUser}`,
        `PGPASSWORD=${dbPassword}`,
        'DEMO_ADMIN_EMAIL=admin@farmanorte.test',
        `DEMO_ADMIN_PASSWORD=${demoPassword}`,
        'FARMANORTE_LOCAL_DEMO=1',
        ''
    ].join('\n');

    fs.writeFileSync(envFile, env, { flag: 'wx' });

    console.log('Arquivo .env criado automaticamente.');
}

async function checkPort(port) {
    await new Promise((resolve, reject) => {
        const server = net.createServer();

        server.once('error', () => {
            reject(new Error(
                `Porta ${port} ocupada. Encerre o servidor anterior.`
            ));
        });

        server.listen(port, '127.0.0.1', () => {
            server.close(resolve);
        });
    });
}

async function waitFor(url, child) {
    for (let i = 0; i < 40; i++) {
        if (child.exitCode !== null || stopping) {
            throw new Error('Servidor encerrado inesperadamente.');
        }

        try {
            const response = await fetch(url, {
                signal: AbortSignal.timeout(1500)
            });

            if (response.ok) {
                return;
            }

        } catch {}

        await new Promise(resolve => {
            setTimeout(resolve, 1000);
        });
    }

    throw new Error(`Servidor indisponível: ${url}`);
}

function stop() {
    if (stopping) return;

    stopping = true;

    console.log('\nEncerrando FarmaNorte...');

    for (const child of children) {
        if (child.exitCode === null) {
            child.kill();
        }
    }
}

function startService(args, directory, env) {
    const child = spawn(
        process.execPath,
        args,
        {
            cwd: directory,
            env,
            stdio: 'inherit'
        }
    );

    children.push(child);

    child.on('error', error => {
        console.error(error.message);
        process.exitCode = 1;
        stop();
    });

    child.on('exit', () => {
        if (!stopping) {
            console.error('Um serviço foi encerrado.');
            process.exitCode = 1;
            stop();
        }
    });

    return child;
}

async function main() {
    stage('Verificando ambiente');

    const [major, minor] = process.versions.node
        .split('.')
        .map(Number);

    if (major < 22 || (major === 22 && minor < 12)) {
        throw new Error(
            'Instale o Node.js 22.12 ou superior, preferencialmente LTS.'
        );
    }

    console.log('Node.js compatível.');

    stage('Instalando dependências do backend');
    installDependencies(backend);

    stage('Instalando dependências do frontend');
    installDependencies(frontend);

    const { Client } = require(
        path.join(backend, 'node_modules', 'pg')
    );

    const dotenv = require(
        path.join(backend, 'node_modules', 'dotenv')
    );

    await configureDatabase(Client);

    const config = dotenv.parse(
        fs.readFileSync(envFile)
    );

    const env = {
        ...process.env,
        ...config
    };

    stage('Verificando conexão com PostgreSQL');

    const db = new Client({
        host: config.PGHOST,
        port: Number(config.PGPORT || 5432),
        database: config.PGDATABASE,
        user: config.PGUSER,
        password: config.PGPASSWORD,
        connectionTimeoutMillis: 5000
    });

    let empty;

    try {
        await db.connect();

        const result = await db.query(`
            SELECT EXISTS (
                SELECT 1 FROM usuarios
            ) AS existe
        `);

        empty = !result.rows[0].existe;

        await db.query(`
            SELECT motivo, contraparte
            FROM movimentacoes
            LIMIT 0
        `);

        console.log('Banco conectado com sucesso.');

    } finally {
        await db.end().catch(() => {});
    }

    if (empty && config.FARMANORTE_LOCAL_DEMO === '1') {
        stage('Preparando dados fictícios');

        const seed = spawnSync(
            process.execPath,
            ['scripts/seed.js', '--demo'],
            {
                cwd: backend,
                env,
                stdio: 'inherit'
            }
        );

        if (seed.error || seed.status !== 0) {
            throw new Error(
                'Falha ao criar os dados de demonstração.'
            );
        }

    } else if (empty) {
        throw new Error(
            'Banco existente sem usuários. ' +
            'Configure o administrador antes de continuar.'
        );

    } else {
        console.log('Registros existentes preservados.');
    }

    const port = Number(config.PORT || 3000);

    await checkPort(port);
    await checkPort(5173);

    stage('Iniciando backend');

    const api = startService(
        ['server.js'],
        backend,
        env
    );

    await waitFor(
        `http://127.0.0.1:${port}/api/health`,
        api
    );

    stage('Iniciando frontend');

    const web = startService(
        ['node_modules/vite/bin/vite.js'],
        frontend,
        {
            ...process.env,
            VITE_API_URL: `http://127.0.0.1:${port}/api`
        }
    );

    await waitFor(
        'http://127.0.0.1:5173',
        web
    );

    console.log('\n============================================');
    console.log('      FARMANORTE INICIADO COM SUCESSO');
    console.log('============================================');
    console.log('Acesse: http://localhost:5173');

    if (config.FARMANORTE_LOCAL_DEMO === '1') {
        console.log(`E-mail: ${config.DEMO_ADMIN_EMAIL}`);

        if (empty) {
            console.log(`Senha inicial: ${config.DEMO_ADMIN_PASSWORD}`);
        } else {
            console.log('Utilize a senha cadastrada anteriormente.');
        }
    }

    console.log('Pressione Ctrl+C para encerrar.');
    console.log('============================================');

    spawn(
        'cmd.exe',
        ['/d', '/c', 'start', '', 'http://localhost:5173'],
        {
            stdio: 'ignore'
        }
    );
}

process.on('SIGINT', stop);
process.on('SIGTERM', stop);

main().catch(error => {
    console.error('\nERRO:', error.message);
    process.exitCode = 1;
    stop();
});