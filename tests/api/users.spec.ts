import { test, expect } from '@playwright/test';

test('GET /users renvoie 10 utilisateurs', { tag: '@api' }, async ({ request }) => {
    // Act : on appelle l'API (pas de navigateur, seulement une requête HTTP)
    const response = await request.get('https://jsonplaceholder.typicode.com/users');

    // Assert : la réponse est OK (code 200)
    expect(response.status()).toBe(200);

    // On lit le corps de la réponse, qui est un tableau d'utilisateurs
    const users = await response.json();

    // L'API renvoie toujours 10 utilisateurs
    expect(users).toHaveLength(10);
    expect(users[0].name).toBe('Leanne Graham');
});

test('GET /users/1 renvoie le premier utilisateur', { tag: '@api' }, async ({ request }) => {
    // Act : on appelle l'API (pas de navigateur, seulement une requête HTTP)
    const response = await request.get('https://jsonplaceholder.typicode.com/users/1');

    // Assert : la réponse est OK (code 200)
    expect(response.status()).toBe(200);

    // /users/1 renvoie UN objet (pas un tableau) : pas de [0], pas de toHaveLength
    const user = await response.json();

    expect(user.id).toBe(1);
    expect(user.username).toBe('Bret');
});

test('POST /posts crée un post', { tag: '@api' }, async ({ request }) => {
    // Act : on envoie une requête POST pour créer un nouveau post
    // "data" est le corps de la requête : Playwright le transforme en JSON
    const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
        data: { title: 'Bonjour', body: 'Mon premier post', userId: 1 },
    });

    // Assert : 201 = "Created", la ressource a bien été créée
    expect(response.status()).toBe(201);

    // L'API renvoie le post créé : on vérifie qu'il contient ce qu'on a envoyé
    const post = await response.json();
    expect(post.title).toBe('Bonjour');
    expect(post.body).toBe('Mon premier post');
    expect(post.userId).toBe(1);
});

test('GET /albums renvoie 100 albums', { tag: '@api' }, async ({ request }) => {
    // Act : on demande la liste de tous les albums
    const response = await request.get('https://jsonplaceholder.typicode.com/albums');

    // Assert : la réponse est OK (code 200)
    expect(response.status()).toBe(200);

    // /albums renvoie un TABLEAU d'albums
    const albums = await response.json();

    // L'API renvoie toujours 100 albums
    expect(albums).toHaveLength(100);

    // Le premier album : on vérifie ses champs
    expect(albums[0].id).toBe(1);
    expect(albums[0].userId).toBe(1);
    expect(albums[0].title).toBe('quidem molestiae enim');
});
