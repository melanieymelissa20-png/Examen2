# Melissa Paola Molina Martinez
## Matricula: 124303018
## Lic. Ingenieria en Sistemas Conputacionales
## Fecha: 28 de Octubre del 2025
# Explicación
- Funcionamiento:

Este componente es el corazón de mi aplicación en React: yo organizo la interfaz tipo dashboard integrando elementos clave como la barra superior, el menú lateral y los botones de inicio y cierre de sesión. En el área principal, presento tarjetas informativas que muestran métricas importantes como ventas, usuarios, proyectos y alertas, todo con un diseño responsivo gracias a Tailwind CSS. Mi objetivo es ofrecer una vista clara y funcional que facilite la navegación y el acceso rápido a datos relevantes.

- Modelo a usar

El modelo Modelo-Vista-Controlador (MVC) se utiliza para estructurar aplicaciones dividiendo sus responsabilidades en tres capas: el Modelo gestiona los datos y la lógica del negocio, la Vista se encarga de mostrar la información al usuario, y el Controlador actúa como intermediario, interpretando las acciones del usuario y coordinando la actualización del modelo y la vista; esta separación permite desarrollar software más organizado, escalable y fácil de mantener, ya que cada parte puede modificarse de forma independiente sin afectar las demás.

- Tecnologías de desarrollo

npm: 10.9.3

node: v22.20.0

npx: 10.9.3

auth0: ^2.8.0

react: ^19.2.0

tailwindcss: ^3.4.18

- Estructuras del modelo


        └── MELI/
            └── node_modules
            └── Public/
                   ├── favicom.ico
                   ├── index.html
                   ├── manifest.json
                   ├──robots.txt
            └── src
                └── Assets/
                    └── Components/
                        └── Card/
                            ├── card.js
                        └── Inicio/
                            ├── inicio.js
                        └── Login/
                            ├── login.js
                            ├── logouth.js
                        └── Sidebar/
                            ├── sidebar.js
                        └── Table/
                            ├── table.js
                        └── Topbar/
                            ├── topbar.js
                    └── Font/
                    └── Img/
                └── App.css
                └── App.js
                └── App.test.js
                └── index.css
                └── index.js
                └── logo.svg
                └── output.css
                └── reportWebVitals.js
                └── setupTests.js
                └── .gitignore
                └── Meli.md
                └── package-lock.json
                └── package.json
                └── README.md
                └── tailwind.config.js

