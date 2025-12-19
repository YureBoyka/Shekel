// Service Worker para Shekel - Controle Financeiro Familiar
// Permite funcionamento offline e sincronização automática

const CACHE_NAME = 'shekel-v1';
const urlsToCache = [
    '/',
    '/index.html',
    '/styles.css',
    '/app.js',
    '/manifest.json'
];

// Instalação do Service Worker
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('Cache aberto');
                return cache.addAll(urlsToCache).catch(err => {
                    console.log('Erro ao cachear alguns arquivos:', err);
                    // Não falhe a instalação se alguns arquivos não existirem
                    return Promise.resolve();
                });
            })
    );
    self.skipWaiting();
});

// Ativação do Service Worker
self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cacheName => {
                    if (cacheName !== CACHE_NAME) {
                        console.log('Deletando cache antigo:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
    self.clients.claim();
});

// Interceptação de requisições
self.addEventListener('fetch', event => {
    // Ignorar requisições que não são GET
    if (event.request.method !== 'GET') {
        return;
    }

    // Estratégia: Network First, Fall back to Cache
    event.respondWith(
        fetch(event.request)
            .then(response => {
                // Se resposta for válida, atualizar cache
                if (!response || response.status !== 200 || response.type === 'error') {
                    return response;
                }

                const responseToCache = response.clone();
                caches.open(CACHE_NAME)
                    .then(cache => {
                        cache.put(event.request, responseToCache);
                    });

                return response;
            })
            .catch(() => {
                // Se falhar, tentar cache
                return caches.match(event.request)
                    .then(response => {
                        if (response) {
                            return response;
                        }
                        // Se não estiver em cache, retornar página offline
                        return caches.match('/index.html');
                    });
            })
    );
});

// Background Sync para sincronização de dados
self.addEventListener('sync', event => {
    if (event.tag === 'sync-data') {
        event.waitUntil(syncData());
    }
});

async function syncData() {
    try {
        // Sincronizar dados quando voltar online
        const allClients = await self.clients.matchAll();
        allClients.forEach(client => {
            client.postMessage({
                type: 'SYNC_DATA',
                message: 'Sincronizando dados...'
            });
        });
    } catch (error) {
        console.error('Erro ao sincronizar:', error);
    }
}

// Notificação quando online/offline
self.addEventListener('message', event => {
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
});

console.log('Service Worker Shekel carregado com sucesso');
