const express = require('express');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const OpenApiValidator = require('express-openapi-validator');

const app = express();
const port = 3000;

const swaggerDocument = YAML.load('./openapi.yaml');
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.use(express.json());

app.use(
    OpenApiValidator.middleware({
        apiSpec: swaggerDocument,
        validateRequests: true,
        validateResponses: true,
        ignorePaths: /.*\/docs.*/, //Ignore the docs path
    })
);

app.use((err, req, res, next) => {
    res.status(err.status || 500).json({
        message: err.message,
        errors: err.errors,
    })  
})

app.get('/v1/hello', (req, res) =>{
    res.json({ message: 'Hello World'});
});

app.get('/v2/hello', (req, res) =>{
    res.json({ message: 'Hello World',
        version: 'v2',
        timestamp: new Date().toISOString()
    });
});

app.get('/', (req, res) =>{
    res.json({ message: 'test cahm'});
});

app.post('/users', (req, res) =>{
    const { name, age, email } = req.body;
    const newUser = {
        id: Date.now().toString(),
        name,
        age,
        email
    }
    res.status(201).json(newUser);
});

// Simulación de base de datos de usuarios
let users = [
    { id: 1, name: "Juan Pérez", age: 25, email: "juan@email.com" },
    { id: 2, name: "María García", age: 30, email: "maria@email.com" },
    { id: 3, name: "Carlos López", age: 28, email: "carlos@email.com" }
];

// Simulación de base de datos de productos
let products = [
    {
        id: 1,
        name: "Laptop Dell XPS 13",
        description: "Laptop ultraportátil con pantalla InfinityEdge de 13.3 pulgadas, procesador Intel i7 y 16GB RAM",
        price: 1299.99,
        category: "electronics",
        tags: ["laptop", "portable", "gaming"],
        inStock: true,
        specifications: {
            processor: "Intel Core i7-1165G7",
            ram: "16GB DDR4",
            storage: "512GB SSD",
            display: "13.3\" FHD",
            battery: "52Wh"
        },
        ratings: [
            { score: 5, comment: "Excelente laptop, muy rápida y ligera" },
            { score: 4, comment: "Buen rendimiento, la batería podría ser mejor" }
        ]
    },
    {
        id: 2,
        name: "El Quijote de la Mancha",
        description: "Clásico de la literatura española de Miguel de Cervantes",
        price: 19.99,
        category: "books",
        tags: ["clásico", "literatura", "aventura"],
        inStock: true,
        specifications: {
            author: "Miguel de Cervantes",
            pages: "928",
            language: "Español",
            publisher: "Ediciones Cátedra"
        },
        ratings: [
            { score: 5, comment: "Una obra maestra de la literatura universal" }
        ]
    },
    {
        id: 3,
        name: "Camiseta Algodón Orgánico",
        description: "Camiseta básica de algodón orgánico, cómoda y ecológica",
        price: 24.99,
        category: "clothes",
        tags: ["básico", "orgánico", "algodón"],
        inStock: true,
        specifications: {
            material: "100% Algodón Orgánico",
            sizes: "XS, S, M, L, XL",
            colors: "Blanco, Negro, Gris",
            care: "Lavable en máquina"
        },
        ratings: [
            { score: 4, comment: "Muy suave y cómoda" },
            { score: 5, comment: "Perfecto corte, excelente calidad" }
        ]
    },
    {
        id: 4,
        name: "Café Gourmet Colombiano",
        description: "Café 100% arábica tostado medio, granos enteros",
        price: 12.50,
        category: "food",
        tags: ["café", "orgánico", "premium"],
        inStock: true,
        specifications: {
            origin: "Colombia",
            roast: "Tostado medio",
            weight: "500g",
            type: "Grano entero"
        },
        ratings: [
            { score: 5, comment: "Sabor increíble, muy aromático" },
            { score: 4, comment: "Buen café para empezar el día" },
            { score: 5, comment: "El mejor café que he probado" }
        ]
    },
    {
        id: 5,
        name: "iPhone 15 Pro",
        description: "Smartphone Apple con chip A17 Pro, pantalla Super Retina XDR de 6.1\"",
        price: 999.00,
        category: "electronics",
        tags: ["smartphone", "apple", "premium"],
        inStock: false,
        specifications: {
            display: "6.1\" Super Retina XDR",
            chip: "A17 Pro",
            storage: "256GB",
            camera: "Sistema triple de 48MP"
        },
        ratings: [
            { score: 5, comment: "Excelente rendimiento y cámara profesional" }
        ]
    },
    {
        id: 6,
        name: "Chaqueta Polar North Face",
        description: "Chaqueta polar térmica para actividades al aire libre",
        price: 89.99,
        category: "clothes",
        tags: ["exterior", "polar", "abrigo"],
        inStock: true,
        specifications: {
            material: "Polar reciclado",
            sizes: "S, M, L, XL",
            waterproof: "Sí",
            season: "Temporada fría"
        },
        ratings: [
            { score: 5, comment: "Muy abrigada y de gran calidad" }
        ]
    },
    {
        id: 7,
        name: "Miel de Bosque Natural",
        description: "Miel 100% natural de flores de montaña, sin pasteurizar",
        price: 15.75,
        category: "food",
        tags: ["natural", "orgánico", "miel"],
        inStock: true,
        specifications: {
            weight: "500g",
            type: "Miel cruda",
            origin: "España"
        },
        ratings: [
            { score: 5, comment: "Sabor auténtico y delicioso" },
            { score: 4, comment: "Muy buena calidad" }
        ]
    },
    {
        id: 8,
        name: "Cien años de soledad",
        description: "Novela del premio Nobel Gabriel García Márquez",
        price: 16.50,
        category: "books",
        tags: ["literatura", "realismo mágico", "nobel"],
        inStock: true,
        specifications: {
            author: "Gabriel García Márquez",
            pages: "496",
            language: "Español",
            publisher: "Debolsillo"
        },
        ratings: [
            { score: 5, comment: "Obra maestra del realismo mágico" },
            { score: 5, comment: "Increíble, todo un clásico" }
        ]
    }
];

// POST /productos - Crear un producto
app.post('/productos', (req, res) => {
    const product = req.body;
    const newProduct = {
        id: products.length + 1,
        ...product,
    };
    products.push(newProduct);
    res.status(201).json(newProduct);
});

// GET /productos - Listar productos
app.get('/v1/productos', (req, res) => {
    res.status(200).json(products);
});

// GET /productos/{id} - Obtener un producto por ID
app.get('/productos/:id', (req, res) => {
    const productId = parseInt(req.params.id);
    const product = products.find(p => p.id === productId);
    if (!product) {
        return res.status(404).json({ message: 'Producto no encontrado' });
    }
    res.status(200).json(product);
});

// PUT /productos/{id} - Actualizar un producto por ID
app.put('/productos/:id', (req, res) => {
    const productId = parseInt(req.params.id);
    const index = products.findIndex(p => p.id === productId);
    if (index === -1) {
        return res.status(404).json({ message: 'Producto no encontrado' });
    }
    const updated = { id: productId, ...req.body };
    products[index] = updated;
    res.status(200).json(updated);
});

// DELETE /productos/{id} - Eliminar un producto por ID
app.delete('/productos/:id', (req, res) => {
    const productId = parseInt(req.params.id);
    const index = products.findIndex(p => p.id === productId);
    if (index === -1) {
        return res.status(404).json({ message: 'Producto no encontrado' });
    }
    products.splice(index, 1);
    res.status(204).send();
});

// GET /user/{id} - Obtener un usuario por ID
app.get('/user/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    
    // Buscar usuario por ID
    const user = users.find(u => u.id === userId);
    
    if (!user) {
        return res.status(404).json({
            message: "Usuario NO Encontrado"
        });
    }
    
    res.status(200).json({
        id: user.id,
        name: user.name
    });
});

// POST /user/{id} - Actualizar un usuario por ID
app.post('/user/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const { name, age, email } = req.body;
    
    // Buscar usuario por ID
    const userIndex = users.findIndex(u => u.id === userId);
    
    if (userIndex === -1) {
        return res.status(404).json({
            message: "Usuario NO actualizado"
        });
    }
    
    // Actualizar usuario
    users[userIndex] = {
        id: userId,
        name,
        age,
        email
    };
    
    res.status(200).json({
        id: users[userIndex].id,
        name: users[userIndex].name,
        age: users[userIndex].age,
        email: users[userIndex].email
    });
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
    console.log(`http://localhost:${port}/v1`);
    console.log(`http://localhost:${port}/v2`);
});

