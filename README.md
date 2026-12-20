# CV Digital — Plataforma de Currículum Vitae Centralizado

Proyecto Final de Programación Web. Portafolio profesional de un equipo de **3 integrantes**, con API REST en Laravel autenticada mediante JWT, front-end en HTML5, CSS3 y JavaScript puro, y ejecución completa con Docker.

## 1. Descripción general

La aplicación muestra una portada con las tarjetas de los integrantes, un perfil profesional individual para cada uno (formación, cursos, habilidades, experiencias y proyectos) y un panel de administración. Cada integrante inicia sesión y gestiona solo su propio currículum. El front-end consume la API REST con Fetch API.

## 2. Tecnologías utilizadas

- Back-End: Laravel (PHP), patrón MVC.
- Autenticación: JWT (JSON Web Token) con expiración de 60 minutos e invalidación en logout.
- Front-End: HTML5, CSS3 y JavaScript puro (sin frameworks).
- Base de datos: SQLite.
- Contenedores: Docker y Docker Compose.

## 3. Estructura del proyecto

```
app/Http/Controllers/   Controladores (Auth, Perfil, Curso, Habilidad, Experiencia, Proyecto)
app/Models/             Modelos (User, Perfil, Curso, Habilidad, Experiencia, Proyecto)
database/migrations/    Migraciones
database/seeders/       Seeder con los usuarios iniciales
routes/api.php          Endpoints de la API REST
public/                 Front-End
  index.html            Portada
  perfil.html           Perfil individual (perfil.html?id=1)
  login.html            Inicio de sesión
  admin.html            Administración del currículum propio
  css/                  Estilos
  js/                   api.js, home.js, perfil.js, login.js, admin.js, fx.js
  img/                  Fotografías
Dockerfile
docker-compose.yml
.env.example
```

## 4. Base de datos seleccionada

**SQLite.** Se eligió por su simplicidad: no requiere un servicio adicional y es adecuada para el volumen de datos del proyecto. El archivo de la base de datos se guarda en el volumen Docker `sqlite_data`, por lo que los datos persisten al reiniciar los contenedores.

Entidades: usuarios, perfiles, cursos, habilidades, experiencias y proyectos. Cada usuario tiene un perfil, y cada perfil tiene muchos cursos, habilidades, experiencias y proyectos.

## 5. Construir y ejecutar con Docker

Requisitos: solo Docker y Docker Compose.

1. Clonar el repositorio y entrar a la carpeta del proyecto:

```
git clone https://github.com/Sebaharu/Curriculum.git
cd Curriculum
```

2. Crear el archivo de entorno y completar `APP_KEY` y `JWT_SECRET`:

```
cp .env.example .env
```

Se puede generar cada valor con:

```
docker compose run --rm app php artisan key:generate --show
docker compose run --rm app php artisan jwt:secret --show
```

Pegar los resultados en `.env` (`APP_KEY=` y `JWT_SECRET=`).

3. Construir y levantar los contenedores:

```
docker compose up -d --build
```

4. Crear las tablas y cargar los usuarios iniciales:

```
docker compose exec app php artisan migrate --force
docker compose exec app php artisan db:seed --force
```

5. Abrir `http://localhost:8000`.

Para detener la aplicación sin perder datos: `docker compose down`. No usar `-v`, porque borra el volumen de la base de datos.

## 6. Credenciales de usuarios de prueba

| Usuario | Contraseña |
|---|---|
| uno@cv.test | password123 |
| dos@cv.test | password123 |
| tres@cv.test | password123 |

Son cuentas de prueba creadas por el seeder. No existe registro público.

## 7. Endpoints principales de la API REST

Públicos:

| Método | Endpoint | Descripción |
|---|---|---|
| POST | /api/login | Autentica y devuelve el JWT |
| GET | /api/perfiles | Lista los perfiles |
| GET | /api/perfiles/{id} | Perfil con cursos, habilidades, experiencias y proyectos |
| GET | /api/cursos, /habilidades, /experiencias, /proyectos | Consulta pública |

Protegidos con JWT (`Authorization: Bearer <token>`):

| Método | Endpoint | Descripción |
|---|---|---|
| POST | /api/logout | Cierra sesión e invalida el token |
| GET | /api/me | Usuario autenticado |
| PUT | /api/perfiles/{id} | Actualiza el perfil propio |
| POST | /api/cursos, /habilidades, /experiencias, /proyectos | Crear |
| PUT | /api/cursos/{id}, /habilidades/{id}, /experiencias/{id}, /proyectos/{id} | Actualizar |
| DELETE | /api/cursos/{id}, /habilidades/{id}, /experiencias/{id}, /proyectos/{id} | Eliminar |

Cada controlador verifica en el servidor que el recurso pertenezca al usuario autenticado. Si no es así, responde 403.

## 8. Probar la autenticación JWT

1. Iniciar sesión (PowerShell):

```
$r = Invoke-RestMethod -Method Post -Uri http://localhost:8000/api/login -ContentType "application/json" -Body '{"email":"uno@cv.test","password":"password123"}'
$token = $r.token
```

2. Consultar el usuario autenticado:

```
Invoke-RestMethod -Uri http://localhost:8000/api/me -Headers @{Authorization="Bearer $token"}
```

3. Cerrar sesión e intentar de nuevo (debe responder 401):

```
Invoke-RestMethod -Method Post -Uri http://localhost:8000/api/logout -Headers @{Authorization="Bearer $token"}
Invoke-RestMethod -Uri http://localhost:8000/api/me -Headers @{Authorization="Bearer $token"}
```

4. Intentar modificar un recurso de otro usuario con el token de `uno` responde 403.

El token se guarda en `localStorage`, se envía como `Bearer` y se elimina al cerrar sesión. Las contraseñas no se almacenan en `localStorage`.

## 9. Declaración de uso de Inteligencia Artificial

Se utilizó un asistente de IA generativa (Perplexity) como apoyo para generar y depurar código de Laravel y JavaScript, configurar Docker y redactar documentación. Los integrantes revisaron, probaron y comprenden el código entregado.
